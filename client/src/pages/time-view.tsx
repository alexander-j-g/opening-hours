import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import TopMenu from "../components/top-menu";
import BottomNavigation from "../components/bottom-navigation";
import BeeLogoButton from "../components/bee-logo-button";
import SpaceCard from "../components/space-card";
import { spacesApi } from "../lib/api";
import type { FilterState } from "../types";
import type { Space } from "@shared/schema";
import backgroundGif from "@assets/20250607170820_2-ezgif.com-optimize.gif";

export default function TimeView() {
  const [, setLocation] = useLocation();
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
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

  const { data: spaces = [], isLoading } = useQuery({
    queryKey: ["/api/spaces"],
    queryFn: spacesApi.getAll,
  });

  const handleToggleView = () => {
    setLocation("/map");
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

  if (isLoading) {
    return (
      <div className="page-container justify-center items-center">
        <div className="text-xl">Loading spaces...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      {/* Background GIF */}
      <div className="fixed inset-0 w-full h-full z-0">
        <img
          src={backgroundGif}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative z-10 page-container bg-transparent">
        <TopMenu 
        currentView="time"
        onToggleView={handleToggleView}
        onToggleFilters={handleToggleFilters}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        showFilters={showFilters}
        filters={filters}
        onFilterChange={handleFilterChange}
        onApplyFilters={handleApplyFilters}
      />
      <div className="content-scroll pt-20">
        <div className="space-y-0 pb-24">
          {filteredSpaces.length === 0 ? (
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
      {/* Bottom Time Picker */}
      <div className="fixed bottom-16 left-0 right-0 citybee-element p-4 bg-white mx-4 pt-[4px] pb-[4px]">
        <div className="flex flex-col md:flex-row md:justify-center md:items-center gap-3">
          <label className="md:text-base font-bold md:flex-shrink-0 text-[16px] pt-[0px] pb-[0px] mt-[-6px] mb-[-6px]">Choose Time:</label>
          <div className="flex space-x-2 md:space-x-4">
            <input 
              type="date" 
              className="citybee-input px-2 py-2 text-xs md:text-base md:px-4 md:py-3 flex-1 calendar-upward"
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
        <BottomNavigation />
        <BeeLogoButton />
      </div>
    </div>
  );
}