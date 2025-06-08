import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { FilterState } from "@/types/index";

interface FilterPanelProps {
  isVisible: boolean;
  filters: FilterState;
  onFilterChange: (category: keyof FilterState, field: string, value: string | null) => void;
  onApplyFilters?: () => void;
}

export default function FilterPanel({ isVisible, filters, onFilterChange, onApplyFilters }: FilterPanelProps) {
  if (!isVisible) return null;

  return (
    <div className="absolute top-full left-0 right-0 bg-white border-2 border-black z-10 p-2 shadow-lg">
      <div className="space-y-1">
        {/* Features Section */}
        <div>
          <h3 className="font-semibold text-lg mb-1">Features</h3>

          {/* Physical Infrastructure */}
          <div className="mb-1">
            <h4 className="font-medium text-lg mb-1 text-black dark:text-white underline italic">Physical Infrastructure</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">

              <div>
                <Label className="text-xs font-medium block mt-[0px] mb-[0px]">Power Supply</Label>
                <Select 
                  value={filters.features.powerSupply || "any"} 
                  onValueChange={(value) => onFilterChange('features', 'powerSupply', value === "any" ? null : value)}
                >
                  <SelectTrigger className="w-full h-8">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="pt-[0px] pb-[0px] text-[12px]">
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="standard-outlets">Standard outlets</SelectItem>
                    <SelectItem value="high-voltage">High-voltage</SelectItem>
                    <SelectItem value="three-phase">Three-phase</SelectItem>
                    <SelectItem value="generator-backup">Generator backup</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-medium block mt-[0px] mb-[0px]">Water Access</Label>
                <Select 
                  value={filters.features.waterAccess || "any"} 
                  onValueChange={(value) => onFilterChange('features', 'waterAccess', value === "any" ? null : value)}
                >
                  <SelectTrigger className="w-full h-8">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="pt-[0px] pb-[0px] text-[12px]">
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="basic-tap">Basic tap</SelectItem>
                    <SelectItem value="full-kitchen">Full kitchen</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-medium block mt-[0px] mb-[0px]">Bathroom</Label>
                <Select 
                  value={filters.features.bathroom || "any"} 
                  onValueChange={(value) => onFilterChange('features', 'bathroom', value === "any" ? null : value)}
                >
                  <SelectTrigger className="w-full h-8">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="pt-[0px] pb-[0px] text-[12px]">
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="toilet">Toilet</SelectItem>
                    <SelectItem value="shower">Shower</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-medium block mt-[0px] mb-[0px]">Internet Connectivity</Label>
                <Select 
                  value={filters.features.internetConnectivity || "any"} 
                  onValueChange={(value) => onFilterChange('features', 'internetConnectivity', value === "any" ? null : value)}
                >
                  <SelectTrigger className="w-full h-8">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="pt-[0px] pb-[0px] text-[12px]">
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="basic-wifi">Basic WiFi</SelectItem>
                    <SelectItem value="high-speed-fiber">High-speed fiber</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-medium block mt-[0px] mb-[0px]">Heating/Cooling</Label>
                <Select 
                  value={filters.features.heatingCooling || "any"} 
                  onValueChange={(value) => onFilterChange('features', 'heatingCooling', value === "any" ? null : value)}
                >
                  <SelectTrigger className="w-full h-8">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="pt-[0px] pb-[0px] text-[12px]">
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="basic">Basic</SelectItem>
                    <SelectItem value="climate-controlled">Climate controlled</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-medium block mt-[0px] mb-[0px]">Flooring Type</Label>
                <Select 
                  value={filters.features.flooringType || "any"} 
                  onValueChange={(value) => onFilterChange('features', 'flooringType', value === "any" ? null : value)}
                >
                  <SelectTrigger className="w-full h-8">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="pt-[0px] pb-[0px] text-[12px]">
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="concrete">Concrete</SelectItem>
                    <SelectItem value="wood">Wood</SelectItem>
                    <SelectItem value="carpet">Carpet</SelectItem>
                    <SelectItem value="industrial">Industrial</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-medium block mt-[0px] mb-[0px]">Loading Access</Label>
                <Select 
                  value={filters.features.loadingAccess || "any"} 
                  onValueChange={(value) => onFilterChange('features', 'loadingAccess', value === "any" ? null : value)}
                >
                  <SelectTrigger className="w-full h-8">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="pt-[0px] pb-[0px] text-[12px]">
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="street-level">Street level</SelectItem>
                    <SelectItem value="loading-dock">Loading dock</SelectItem>
                    <SelectItem value="stairs-only">Stairs only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Space Configuration */}
          <div className="mb-1">
            <h4 className="font-medium text-lg mb-1 text-black dark:text-white underline italic">Space Configuration</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">

              <div>
                <Label className="text-xs font-medium block mt-[0px] mb-[0px]">Layout</Label>
                <Select 
                  value={filters.features.layout || "any"} 
                  onValueChange={(value) => onFilterChange('features', 'layout', value === "any" ? null : value)}
                >
                  <SelectTrigger className="w-full h-8">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="pt-[0px] pb-[0px] text-[12px]">
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="open-plan">Open plan</SelectItem>
                    <SelectItem value="divided-rooms">Divided rooms</SelectItem>
                    <SelectItem value="multiple-levels">Multiple levels</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-medium block mt-[0px] mb-[0px]">Privacy Level</Label>
                <Select 
                  value={filters.features.privacyLevel || "any"} 
                  onValueChange={(value) => onFilterChange('features', 'privacyLevel', value === "any" ? null : value)}
                >
                  <SelectTrigger className="w-full h-8">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="pt-[0px] pb-[0px] text-[12px]">
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="street-facing-windows">Street-facing windows</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                    <SelectItem value="semi-private">Semi-private</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-medium block mt-[0px] mb-[0px]">Acoustic Properties</Label>
                <Select 
                  value={filters.features.acousticProperties || "any"} 
                  onValueChange={(value) => onFilterChange('features', 'acousticProperties', value === "any" ? null : value)}
                >
                  <SelectTrigger className="w-full h-8">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="pt-[0px] pb-[0px] text-[12px]">
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="soundproof">Soundproof</SelectItem>
                    <SelectItem value="echo-prone">Echo-prone</SelectItem>
                    <SelectItem value="standard">Standard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Practical Considerations */}
          <div className="mb-1">
            <h4 className="font-medium text-lg mb-1 text-black dark:text-white underline italic">Practical Considerations</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">

              <div>
                <Label className="text-xs font-medium block mt-[0px] mb-[0px]">Parking Availability</Label>
                <Select 
                  value={filters.features.parking || "any"} 
                  onValueChange={(value) => onFilterChange('features', 'parking', value === "any" ? null : value)}
                >
                  <SelectTrigger className="w-full h-8">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="pt-[0px] pb-[0px] text-[12px]">
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="street">Street</SelectItem>
                    <SelectItem value="dedicated-spots">Dedicated spots</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-medium block mt-[0px] mb-[0px]">Security Features</Label>
                <Select 
                  value={filters.features.security || "any"} 
                  onValueChange={(value) => onFilterChange('features', 'security', value === "any" ? null : value)}
                >
                  <SelectTrigger className="w-full h-8">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="pt-[0px] pb-[0px] text-[12px]">
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="basic-locks">Basic locks</SelectItem>
                    <SelectItem value="alarm-system">Alarm system</SelectItem>
                    <SelectItem value="security-cameras">Security cameras</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-medium block mt-[0px] mb-[0px]">Storage Space</Label>
                <Select 
                  value={filters.features.storage || "any"} 
                  onValueChange={(value) => onFilterChange('features', 'storage', value === "any" ? null : value)}
                >
                  <SelectTrigger className="w-full h-8">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="pt-[0px] pb-[0px] text-[12px]">
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="minimal">Minimal</SelectItem>
                    <SelectItem value="dedicated-storage-areas">Dedicated storage areas</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-medium block mt-[0px] mb-[0px]">Waste Disposal</Label>
                <Select 
                  value={filters.features.wasteDisposal || "any"} 
                  onValueChange={(value) => onFilterChange('features', 'wasteDisposal', value === "any" ? null : value)}
                >
                  <SelectTrigger className="w-full h-8">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent className="pt-[0px] pb-[0px] text-[12px]">
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="standard-bins">Standard bins</SelectItem>
                    <SelectItem value="recycling">Recycling</SelectItem>
                    <SelectItem value="commercial-waste">Commercial waste</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        {/* Permissions Section */}
        <div>
          <h3 className="font-semibold text-lg mb-1">Permissions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">

            <div>
              <Label className="text-xs font-medium block mt-[0px] mb-[0px]">Noise Level Allowed</Label>
              <Select 
                value={filters.permissions.noiseLevel || "any"} 
                onValueChange={(value) => onFilterChange('permissions', 'noiseLevel', value === "any" ? null : value)}
              >
                <SelectTrigger className="w-full h-8">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent className="pt-[0px] pb-[0px] text-[12px]">
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="quiet-only">Quiet only</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="loud-music">Loud/music</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs font-medium block mt-[0px] mb-[0px]">Food Preparation</Label>
              <Select 
                value={filters.permissions.foodPreparation || "any"} 
                onValueChange={(value) => onFilterChange('permissions', 'foodPreparation', value === "any" ? null : value)}
              >
                <SelectTrigger className="w-full h-8">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent className="pt-[0px] pb-[0px] text-[12px]">
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="basic-prep">Basic prep</SelectItem>
                  <SelectItem value="commercial-kitchen">Commercial kitchen</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs font-medium block mt-[0px] mb-[0px]">Public Access</Label>
              <Select 
                value={filters.permissions.publicAccess || "any"} 
                onValueChange={(value) => onFilterChange('permissions', 'publicAccess', value === "any" ? null : value)}
              >
                <SelectTrigger className="w-full h-8">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent className="pt-[0px] pb-[0px] text-[12px]">
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="private-events-only">Private events only</SelectItem>
                  <SelectItem value="walk-in-customers-allowed">Walk-in customers allowed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs font-medium block mt-[0px] mb-[0px]">Assembly/Construction Work</Label>
              <Select 
                value={filters.permissions.assemblyWork || "any"} 
                onValueChange={(value) => onFilterChange('permissions', 'assemblyWork', value === "any" ? null : value)}
              >
                <SelectTrigger className="w-full h-8">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent className="pt-[0px] pb-[0px] text-[12px]">
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="light-assembly">Light assembly</SelectItem>
                  <SelectItem value="heavy-work">Heavy work</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Apply Filters Button */}
        <div className="pt-1 border-t">
          <Button 
            onClick={onApplyFilters} 
            className="w-full bg-black text-white hover:bg-gray-800 h-8"
          >
            Apply Filters
          </Button>
        </div>
      </div>
    </div>
  );
}