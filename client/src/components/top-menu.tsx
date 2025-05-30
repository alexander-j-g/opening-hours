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
    <div className="fixed top-0 left-0 right-0 citybee-element p-4 bg-white mx-4 z-40">
      <div className="flex items-stretch space-x-4 h-12">
        <div className="citybee-element overflow-hidden flex-shrink-0 h-full">
          <div className="flex flex-col h-full">
            {currentView === "time" ? (
              <>
                <button 
                  className="px-2 flex-1 text-base bg-white text-black font-bold border-b border-black"
                  style={{ fontStretch: '125%', letterSpacing: '0.1em' }}
                >
                  Time
                </button>
                <button 
                  className="px-2 flex-1 text-base bg-black text-white cursor-pointer hover:bg-gray-800 transition-colors"
                  onClick={onToggleView}
                  style={{ fontStretch: '125%', letterSpacing: '0.1em' }}
                >
                  Space
                </button>
              </>
            ) : (
              <>
                <button 
                  className="px-2 flex-1 text-base bg-white text-black font-bold border-b border-black"
                  style={{ fontStretch: '125%', letterSpacing: '0.1em' }}
                >
                  Space
                </button>
                <button 
                  className="px-2 flex-1 text-base bg-black text-white cursor-pointer hover:bg-gray-800 transition-colors"
                  onClick={onToggleView}
                  style={{ fontStretch: '125%', letterSpacing: '0.1em' }}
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
        
        <button onClick={onToggleFilters} className="citybee-button px-4 py-2 flex-shrink-0 h-full pt-[0px] pb-[0px] pl-[0px] pr-[0px] ml-[0px] mr-[0px]">
          Filter
        </button>
      </div>
    </div>
  );
}