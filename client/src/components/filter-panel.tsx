import { FilterState } from "../types";

interface FilterPanelProps {
  isVisible: boolean;
  filters: FilterState;
  onFilterChange: (filter: keyof FilterState) => void;
  onApplyFilters?: () => void;
}

const filterOptions: { key: keyof FilterState; label: string }[] = [
  { key: "powerSupply", label: "Power Supply" },
  { key: "waterAccess", label: "Water Access" },
  { key: "internetConnectivity", label: "Internet" },
  { key: "heatingCooling", label: "Climate Control" },
  { key: "parking", label: "Parking" },
  { key: "security", label: "Security" },
  { key: "storage", label: "Storage" },
  { key: "foodPreparation", label: "Food Prep" },
  { key: "noiseLevel", label: "Noise Level" },
  { key: "privacyLevel", label: "Privacy" },
  { key: "assemblyWork", label: "Assembly Work" },
  { key: "wasteDisposal", label: "Waste Disposal" },
];

export default function FilterPanel({ isVisible, filters, onFilterChange, onApplyFilters }: FilterPanelProps) {
  if (!isVisible) return null;

  return (
    <div className="citybee-element mx-4 mb-2 p-4">
      <h3 className="font-bold mb-3">Filter by Categories</h3>
      <div className="grid grid-cols-2 gap-2 text-sm mb-4">
        {filterOptions.map(({ key, label }) => (
          <button
            key={key}
            className={`filter-toggle px-3 py-2 ${filters[key] ? 'active' : ''}`}
            onClick={() => onFilterChange(key)}
          >
            {label}
          </button>
        ))}
      </div>
      {onApplyFilters && (
        <button
          onClick={onApplyFilters}
          className="citybee-button w-full py-2 px-4 font-bold"
        >
          Apply Filters
        </button>
      )}
    </div>
  );
}
