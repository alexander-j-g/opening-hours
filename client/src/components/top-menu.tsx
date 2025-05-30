import { useState } from "react";
import { useLocation } from "wouter";

interface TopMenuProps {
  onToggleView: () => void;
  onToggleFilters: () => void;
  currentView: "time" | "map";
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function TopMenu({ onToggleView, onToggleFilters, currentView, searchQuery, onSearchChange }: TopMenuProps) {

  return (
    <div className="citybee-element p-4">
      <div className="flex items-center space-x-4">
        <div className="citybee-element w-32 overflow-hidden flex-shrink-0">
          <div className="flex flex-col">
            {currentView === "time" ? (
              <>
                <button 
                  className="px-4 py-3 text-lg bg-white text-black font-bold border-b-2 border-black"
                >
                  TIME
                </button>
                <button 
                  className="px-4 py-3 text-lg bg-black text-white cursor-pointer hover:bg-gray-800 transition-colors"
                  onClick={onToggleView}
                >
                  SPACE
                </button>
              </>
            ) : (
              <>
                <button 
                  className="px-4 py-3 text-lg bg-white text-black font-bold border-b-2 border-black"
                >
                  SPACE
                </button>
                <button 
                  className="px-4 py-3 text-lg bg-black text-white cursor-pointer hover:bg-gray-800 transition-colors"
                  onClick={onToggleView}
                >
                  TIME
                </button>
              </>
            )}
          </div>
        </div>
        
        <div className="citybee-element p-2 flex-1">
          <input 
            type="text" 
            placeholder="Search spaces..." 
            className="citybee-input w-full p-2"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        
        <button onClick={onToggleFilters} className="citybee-button px-4 py-2 flex-shrink-0">
          Filter
        </button>
      </div>
    </div>
  );
}