import { useState } from "react";
import { useLocation } from "wouter";

interface TopMenuProps {
  onToggleView: () => void;
  onToggleFilters: () => void;
  currentView: "time" | "map";
  onSearchChange?: (query: string) => void;
}

export default function TopMenu({ onToggleView, onToggleFilters, currentView, onSearchChange }: TopMenuProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (onSearchChange) {
      onSearchChange(query);
    }
  };

  return (
    <div className="citybee-element p-4">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center space-x-4">
          <span className="text-lg font-bold">
            {currentView === "time" ? "TIME" : "SPACE"}
          </span>
          <div className="citybee-element p-2">
            <label className="flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="hidden" 
                onChange={onToggleView}
                checked={currentView === "map"}
              />
              <span className="citybee-button px-3 py-1 text-sm">
                {currentView === "time" ? "SPACE" : "TIME"}
              </span>
            </label>
          </div>
        </div>
        <button onClick={onToggleFilters} className="citybee-button px-4 py-2">
          Filter
        </button>
      </div>
      
      <div className="citybee-element p-2">
        <input 
          type="text" 
          placeholder="Search by address..." 
          className="citybee-input w-full p-2"
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>
    </div>
  );
}
