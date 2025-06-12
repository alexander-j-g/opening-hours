import { useState, useEffect, useRef, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import TopMenu from "../components/top-menu";
import BottomNavigation from "../components/bottom-navigation";
import BeeLogoButton from "../components/bee-logo-button";
import SpacesIconButton from "../components/spaces-icon-button";
import Marquee from "../components/marquee";
import { spacesApi } from "../lib/api";
import type { FilterState } from "../types";
import type { Space } from "@shared/schema";

// Leaflet imports
declare global {
  interface Window {
    L: any;
  }
}

export default function MapView() {
  const [, setLocation] = useLocation();
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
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

  const mapRef = useRef<any>(null);
  const mapInstanceRef = useRef<any>(null);

  const { data: spaces = [], isLoading } = useQuery({
    queryKey: ["/api/spaces"],
    queryFn: spacesApi.getAll,
  });

  const handleToggleView = () => {
    setLocation("/time");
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

  const handleSearchChange = useCallback((query: string) => {
    console.log('handleSearchChange called with:', query);
    setSearchQuery(query);
  }, []);

  const filteredSpaces = (!spaces || !Array.isArray(spaces)) ? [] : spaces.filter((space: Space) => {
    // First apply search filter
    const matchesSearch = searchQuery === "" || 
      space.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      space.address.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    // Apply features filters
    const featuresMatch = Object.entries(filters.features).every(([key, value]) => {
      if (!value) return true; // No filter applied
      return space.features && space.features[key as keyof typeof space.features] === value;
    });

    // Apply permissions filters
    const permissionsMatch = Object.entries(filters.permissions).every(([key, value]) => {
      if (!value) return true; // No filter applied
      return space.permissions && space.permissions[key as keyof typeof space.permissions] === value;
    });

    return featuresMatch && permissionsMatch;
  });

  // Debug logging for search functionality
  useEffect(() => {
    console.log('Search query changed:', searchQuery);
    console.log('Total spaces:', spaces?.length || 0);
    console.log('Filtered spaces:', filteredSpaces.length);
    console.log('Spaces that match search:', filteredSpaces.map(s => s.name));
  }, [searchQuery, filteredSpaces.length]);

  useEffect(() => {
    // Load Leaflet dynamically
    if (!window.L) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      link.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
      link.crossOrigin = '';
      document.head.appendChild(link);

      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
      script.crossOrigin = '';
      script.onload = () => {
        // Small delay to ensure CSS is loaded
        setTimeout(initializeMap, 100);
      };
      script.onerror = () => {
        console.error('Failed to load Leaflet library');
      };
      document.head.appendChild(script);
    } else {
      initializeMap();
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (mapInstanceRef.current && spaces.length > 0) {
      updateMapMarkers();
    }
  }, [filteredSpaces, searchQuery]);

  const initializeMap = () => {
    if (!window.L || !mapRef.current || mapInstanceRef.current) return;

    try {
      // Clear any existing map first
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
      }

      mapInstanceRef.current = window.L.map(mapRef.current, {
        center: [48.2082, 16.3738],
        zoom: 13,
        zoomControl: true,
        scrollWheelZoom: true
      });

      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
        tileSize: 256,
        zoomOffset: 0
      }).addTo(mapInstanceRef.current);

      // Add markers after map is initialized
      if (filteredSpaces.length > 0) {
        updateMapMarkers();
      }
    } catch (error) {
      console.error('Error initializing map:', error);
    }
  };

  const updateMapMarkers = () => {
    if (!mapInstanceRef.current || !window.L) return;

    // Clear existing markers
    mapInstanceRef.current.eachLayer((layer: any) => {
      if (layer instanceof window.L.Marker) {
        mapInstanceRef.current.removeLayer(layer);
      }
    });

    // Create custom location marker icon
    const locationIcon = window.L.icon({
      iconUrl: '/location-img03.png',
      iconSize: [40, 40],
      iconAnchor: [20, 20],
      popupAnchor: [0, -20]
    });

    // Add new markers for filtered spaces
    filteredSpaces.forEach((space: Space) => {
      const marker = window.L.marker([parseFloat(space.lat), parseFloat(space.lng)], { icon: locationIcon })
        .addTo(mapInstanceRef.current);

      // Generate image URL for popup
      const imageFormats = ["png", "jpg", "jpeg"];
      const spaceImageUrl = `/images/spaces/space-${space.id}.${imageFormats[0]}`;
      const backgroundColor = `hsl(${(space.id * 137.5) % 360}, 70%, 85%)`;

      const safeName = space.name.replace(/'/g, "&#39;").replace(/"/g, "&quot;");
      const safeAddress = space.address.replace(/'/g, "&#39;").replace(/"/g, "&quot;");
      const nameInitials = space.name.substring(0, 3).toUpperCase();

      // Add click handler for custom popup
      marker.on('click', (e: any) => {
        // Remove any existing custom popups
        const existingPopups = document.querySelectorAll('.custom-popup');
        const existingLines = document.querySelectorAll('.custom-popup-line');
        existingPopups.forEach(popup => popup.remove());
        existingLines.forEach(line => line.remove());

        // Get marker position on screen
        const markerLatLng = e.latlng;
        const markerPoint = mapInstanceRef.current.latLngToContainerPoint(markerLatLng);
        
        // Detect dark mode
        const isDarkMode = document.documentElement.classList.contains('dark');
        const borderColor = isDarkMode ? 'black' : 'white';
        const textColor = isDarkMode ? 'white' : 'black';

        // Calculate popup position to keep it within map bounds
        const mapContainerEl = mapInstanceRef.current.getContainer();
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

        // Close popup when clicking elsewhere or dragging map
        const closePopup = (event: any) => {
          // Check if the click is outside the popup
          if (!customPopup.contains(event.target)) {
            customPopup.remove();
            svg.remove();
            document.removeEventListener('click', closePopup);
            mapInstanceRef.current.off('dragstart', closePopupOnDrag);
          }
        };
        
        const closePopupOnDrag = () => {
          customPopup.remove();
          svg.remove();
          document.removeEventListener('click', closePopup);
          mapInstanceRef.current.off('dragstart', closePopupOnDrag);
        };
        
        // Add event listeners with a small delay to prevent immediate closure
        setTimeout(() => {
          document.addEventListener('click', closePopup);
          mapInstanceRef.current.on('dragstart', closePopupOnDrag);
        }, 100);
      });
    });
  };

  if (isLoading) {
    return (
      <div className="page-container justify-center items-center">
        <div className="text-xl">Loading map...</div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <Marquee />
      <TopMenu 
        currentView="map"
        onToggleView={handleToggleView}
        onToggleFilters={handleToggleFilters}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        showFilters={showFilters}
        filters={filters}
        onFilterChange={handleFilterChange}
        onApplyFilters={handleApplyFilters}
      />

      <div className="flex-1 mb-20 pt-28">
        <div 
          ref={mapRef}
          className="w-full h-[calc(100vh-12rem)] md:h-[calc(100vh-12rem)] citybee-element z-10"
          style={{ minHeight: '400px' }}
        />
      </div>

      <SpacesIconButton />
      <BeeLogoButton />
      <BottomNavigation />
    </div>
  );
}
