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
    <div className="absolute top-full left-0 right-0 bg-white border-2 border-black z-10 shadow-lg">
      <div className="overflow-x-auto">
        {/* Header */}
        <div className="bg-gray-100 border-b-2 border-black p-4">
          <h3 className="font-bold text-lg text-center">Filter Configuration</h3>
        </div>
        
        {/* Features Table */}
        <div className="border-b-2 border-black">
          <div className="bg-gray-50 border-b border-gray-300 p-3">
            <h4 className="font-semibold text-md text-center">FEATURES</h4>
          </div>
          
          {/* Physical Infrastructure Section */}
          <div className="border-b border-gray-300">
            <div className="bg-gray-200 border-b border-gray-300 p-2">
              <h5 className="font-medium text-sm text-center">Physical Infrastructure</h5>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              
              <div className="border-r border-gray-300 p-3">
                <div className="bg-white border border-gray-400 rounded-none">
                  <div className="bg-gray-100 px-2 py-1 border-b border-gray-400">
                    <Label className="text-xs font-semibold uppercase tracking-wide">Power Supply</Label>
                  </div>
                  <div className="p-2">
                    <Select 
                      value={filters.features.powerSupply || "any"} 
                      onValueChange={(value) => onFilterChange('features', 'powerSupply', value === "any" ? null : value)}
                    >
                      <SelectTrigger className="w-full border-gray-300 rounded-none">
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any</SelectItem>
                        <SelectItem value="standard-outlets">Standard outlets</SelectItem>
                        <SelectItem value="high-voltage">High-voltage</SelectItem>
                        <SelectItem value="three-phase">Three-phase</SelectItem>
                        <SelectItem value="generator-backup">Generator backup</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="border-r border-gray-300 p-3">
                <div className="bg-white border border-gray-400 rounded-none">
                  <div className="bg-gray-100 px-2 py-1 border-b border-gray-400">
                    <Label className="text-xs font-semibold uppercase tracking-wide">Water Access</Label>
                  </div>
                  <div className="p-2">
                    <Select 
                      value={filters.features.waterAccess || "any"} 
                      onValueChange={(value) => onFilterChange('features', 'waterAccess', value === "any" ? null : value)}
                    >
                      <SelectTrigger className="w-full border-gray-300 rounded-none">
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any</SelectItem>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="basic-tap">Basic tap</SelectItem>
                        <SelectItem value="full-kitchen">Full kitchen</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="border-r border-gray-300 p-3">
                <div className="bg-white border border-gray-400 rounded-none">
                  <div className="bg-gray-100 px-2 py-1 border-b border-gray-400">
                    <Label className="text-xs font-semibold uppercase tracking-wide">Bathroom</Label>
                  </div>
                  <div className="p-2">
                    <Select 
                      value={filters.features.bathroom || "any"} 
                      onValueChange={(value) => onFilterChange('features', 'bathroom', value === "any" ? null : value)}
                    >
                      <SelectTrigger className="w-full border-gray-300 rounded-none">
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any</SelectItem>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="toilet">Toilet</SelectItem>
                        <SelectItem value="shower">Shower</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="border-r border-gray-300 p-3">
                <div className="bg-white border border-gray-400 rounded-none">
                  <div className="bg-gray-100 px-2 py-1 border-b border-gray-400">
                    <Label className="text-xs font-semibold uppercase tracking-wide">Internet</Label>
                  </div>
                  <div className="p-2">
                    <Select 
                      value={filters.features.internetConnectivity || "any"} 
                      onValueChange={(value) => onFilterChange('features', 'internetConnectivity', value === "any" ? null : value)}
                    >
                      <SelectTrigger className="w-full border-gray-300 rounded-none">
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any</SelectItem>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="basic-wifi">Basic WiFi</SelectItem>
                        <SelectItem value="high-speed-fiber">High-speed fiber</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="border-r border-gray-300 p-3">
                <div className="bg-white border border-gray-400 rounded-none">
                  <div className="bg-gray-100 px-2 py-1 border-b border-gray-400">
                    <Label className="text-xs font-semibold uppercase tracking-wide">HVAC</Label>
                  </div>
                  <div className="p-2">
                    <Select 
                      value={filters.features.heatingCooling || "any"} 
                      onValueChange={(value) => onFilterChange('features', 'heatingCooling', value === "any" ? null : value)}
                    >
                      <SelectTrigger className="w-full border-gray-300 rounded-none">
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any</SelectItem>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="basic">Basic</SelectItem>
                        <SelectItem value="climate-controlled">Climate controlled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="border-r border-gray-300 p-3">
                <div className="bg-white border border-gray-400 rounded-none">
                  <div className="bg-gray-100 px-2 py-1 border-b border-gray-400">
                    <Label className="text-xs font-semibold uppercase tracking-wide">Flooring</Label>
                  </div>
                  <div className="p-2">
                    <Select 
                      value={filters.features.flooringType || "any"} 
                      onValueChange={(value) => onFilterChange('features', 'flooringType', value === "any" ? null : value)}
                    >
                      <SelectTrigger className="w-full border-gray-300 rounded-none">
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any</SelectItem>
                        <SelectItem value="concrete">Concrete</SelectItem>
                        <SelectItem value="wood">Wood</SelectItem>
                        <SelectItem value="carpet">Carpet</SelectItem>
                        <SelectItem value="industrial">Industrial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="border-r border-gray-300 p-3">
                <div className="bg-white border border-gray-400 rounded-none">
                  <div className="bg-gray-100 px-2 py-1 border-b border-gray-400">
                    <Label className="text-xs font-semibold uppercase tracking-wide">Loading</Label>
                  </div>
                  <div className="p-2">
                    <Select 
                      value={filters.features.loadingAccess || "any"} 
                      onValueChange={(value) => onFilterChange('features', 'loadingAccess', value === "any" ? null : value)}
                    >
                      <SelectTrigger className="w-full border-gray-300 rounded-none">
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any</SelectItem>
                        <SelectItem value="street-level">Street level</SelectItem>
                        <SelectItem value="loading-dock">Loading dock</SelectItem>
                        <SelectItem value="stairs-only">Stairs only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Space Configuration Section */}
          <div className="border-b border-gray-300">
            <div className="bg-gray-200 border-b border-gray-300 p-2">
              <h5 className="font-medium text-sm text-center">Space Configuration</h5>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              
              <div className="border-r border-gray-300 p-3">
                <div className="bg-white border border-gray-400 rounded-none">
                  <div className="bg-gray-100 px-2 py-1 border-b border-gray-400">
                    <Label className="text-xs font-semibold uppercase tracking-wide">Layout</Label>
                  </div>
                  <div className="p-2">
                    <Select 
                      value={filters.features.layout || "any"} 
                      onValueChange={(value) => onFilterChange('features', 'layout', value === "any" ? null : value)}
                    >
                      <SelectTrigger className="w-full border-gray-300 rounded-none">
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any</SelectItem>
                        <SelectItem value="open-plan">Open plan</SelectItem>
                        <SelectItem value="divided-rooms">Divided rooms</SelectItem>
                        <SelectItem value="multiple-levels">Multiple levels</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="border-r border-gray-300 p-3">
                <div className="bg-white border border-gray-400 rounded-none">
                  <div className="bg-gray-100 px-2 py-1 border-b border-gray-400">
                    <Label className="text-xs font-semibold uppercase tracking-wide">Privacy</Label>
                  </div>
                  <div className="p-2">
                    <Select 
                      value={filters.features.privacyLevel || "any"} 
                      onValueChange={(value) => onFilterChange('features', 'privacyLevel', value === "any" ? null : value)}
                    >
                      <SelectTrigger className="w-full border-gray-300 rounded-none">
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any</SelectItem>
                        <SelectItem value="street-facing-windows">Street-facing windows</SelectItem>
                        <SelectItem value="private">Private</SelectItem>
                        <SelectItem value="semi-private">Semi-private</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="border-r border-gray-300 p-3">
                <div className="bg-white border border-gray-400 rounded-none">
                  <div className="bg-gray-100 px-2 py-1 border-b border-gray-400">
                    <Label className="text-xs font-semibold uppercase tracking-wide">Acoustics</Label>
                  </div>
                  <div className="p-2">
                    <Select 
                      value={filters.features.acousticProperties || "any"} 
                      onValueChange={(value) => onFilterChange('features', 'acousticProperties', value === "any" ? null : value)}
                    >
                      <SelectTrigger className="w-full border-gray-300 rounded-none">
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any</SelectItem>
                        <SelectItem value="soundproof">Soundproof</SelectItem>
                        <SelectItem value="echo-prone">Echo-prone</SelectItem>
                        <SelectItem value="standard">Standard</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Practical Considerations Section */}
          <div>
            <div className="bg-gray-200 border-b border-gray-300 p-2">
              <h5 className="font-medium text-sm text-center">Practical Considerations</h5>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              
              <div className="border-r border-gray-300 p-3">
                <div className="bg-white border border-gray-400 rounded-none">
                  <div className="bg-gray-100 px-2 py-1 border-b border-gray-400">
                    <Label className="text-xs font-semibold uppercase tracking-wide">Parking</Label>
                  </div>
                  <div className="p-2">
                    <Select 
                      value={filters.features.parking || "any"} 
                      onValueChange={(value) => onFilterChange('features', 'parking', value === "any" ? null : value)}
                    >
                      <SelectTrigger className="w-full border-gray-300 rounded-none">
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any</SelectItem>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="street">Street</SelectItem>
                        <SelectItem value="dedicated-spots">Dedicated spots</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="border-r border-gray-300 p-3">
                <div className="bg-white border border-gray-400 rounded-none">
                  <div className="bg-gray-100 px-2 py-1 border-b border-gray-400">
                    <Label className="text-xs font-semibold uppercase tracking-wide">Security</Label>
                  </div>
                  <div className="p-2">
                    <Select 
                      value={filters.features.security || "any"} 
                      onValueChange={(value) => onFilterChange('features', 'security', value === "any" ? null : value)}
                    >
                      <SelectTrigger className="w-full border-gray-300 rounded-none">
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any</SelectItem>
                        <SelectItem value="basic-locks">Basic locks</SelectItem>
                        <SelectItem value="alarm-system">Alarm system</SelectItem>
                        <SelectItem value="security-cameras">Security cameras</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="border-r border-gray-300 p-3">
                <div className="bg-white border border-gray-400 rounded-none">
                  <div className="bg-gray-100 px-2 py-1 border-b border-gray-400">
                    <Label className="text-xs font-semibold uppercase tracking-wide">Storage</Label>
                  </div>
                  <div className="p-2">
                    <Select 
                      value={filters.features.storage || "any"} 
                      onValueChange={(value) => onFilterChange('features', 'storage', value === "any" ? null : value)}
                    >
                      <SelectTrigger className="w-full border-gray-300 rounded-none">
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any</SelectItem>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="minimal">Minimal</SelectItem>
                        <SelectItem value="dedicated-storage-areas">Dedicated storage areas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="border-r border-gray-300 p-3">
                <div className="bg-white border border-gray-400 rounded-none">
                  <div className="bg-gray-100 px-2 py-1 border-b border-gray-400">
                    <Label className="text-xs font-semibold uppercase tracking-wide">Waste</Label>
                  </div>
                  <div className="p-2">
                    <Select 
                      value={filters.features.wasteDisposal || "any"} 
                      onValueChange={(value) => onFilterChange('features', 'wasteDisposal', value === "any" ? null : value)}
                    >
                      <SelectTrigger className="w-full border-gray-300 rounded-none">
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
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
          </div>
        </div>

        {/* Permissions Section */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Permissions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div>
              <Label className="text-sm font-medium mb-2 block">Noise Level Allowed</Label>
              <Select 
                value={filters.permissions.noiseLevel || "any"} 
                onValueChange={(value) => onFilterChange('permissions', 'noiseLevel', value === "any" ? null : value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="quiet-only">Quiet only</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="loud-music">Loud/music</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">Food Preparation</Label>
              <Select 
                value={filters.permissions.foodPreparation || "any"} 
                onValueChange={(value) => onFilterChange('permissions', 'foodPreparation', value === "any" ? null : value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="basic-prep">Basic prep</SelectItem>
                  <SelectItem value="commercial-kitchen">Commercial kitchen</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">Public Access</Label>
              <Select 
                value={filters.permissions.publicAccess || "any"} 
                onValueChange={(value) => onFilterChange('permissions', 'publicAccess', value === "any" ? null : value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="private-events-only">Private events only</SelectItem>
                  <SelectItem value="walk-in-customers-allowed">Walk-in customers allowed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">Assembly/Construction Work</Label>
              <Select 
                value={filters.permissions.assemblyWork || "any"} 
                onValueChange={(value) => onFilterChange('permissions', 'assemblyWork', value === "any" ? null : value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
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
        <div className="pt-4 border-t">
          <Button 
            onClick={onApplyFilters} 
            className="w-full bg-black text-white hover:bg-gray-800"
          >
            Apply Filters
          </Button>
        </div>
      </div>
    </div>
  );
}