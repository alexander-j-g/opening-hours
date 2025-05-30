import { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import TopMenu from "../components/top-menu";
import FilterPanel from "../components/filter-panel";
import BottomNavigation from "../components/bottom-navigation";
import { spacesApi } from "../lib/api";
import type { FilterState, Space } from "../types";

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
    powerSupply: false,
    waterAccess: false,
    internetConnectivity: false,
    heatingCooling: false,
    flooringType: false,
    loadingAccess: false,
    layout: false,
    privacyLevel: false,
    acousticProperties: false,
    noiseLevel: false,
    foodPreparation: false,
    publicAccess: false,
    assemblyWork: false,
    parking: false,
    security: false,
    storage: false,
    wasteDisposal: false,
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

  const handleFilterChange = (filter: keyof FilterState) => {
    setFilters(prev => ({
      ...prev,
      [filter]: !prev[filter]
    }));
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const filteredSpaces = spaces.filter((space: Space) => {
    // Filter by search query (address)
    if (searchQuery.trim()) {
      const searchLower = searchQuery.toLowerCase();
      if (!space.address.toLowerCase().includes(searchLower) && 
          !space.name.toLowerCase().includes(searchLower)) {
        return false;
      }
    }

    // Filter by categories
    const activeFilters = Object.entries(filters)
      .filter(([_, isActive]) => isActive)
      .map(([key, _]) => key);

    if (activeFilters.length === 0) return true;

    return activeFilters.some(filter => {
      const categoryKey = filter as keyof typeof space.categories;
      return space.categories[categoryKey];
    });
  });

  useEffect(() => {
    // Load Leaflet dynamically
    if (!window.L) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);

      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = initializeMap;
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
      mapInstanceRef.current = window.L.map(mapRef.current).setView([48.2082, 16.3738], 13);

      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }).addTo(mapInstanceRef.current);

      updateMapMarkers();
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

    // Add new markers for filtered spaces
    filteredSpaces.forEach((space: Space) => {
      const marker = window.L.marker([parseFloat(space.lat), parseFloat(space.lng)])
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
        onSearchChange={handleSearchChange}
      />

      <FilterPanel 
        isVisible={showFilters}
        filters={filters}
        onFilterChange={handleFilterChange}
      />

      <div className="flex-1 mx-4 mb-20">
        <div 
          ref={mapRef}
          className="w-full h-full min-h-96 citybee-element z-10"
          style={{ minHeight: '400px' }}
        />
      </div>

      <BottomNavigation />
    </div>
  );
}
