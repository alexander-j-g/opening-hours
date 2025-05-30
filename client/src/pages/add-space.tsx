import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { insertSpaceSchema } from "@shared/schema";
import { z } from "zod";
import { Upload, MapPin, Calendar, Settings } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";

// Extend the space schema for the form
const addSpaceSchema = insertSpaceSchema.extend({
  images: z.array(z.string()).optional().default([]),
  availability: z.object({
    dates: z.array(z.string()).default([]),
    hours: z.string().default("9:00-18:00")
  }),
  categories: z.object({
    powerSupply: z.string().default("standard"),
    waterAccess: z.string().default("basic-tap"),
    internetConnectivity: z.string().default("basic-wifi"),
    heatingCooling: z.string().default("basic"),
    flooringType: z.string().default("concrete"),
    loadingAccess: z.string().default("street-level"),
    layout: z.string().default("open-plan"),
    privacyLevel: z.string().default("semi-private"),
    acousticProperties: z.string().default("standard"),
    noiseLevel: z.string().default("moderate"),
    foodPreparation: z.string().default("none"),
    publicAccess: z.string().default("private-events-only"),
    assemblyWork: z.string().default("light-assembly"),
    parking: z.string().default("street"),
    security: z.string().default("basic-locks"),
    storage: z.string().default("minimal"),
    wasteDisposal: z.string().default("standard-bins")
  })
});

type AddSpaceFormData = z.infer<typeof addSpaceSchema>;

// OpenStreetMap Nominatim API for address suggestions
const getAddressSuggestions = async (query: string) => {
  if (!query || query.length < 3) return [];
  
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&countrycodes=at&addressdetails=1`,
      {
        headers: {
          'User-Agent': 'CityBee-Space-Booking-App'
        }
      }
    );
    
    if (!response.ok) return [];
    
    const data = await response.json();
    return data.map((item: any) => ({
      display_name: item.display_name,
      lat: item.lat,
      lon: item.lon
    }));
  } catch (error) {
    console.error('Error fetching address suggestions:', error);
    return [];
  }
};

export default function AddSpace() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [addressQuery, setAddressQuery] = useState("");
  const [addressSuggestions, setAddressSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [restrictions, setRestrictions] = useState("");
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);

  const form = useForm<AddSpaceFormData>({
    resolver: zodResolver(addSpaceSchema),
    defaultValues: {
      name: "",
      address: "",
      description: "",
      lat: "48.2082", // Default Vienna coordinates
      lng: "16.3738",
      images: [],
      availability: {
        dates: [],
        hours: "9:00-18:00"
      },
      categories: {
        powerSupply: "standard",
        waterAccess: "basic-tap",
        internetConnectivity: "basic-wifi",
        heatingCooling: "basic",
        flooringType: "concrete",
        loadingAccess: "street-level",
        layout: "open-plan",
        privacyLevel: "semi-private",
        acousticProperties: "standard",
        noiseLevel: "moderate",
        foodPreparation: "none",
        publicAccess: "private-events-only",
        assemblyWork: "light-assembly",
        parking: "street",
        security: "basic-locks",
        storage: "minimal",
        wasteDisposal: "standard-bins"
      }
    }
  });

  const addSpaceMutation = useMutation({
    mutationFn: (data: AddSpaceFormData) => apiRequest("POST", "/api/spaces", data),
    onSuccess: () => {
      toast({
        title: "Space Added Successfully",
        description: "Your space has been added and is now available for booking.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/spaces"] });
      setLocation("/");
    },
    onError: (error: any) => {
      toast({
        title: "Error Adding Space",
        description: error.message || "There was a problem adding your space. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleAddressChange = async (value: string) => {
    setAddressQuery(value);
    form.setValue("address", value);
    
    if (value.length >= 3) {
      const suggestions = await getAddressSuggestions(value);
      setAddressSuggestions(suggestions);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const selectAddress = (suggestion: any) => {
    setAddressQuery(suggestion.display_name);
    form.setValue("address", suggestion.display_name);
    form.setValue("lat", suggestion.lat);
    form.setValue("lng", suggestion.lon);
    setShowSuggestions(false);
  };

  const onSubmit = (data: AddSpaceFormData) => {
    addSpaceMutation.mutate(data);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pb-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pb-20">
        <Card className="w-full max-w-md mx-4">
          <CardHeader className="text-center">
            <CardTitle>Sign In Required</CardTitle>
            <CardDescription>You need to sign in to add a space</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button asChild className="w-full">
              <a href="/api/login">Sign In</a>
            </Button>
            <Button variant="outline" asChild className="w-full">
              <Link href="/">Browse Spaces</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-center mb-2">Add Space</h1>
            <p className="text-gray-600 text-center">Share your space with the CityBee community</p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Name Field */}
              <div className="citybee-element bg-white p-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg font-medium">Name:</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter space name"
                          className="border-2 border-black bg-transparent text-lg p-4 h-14"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Address Field with Predictive Search */}
              <div className="citybee-element bg-white p-4 relative">
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg font-medium flex items-center">
                        <MapPin className="w-5 h-5 mr-2" />
                        Address:
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            placeholder="Start typing an address..."
                            className="border-2 border-black bg-transparent text-lg p-4 h-14"
                            value={addressQuery}
                            onChange={(e) => handleAddressChange(e.target.value)}
                            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                            onFocus={() => addressQuery.length >= 2 && setShowSuggestions(true)}
                          />
                          {showSuggestions && addressSuggestions.length > 0 && (
                            <div className="absolute top-full left-0 right-0 bg-white border-2 border-t-0 border-black max-h-48 overflow-y-auto z-10">
                              {addressSuggestions.map((suggestion, index) => (
                                <button
                                  key={index}
                                  type="button"
                                  className="w-full text-left p-3 hover:bg-gray-100 border-b border-gray-200 last:border-b-0"
                                  onClick={() => selectAddress(suggestion)}
                                >
                                  <div className="flex items-center">
                                    <MapPin className="w-4 h-4 mr-2 text-gray-500" />
                                    <div className="text-sm">{suggestion.display_name}</div>
                                  </div>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Description Field */}
              <div className="citybee-element bg-white p-4">
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg font-medium">Description:</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe your space, its features, and what makes it special..."
                          className="border-2 border-black bg-transparent text-lg p-4 min-h-32 resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Upload Images */}
              <div className="citybee-element bg-white p-4">
                <Label className="text-lg font-medium flex items-center mb-4">
                  <Upload className="w-5 h-5 mr-2" />
                  Upload Images
                </Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">Drag and drop images here, or click to browse</p>
                  <p className="text-sm text-gray-500">Upload up to 10 images (JPG, PNG, max 5MB each)</p>
                  <Button type="button" variant="outline" className="mt-4">
                    Choose Files
                  </Button>
                </div>
              </div>

              {/* Add Restrictions */}
              <div className="citybee-element bg-white p-4">
                <Label className="text-lg font-medium flex items-center mb-4">
                  <Settings className="w-5 h-5 mr-2" />
                  Add Restrictions
                </Label>
                <Textarea
                  placeholder="Specify any rules, restrictions, or requirements for your space (noise levels, equipment usage, etc.)"
                  className="border-2 border-black bg-transparent text-lg p-4 min-h-24 resize-none"
                  value={restrictions}
                  onChange={(e) => setRestrictions(e.target.value)}
                />
              </div>

              {/* Available From */}
              <div className="citybee-element bg-white p-4">
                <Label className="text-lg font-medium flex items-center mb-4">
                  <Calendar className="w-5 h-5 mr-2" />
                  Available from:
                </Label>
                
                <div className="space-y-4">
                  {/* Calendar for date selection */}
                  <div>
                    <Label className="text-sm font-medium mb-2 block">Select Available Dates:</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          type="button"
                          variant="outline"
                          className="w-full h-14 border-2 border-black justify-start text-left font-normal"
                        >
                          <Calendar className="mr-2 h-4 w-4" />
                          {selectedDates.length > 0
                            ? `${selectedDates.length} date(s) selected`
                            : "Select available dates"
                          }
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarComponent
                          mode="multiple"
                          selected={selectedDates}
                          onSelect={(dates) => {
                            setSelectedDates(dates || []);
                            const dateStrings = (dates || []).map(date => format(date, 'yyyy-MM-dd'));
                            form.setValue("availability.dates", dateStrings);
                          }}
                          className="rounded-md border"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  {/* Hours input */}
                  <FormField
                    control={form.control}
                    name="availability.hours"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium">Available Hours:</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="e.g., 9:00-18:00, Monday-Friday"
                            className="border-2 border-black bg-transparent text-lg p-4 h-14"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="citybee-element bg-white">
                <Button
                  type="submit"
                  className="w-full h-16 text-xl font-medium"
                  disabled={addSpaceMutation.isPending}
                >
                  {addSpaceMutation.isPending ? "Adding Space..." : "Add Space"}
                </Button>
              </div>

              {/* Menu Button */}
              <div className="citybee-element bg-white">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full h-16 text-xl font-medium"
                  asChild
                >
                  <Link href="/">Menu</Link>
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}