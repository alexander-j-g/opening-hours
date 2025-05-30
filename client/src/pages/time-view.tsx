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
      />

      <div className="content-scroll px-4">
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
      <div className="fixed bottom-16 left-0 right-0 citybee-element bg-white mx-4">
        {/* Mobile Layout */}
        <div className="md:hidden p-4">
          <div className="flex justify-between items-center">
            <label className="text-sm font-bold">Choose Time:</label>
            <div className="flex space-x-2">
              <input 
                type="date" 
                className="citybee-input px-2 py-1 text-xs"
                value={timeSelection.date}
                onChange={(e) => setTimeSelection(prev => ({ ...prev, date: e.target.value }))}
              />
              <input 
                type="time" 
                className="citybee-input px-2 py-1 text-xs"
                value={timeSelection.startTime}
                onChange={(e) => setTimeSelection(prev => ({ ...prev, startTime: e.target.value }))}
              />
              <input 
                type="time" 
                className="citybee-input px-2 py-1 text-xs"
                value={timeSelection.endTime}
                onChange={(e) => setTimeSelection(prev => ({ ...prev, endTime: e.target.value }))}
              />
            </div>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:block p-8">
          <div className="flex flex-col items-center space-y-6">
            <label className="text-2xl font-bold">Choose Time:</label>
            <div className="flex space-x-6">
              <div className="flex flex-col items-center space-y-2">
                <label className="text-lg font-medium">Date</label>
                <input 
                  type="date" 
                  className="citybee-input px-4 py-3 text-lg w-48 text-center"
                  style={{ 
                    colorScheme: 'light',
                    appearance: 'none',
                    WebkitAppearance: 'none',
                    MozAppearance: 'none'
                  }}
                  value={timeSelection.date}
                  onChange={(e) => setTimeSelection(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>
              <div className="flex flex-col items-center space-y-2">
                <label className="text-lg font-medium">Start Time</label>
                <input 
                  type="time" 
                  className="citybee-input px-4 py-3 text-lg w-32 text-center"
                  value={timeSelection.startTime}
                  onChange={(e) => setTimeSelection(prev => ({ ...prev, startTime: e.target.value }))}
                />
              </div>
              <div className="flex flex-col items-center space-y-2">
                <label className="text-lg font-medium">End Time</label>
                <input 
                  type="time" 
                  className="citybee-input px-4 py-3 text-lg w-32 text-center"
                  value={timeSelection.endTime}
                  onChange={(e) => setTimeSelection(prev => ({ ...prev, endTime: e.target.value }))}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
}
