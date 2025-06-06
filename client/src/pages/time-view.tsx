import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import TopMenu from "../components/top-menu";
import FilterPanel from "../components/filter-panel";
import SpaceCard from "../components/space-card";
import BottomNavigation from "../components/bottom-navigation";
import { spacesApi } from "../lib/api";
import type { FilterState, TimeSelection } from "../types";
import type { Space } from "@shared/schema";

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

  const handleFilterChange = (filter: keyof FilterState) => {
    setFilters(prev => ({
      ...prev,
      [filter]: !prev[filter]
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

    // Then apply category filters
    const activeFilters = Object.entries(filters)
      .filter(([_, isActive]) => isActive)
      .map(([key, _]) => key);

    if (activeFilters.length === 0) return true;

    return activeFilters.some(filter => {
      const categoryKey = filter as keyof typeof space.categories;
      return space.categories[categoryKey];
    });
  });

  if (isLoading) {
    return (
      <div className="page-container justify-center items-center">
        <div className="text-xl">Loading spaces...</div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <TopMenu 
        currentView="time"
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
      <div className="content-scroll px-4 pt-20">
        <div className="space-y-4 pb-24">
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
    </div>
  );
}
