import { useState } from "react";
import { useLocation } from "wouter";
import FilterPanel from "./filter-panel";
import ThemeToggle from "./theme-toggle";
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
    <div className="absolute top-0 left-0 right-0 p-4 bg-white dark:bg-black z-40 border-b border-black dark:border-white">
      <div className="flex items-stretch space-x-4 h-12">
        <div className="citybee-element overflow-hidden flex-shrink-0 h-full md:hidden">
          <div className="flex flex-col h-full">
            {currentView === "time" ? (
              <>
                <button 
                  className="px-2 flex-1 text-base bg-white dark:bg-black text-black dark:text-white font-bold border-b border-black dark:border-white jost-font"
                >
                  Time
                </button>
                <button 
                  className="px-2 flex-1 text-base bg-black dark:bg-white text-white dark:text-black cursor-pointer hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors jost-font"
                  onClick={onToggleView}
                >
                  Space
                </button>
              </>
            ) : (
              <>
                <button 
                  className="px-2 flex-1 text-base bg-white dark:bg-black text-black dark:text-white font-bold border-b border-black dark:border-white jost-font"
                >
                  Space
                </button>
                <button 
                  className="px-2 flex-1 text-base bg-black dark:bg-white text-white dark:text-black cursor-pointer hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors jost-font"
                  onClick={onToggleView}
                >
                  Time
                </button>
              </>
            )}
          </div>
        </div>
        
        <div className="p-2 flex-1 outline-none h-full flex items-center ml-[0px] mr-[0px] pl-[0px] pr-[0px] pt-[0px] pb-[0px] border-0 bg-transparent">
          <input 
            type="text" 
            placeholder="Search spaces..." 
            className="w-full p-2 border-none bg-transparent focus:ring-0 focus:outline-none pl-[0px] pr-[0px] pt-[8px] pb-[8px] text-sm placeholder:text-sm"
            value={searchQuery}
            onChange={(e) => {
              console.log('TopMenu input onChange:', e.target.value);
              console.log('onSearchChange function:', typeof onSearchChange);
              onSearchChange(e.target.value);
            }}
            onInput={(e) => {
              console.log('TopMenu input onInput:', (e.target as HTMLInputElement).value);
            }}
          />
        </div>
        
        <button 
          onClick={onToggleFilters} 
          className="px-4 py-2 flex-shrink-0 h-full pt-[0px] pb-[0px] jost-font pl-[0px] pr-[0px] focus:outline-none focus:ring-0 ml-[0px] mr-[0px] border-0 bg-transparent text-black dark:text-white transition-colors duration-200 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black"
        >
          Filter
        </button>
        
        <div className="flex-shrink-0 h-full">
          <ThemeToggle />
        </div>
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