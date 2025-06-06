import { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import TopMenu from "../components/top-menu";
import FilterPanel from "../components/filter-panel";
import BottomNavigation from "../components/bottom-navigation";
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

  const filteredSpaces = spaces.filter((space: Space) => {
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
    if (mapInstanceRef.current && filteredSpaces.length > 0) {
      updateMapMarkers();
    }
  }, [filteredSpaces]);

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
      iconUrl: '/location-marker.png',
      iconSize: [32, 32],
      iconAnchor: [16, 16],
      popupAnchor: [0, -16]
    });

    // Add new markers for filtered spaces
    filteredSpaces.forEach((space: Space) => {
      const marker = window.L.marker([parseFloat(space.lat), parseFloat(space.lng)], { icon: locationIcon })
        .addTo(mapInstanceRef.current);

      const popupContent = `
        <div style="font-family: 'Times New Roman', serif; border: 2px solid black; background: white; padding: 8px;">
          <h4 style="font-weight: bold; margin: 0 0 4px 0;">${space.name}</h4>
          <p style="font-size: 12px; margin: 0 0 8px 0;">${space.address}</p>
          <button onclick="window.location.href='/space/${space.id}'" style="border: 2px solid black; background: white; color: black; padding: 4px 8px; font-size: 12px; cursor: pointer;">
            View Details
          </button>
        </div>
      `;

      marker.bindPopup(popupContent);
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
      <TopMenu 
        currentView="map"
        onToggleView={handleToggleView}
        onToggleFilters={handleToggleFilters}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <FilterPanel 
        isVisible={showFilters}
        filters={filters}
        onFilterChange={handleFilterChange}
        onApplyFilters={handleApplyFilters}
      />

      <div className="flex-1 mx-4 mb-20 pt-20">
        <div 
          ref={mapRef}
          className="w-full h-[calc(100vh-8rem)] md:h-[calc(100vh-8rem)] citybee-element z-10"
          style={{ minHeight: '400px' }}
        />
      </div>

      <BottomNavigation />
    </div>
  );
}
