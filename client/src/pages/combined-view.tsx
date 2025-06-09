import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useIsMobile } from "@/hooks/use-mobile";
import { spacesApi } from "../lib/api";
import BeeLogoButton from "../components/bee-logo-button";
import SpaceCard from "../components/space-card";
import TopMenu from "../components/top-menu";
import BottomNavigation from "../components/bottom-navigation";
import type { FilterState, TimeSelection } from "@/types/index";
import type { Space } from "@shared/schema";

declare global {
  interface Window {
    L: any;
  }
}

export default function CombinedView() {
  const isMobile = useIsMobile();
  const [location] = useLocation();
  const [currentView, setCurrentView] = useState<"time" | "map">(() => {
    return location.includes('/map') ? "map" : "time";
  });
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mapRef, setMapRef] = useState<HTMLDivElement | null>(null);
  const [map, setMap] = useState<any>(null);
  const [timeSelection, setTimeSelection] = useState<TimeSelection>({
    date: new Date().toISOString().split('T')[0],
    startTime: "09:00",
    endTime: "17:00",
  });

  const [filters, setFilters] = useState<FilterState>({
    features: {
      powerSupply: null,
      waterAccess: null,
      bathroom: null,
      internetConnectivity: null,
      heatingCooling: null,
      flooringType: null,
      loadingAccess: null,
      layout: null,
      privacyLevel: null,
      acousticProperties: null,
      parking: null,
      security: null,
      storage: null,
      wasteDisposal: null,
    },
    permissions: {
      noiseLevel: null,
      foodPreparation: null,
      publicAccess: null,
      assemblyWork: null,
    },
  });

  const { data: spaces, isLoading, error } = useQuery({
    queryKey: ["/api/spaces"],
    queryFn: () => spacesApi.getAll(),
  });

  const handleToggleView = () => {
    // Reset map when switching views on mobile to allow re-initialization
    if (isMobile && map) {
      map.remove();
      setMap(null);
    }
    setCurrentView(prev => prev === "time" ? "map" : "time");
  };

  const handleToggleFilters = () => {
    setShowFilters(!showFilters);
  };

  const handleFilterChange = (category: keyof FilterState, field: string, value: string | null) => {
    setFilters(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: value
      }
    }));
  };

  const handleApplyFilters = () => {
    setShowFilters(false);
  };

  const filteredSpaces = spaces?.filter((space: Space) => {
    if (searchQuery && !space.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !space.address.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }

    for (const [category, categoryFilters] of Object.entries(filters)) {
      for (const [field, value] of Object.entries(categoryFilters)) {
        if (value && value !== "any") {
          const spaceValue = (space as any)[category]?.[field];
          if (spaceValue !== value) {
            return false;
          }
        }
      }
    }

    return true;
  }) || [];

  // Initialize map for desktop view or mobile map view
  useEffect(() => {
    console.log('Map effect triggered:', { mapRef: !!mapRef, map: !!map, spaces: !!spaces, isMobile, currentView });

    if (mapRef && !map && typeof window !== 'undefined' && spaces && ((isMobile && currentView === "map") || (!isMobile))) {
      console.log('Initializing map...');

      // Check if Leaflet is already loaded
      if (window.L) {
        initializeMap();
      } else {
        const script = document.createElement('script');
        script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
        script.onload = initializeMap;
        script.onerror = () => {
          console.error('Failed to load Leaflet script');
        };
        document.head.appendChild(script);

        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(link);
      }
    }

    function initializeMap() {
      try {
        console.log('Creating Leaflet map...');
        const leafletMap = window.L.map(mapRef).setView([48.2082, 16.3738], 12);

        window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors'
        }).addTo(leafletMap);

        // Create custom icon
        const customIcon = window.L.icon({
          iconUrl: '/location-img03.png',
          iconSize: [32, 32],
          iconAnchor: [16, 32],
          popupAnchor: [0, -32]
        });

        // Add markers for spaces
        if (filteredSpaces && filteredSpaces.length > 0) {
          console.log(`Adding ${filteredSpaces.length} markers to map`);
          filteredSpaces.forEach((space: Space) => {
            if (space.lat && space.lng) {
              // Generate image URL for popup
              const imageFormats = ["png", "jpg", "jpeg"];
              const spaceImageUrl = `/images/spaces/space-${space.id}.${imageFormats[0]}`;
              const backgroundColor = `hsl(${(space.id * 137.5) % 360}, 70%, 85%)`;

              const safeName = space.name.replace(/'/g, "&#39;").replace(/"/g, "&quot;");
              const safeAddress = space.address.replace(/'/g, "&#39;").replace(/"/g, "&quot;");
              const nameInitials = space.name.substring(0, 3).toUpperCase();

              const marker = window.L.marker([parseFloat(space.lat), parseFloat(space.lng)], {
                icon: customIcon
              }).addTo(leafletMap);

              // Add click handler for custom popup
              marker.on('click', (e: any) => {
                // Remove any existing custom popups
                const existingPopups = document.querySelectorAll('.custom-popup');
                const existingLines = document.querySelectorAll('.custom-popup-line');
                existingPopups.forEach(popup => popup.remove());
                existingLines.forEach(line => line.remove());

                // Get marker position on screen
                const markerLatLng = e.latlng;
                const markerPoint = leafletMap.latLngToContainerPoint(markerLatLng);
                
                // Detect dark mode
                const isDarkMode = document.documentElement.classList.contains('dark');
                const borderColor = isDarkMode ? 'black' : 'white';
                const textColor = isDarkMode ? 'white' : 'black';

                // Calculate popup position to keep it within map bounds
                const mapContainerEl = leafletMap.getContainer();
                const mapRect = mapContainerEl.getBoundingClientRect();
                const popupWidth = 180;
                const popupHeight = 180;
                const offset = 60;
                
                let popupX = markerPoint.x - (popupWidth / 2);
                let popupY = markerPoint.y - popupHeight - offset;
                
                // Keep popup within map bounds
                if (popupX < 10) popupX = 10;
                if (popupX + popupWidth > mapRect.width - 10) popupX = mapRect.width - popupWidth - 10;
                if (popupY < 10) popupY = markerPoint.y + offset;

                // Create custom popup element
                const customPopup = document.createElement('div');
                customPopup.setAttribute('class', 'custom-popup');
                customPopup.style.cssText = `
                  position: absolute;
                  left: ${popupX}px;
                  top: ${popupY}px;
                  z-index: 1000;
                  font-family: 'Times New Roman', serif;
                  border: 6px solid ${borderColor};
                  width: ${popupWidth}px;
                  height: ${popupHeight}px;
                  background: transparent;
                  cursor: pointer;
                `;

                // Add click handler to navigate to space detail
                customPopup.addEventListener('click', (e) => {
                  e.stopPropagation();
                  window.location.href = `/space/${space.id}`;
                });

                // Create popup content
                customPopup.innerHTML = `
                  <div style="position: absolute; top: -6px; left: -6px; right: -6px; background: ${borderColor}; color: ${textColor}; padding: 3px 6px; font-size: 10px; font-weight: normal; text-transform: uppercase; letter-spacing: 0.5px;">
                    ${safeAddress}
                  </div>
                  <div style="width: 100%; height: 100%; overflow: hidden;">
                    <img src="${spaceImageUrl}" alt="${safeName}" style="width: 100%; height: 100%; object-fit: cover;" 
                         onerror="this.style.display='none'; this.parentElement.innerHTML='<span style=&quot;color: ${textColor}; font-weight: normal; display: flex; align-items: center; justify-content: center; height: 100%; background-color: ${backgroundColor};&quot;>${nameInitials}</span>';" />
                  </div>
                  <div style="position: absolute; bottom: -6px; left: -6px; right: -6px; background: ${borderColor}; color: ${textColor}; padding: 3px 6px; font-size: 10px; font-weight: normal; text-transform: uppercase; letter-spacing: 0.5px;">
                    ${safeName}
                  </div>
                `;

                // Create connecting line (SVG)
                const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
                svg.setAttribute('class', 'custom-popup-line');
                svg.style.cssText = `
                  position: absolute;
                  left: 0;
                  top: 0;
                  width: 100%;
                  height: 100%;
                  z-index: 999;
                  pointer-events: none;
                `;
                
                const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line.setAttribute('x1', markerPoint.x.toString());
                line.setAttribute('y1', markerPoint.y.toString());
                line.setAttribute('x2', (popupX + popupWidth / 2).toString());
                line.setAttribute('y2', (popupY + popupHeight).toString());
                line.setAttribute('stroke', borderColor);
                line.setAttribute('stroke-width', '2');
                
                svg.appendChild(line);

                // Add to map container
                mapContainerEl.appendChild(svg);
                mapContainerEl.appendChild(customPopup);

                // Close popup when clicking elsewhere
                const closePopup = () => {
                  customPopup.remove();
                  svg.remove();
                  leafletMap.off('click', closePopup);
                };
                
                setTimeout(() => {
                  leafletMap.on('click', closePopup);
                }, 100);
              });
            }
          });
        }

        setMap(leafletMap);
        console.log('Map initialized successfully');
      } catch (error) {
        console.error('Error initializing map:', error);
      }
    }
  }, [isMobile, mapRef, filteredSpaces, map, spaces, currentView]);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white">
      <TopMenu 
        onToggleView={handleToggleView}
        onToggleFilters={handleToggleFilters}
        currentView={currentView}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        showFilters={showFilters}
        filters={filters}
        onFilterChange={handleFilterChange}
        onApplyFilters={handleApplyFilters}
      />
      {/* Mobile view - stacked layout */}
      <div className="md:hidden">
        {currentView === "time" ? (
          <div className="flex-1 overflow-y-auto pb-20 pt-20">
            <div className="space-y-0 pb-24">
              {isLoading ? (
                <div className="text-center py-8">
                  <p className="text-lg">Loading spaces...</p>
                </div>
              ) : error ? (
                <div className="text-center py-8">
                  <p className="text-lg text-red-500">Error loading spaces</p>
                </div>
              ) : filteredSpaces.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-lg">No spaces found matching your criteria.</p>
                </div>
              ) : (
                filteredSpaces.map((space: Space) => (
                  <SpaceCard key={space.id} space={space} />
                ))
              )}
            </div>
          </div>
        ) : (
          <div className="flex-1 pt-20">
            <div 
              ref={setMapRef}
              className="w-full h-[calc(100vh-5rem)] border border-black z-10"
              style={{ minHeight: '400px' }}
            />
          </div>
        )}
      </div>
      {/* Desktop view - side by side layout */}
      <div className="hidden md:block">
        <div className="flex-1 overflow-y-auto pb-20 pt-20 flex h-[calc(100vh-5rem)]">
          {/* Time View - Left Side */}
          <div className="w-1/2 border-r border-black overflow-y-auto">
            <div className="space-y-0 pb-24">
              {isLoading ? (
                <div className="text-center py-8">
                  <p className="text-lg">Loading spaces...</p>
                </div>
              ) : error ? (
                <div className="text-center py-8">
                  <p className="text-lg text-red-500">Error loading spaces</p>
                </div>
              ) : filteredSpaces.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-lg">No spaces found matching your criteria.</p>
                </div>
              ) : (
                filteredSpaces.map((space: Space) => (
                  <SpaceCard key={space.id} space={space} />
                ))
              )}
            </div>
          </div>

          {/* Map View - Right Side */}
          <div className="w-1/2">
            <div 
              ref={setMapRef}
              className="w-full h-[calc(100vh-5rem)] z-10"
              style={{ minHeight: '400px' }}
            />
          </div>
        </div>
      </div>
      {/* Time Selection Menu - only show on mobile time view or always on desktop */}
      {((isMobile && currentView === "time") || !isMobile) && (
        <div className="fixed bottom-16 left-0 right-0 citybee-element p-4 bg-white pt-[4px] pb-[4px]">
          <div className="flex flex-col md:flex-row md:justify-center md:items-center gap-3">
            <label className="md:text-base md:flex-shrink-0 text-[16px] pt-[0px] pb-[0px] font-normal mt-[-6px] mb-[-6px] text-center">Choose Time:</label>
            <div className="flex space-x-2 md:space-x-4">
              <input 
                type="date" 
                className="citybee-input px-2 py-2 text-xs md:text-base md:px-4 md:py-3 flex-1 calendar-upward pl-[0px] pr-[0px] pt-[0px] pb-[0px]"
                value={timeSelection.date}
                onChange={(e) => setTimeSelection(prev => ({ ...prev, date: e.target.value }))}
              />
              <input 
                type="time" 
                className="citybee-input px-2 py-2 text-xs md:text-base md:px-4 md:py-3 flex-1"
                value={timeSelection.startTime}
                onChange={(e) => setTimeSelection(prev => ({ ...prev, startTime: e.target.value }))}
              />
              <input 
                type="time" 
                className="citybee-input px-2 py-2 text-xs md:text-base md:px-4 md:py-3 flex-1"
                value={timeSelection.endTime}
                onChange={(e) => setTimeSelection(prev => ({ ...prev, endTime: e.target.value }))}
              />
            </div>
          </div>
        </div>
      )}
      <BeeLogoButton />
      <BottomNavigation />
    </div>
  );
}