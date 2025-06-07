import { useState } from "react";
import { useLocation } from "wouter";
import FilterPanel from "./filter-panel";
import type { FilterState } from "@/types/index";

interface TopMenuProps {
  onToggleView: () => void;
  onToggleFilters: () => void;
  currentView: "time" | "map";
  searchQuery: string;
  onSearchChange: (query: string) => void;
  showFilters: boolean;
  filters: FilterState;
  onFilterChange: (category: keyof FilterState, field: string, value: string | null) => void;
  onApplyFilters: () => void;
}

export default function TopMenu({ onToggleView, onToggleFilters, currentView, searchQuery, onSearchChange, showFilters, filters, onFilterChange, onApplyFilters }: TopMenuProps) {

  return (
    <div className="absolute top-0 left-0 right-0 p-4 bg-white z-40 border-b border-black">
      <div className="flex items-stretch space-x-4 h-12">
        <div className="citybee-element overflow-hidden flex-shrink-0 h-full">
          <div className="flex flex-col h-full">
            {currentView === "time" ? (
              <>
                <button 
                  className="px-1 py-1 flex-1 bg-white text-black font-bold border-b border-black jost-medium ml-[0px] mr-[0px] mt-[-4px] mb-[-4px] pt-[0px] pb-[0px] text-[24px]"
                >
                  Time
                </button>
                <button 
                  className="px-1 py-1 flex-1 text-xl bg-black text-white cursor-pointer hover:bg-gray-800 transition-colors jost-medium pt-[0px] pb-[0px]"
                  onClick={onToggleView}
                >
                  Space
                </button>
              </>
            ) : (
              <>
                <button 
                  className="px-1 py-1 flex-1 bg-white text-black font-bold border-b border-black jost-medium text-[24px] pt-[0px] pb-[0px] mt-[-4px] mb-[-4px]"
                >
                  Space
                </button>
                <button 
                  className="px-1 py-1 flex-1 text-xl bg-black text-white cursor-pointer hover:bg-gray-800 transition-colors jost-medium pt-[0px] pb-[0px]"
                  onClick={onToggleView}
                >
                  Time
                </button>
              </>
            )}
          </div>
        </div>
        
        <div className="citybee-element p-2 flex-1 outline-none h-full flex items-center ml-[0px] mr-[0px] pl-[0px] pr-[0px] pt-[0px] pb-[0px]">
          <input 
            type="text" 
            placeholder="Search spaces..." 
            className="w-full p-2 border-none bg-transparent focus:ring-0 focus:outline-none"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        
        <button 
          onClick={onToggleFilters} 
          className="citybee-button px-2 py-1 flex-shrink-0 h-full jost-medium pt-[0px] pb-[0px] text-[24px] font-medium"
        >
          Filter
        </button>
      </div>
      <FilterPanel 
        isVisible={showFilters}
        filters={filters}
        onFilterChange={onFilterChange}
        onApplyFilters={onApplyFilters}
      />
    </div>
  );
}