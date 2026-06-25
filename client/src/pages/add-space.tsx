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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";
import BottomNavigation from "../components/bottom-navigation";
import BeeLogoButton from "../components/bee-logo-button";
import SpacesIconButton from "../components/spaces-icon-button";
import Marquee from "../components/marquee";

// Extend the space schema for the form
const addSpaceSchema = insertSpaceSchema.extend({
  images: z.array(z.string()).optional().default([]),
  availability: z.object({
    dates: z.array(z.string()).default([]),
    hours: z.string().default("9:00-18:00")
  }),
  features: z.object({
    powerSupply: z.string().default("standard-outlets"),
    waterAccess: z.string().default("none"),
    bathroom: z.string().default("none"),
    internetConnectivity: z.string().default("none"),
    heatingCooling: z.string().default("none"),
    flooringType: z.string().default("concrete"),
    loadingAccess: z.string().default("street-level"),
    layout: z.string().default("open-plan"),
    privacyLevel: z.string().default("semi-private"),
    acousticProperties: z.string().default("standard"),
    parking: z.string().default("none"),
    security: z.string().default("basic-locks"),
    storage: z.string().default("none"),
    wasteDisposal: z.string().default("standard-bins"),
    size: z.string().default("50")
  }),
  permissions: z.object({
    noiseLevel: z.string().default("quiet-only"),
    foodPreparation: z.string().default("none"),
    publicAccess: z.string().default("private-events-only"),
    assemblyWork: z.string().default("none")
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
      features: {
        powerSupply: "standard-outlets",
        waterAccess: "none",
        bathroom: "none",
        internetConnectivity: "none",
        heatingCooling: "none",
        flooringType: "concrete",
        loadingAccess: "street-level",
        layout: "open-plan",
        privacyLevel: "semi-private",
        acousticProperties: "standard",
        parking: "none",
        security: "basic-locks",
        storage: "none",
        wasteDisposal: "standard-bins",
        size: "50"
      },
      permissions: {
        noiseLevel: "quiet-only",
        foodPreparation: "none",
        publicAccess: "private-events-only",
        assemblyWork: "none"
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
              <Link href="/login">Sign In</Link>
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
      <Marquee />
      <div className="container mx-auto px-4 py-8" style={{paddingTop: '40px'}}>
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-center mb-2">Add Space</h1>
            <p className="text-gray-600 text-center">Share your space with the Current Dynamics community</p>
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

              {/* Space Features */}
              <div className="citybee-element bg-white p-4">
                <Label className="text-lg font-medium flex items-center mb-6">
                  <Settings className="w-5 h-5 mr-2" />
                  Space Features
                </Label>

                <div className="space-y-6">
                  {/* Physical Infrastructure */}
                  <div>
                    <h3 className="font-semibold text-lg mb-4 text-gray-800">Physical Infrastructure</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="features.powerSupply"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Power Supply</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="border-2 border-gray-300">
                                  <SelectValue placeholder="Select power supply" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="standard-outlets">Standard outlets</SelectItem>
                                <SelectItem value="high-voltage">High-voltage</SelectItem>
                                <SelectItem value="three-phase">Three-phase</SelectItem>
                                <SelectItem value="generator-backup">Generator backup</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="features.waterAccess"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Water Access</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="border-2 border-gray-300">
                                  <SelectValue placeholder="Select water access" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="none">None</SelectItem>
                                <SelectItem value="basic-tap">Basic tap</SelectItem>
                                <SelectItem value="full-kitchen">Full kitchen</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="features.bathroom"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Bathroom</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="border-2 border-gray-300">
                                  <SelectValue placeholder="Select bathroom facilities" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="none">None</SelectItem>
                                <SelectItem value="toilet">Toilet</SelectItem>
                                <SelectItem value="shower">Shower</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="features.internetConnectivity"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Internet Connectivity</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="border-2 border-gray-300">
                                  <SelectValue placeholder="Select internet connectivity" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="none">None</SelectItem>
                                <SelectItem value="basic-wifi">Basic WiFi</SelectItem>
                                <SelectItem value="high-speed-fiber">High-speed fiber</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="features.heatingCooling"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Heating/Cooling</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="border-2 border-gray-300">
                                  <SelectValue placeholder="Select heating/cooling" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="none">None</SelectItem>
                                <SelectItem value="basic">Basic</SelectItem>
                                <SelectItem value="climate-controlled">Climate controlled</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="features.flooringType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Flooring Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="border-2 border-gray-300">
                                  <SelectValue placeholder="Select flooring type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="concrete">Concrete</SelectItem>
                                <SelectItem value="wood">Wood</SelectItem>
                                <SelectItem value="carpet">Carpet</SelectItem>
                                <SelectItem value="industrial">Industrial</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="features.loadingAccess"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Loading Access</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="border-2 border-gray-300">
                                  <SelectValue placeholder="Select loading access" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="street-level">Street level</SelectItem>
                                <SelectItem value="loading-dock">Loading dock</SelectItem>
                                <SelectItem value="stairs-only">Stairs only</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="features.size"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Size (square meters)</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="Enter size in sqm"
                                className="border-2 border-gray-300"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  {/* Space Configuration */}
                  <div>
                    <h3 className="font-semibold text-lg mb-4 text-gray-800">Space Configuration</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="features.layout"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Layout</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="border-2 border-gray-300">
                                  <SelectValue placeholder="Select layout" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="open-plan">Open plan</SelectItem>
                                <SelectItem value="divided-rooms">Divided rooms</SelectItem>
                                <SelectItem value="multiple-levels">Multiple levels</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="features.privacyLevel"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Privacy Level</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="border-2 border-gray-300">
                                  <SelectValue placeholder="Select privacy level" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="street-facing-windows">Street-facing windows</SelectItem>
                                <SelectItem value="private">Private</SelectItem>
                                <SelectItem value="semi-private">Semi-private</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="features.acousticProperties"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Acoustic Properties</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="border-2 border-gray-300">
                                  <SelectValue placeholder="Select acoustic properties" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="soundproof">Soundproof</SelectItem>
                                <SelectItem value="echo-prone">Echo-prone</SelectItem>
                                <SelectItem value="standard">Standard</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  {/* Practical Considerations */}
                  <div>
                    <h3 className="font-semibold text-lg mb-4 text-gray-800">Practical Considerations</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="features.parking"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Parking Availability</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="border-2 border-gray-300">
                                  <SelectValue placeholder="Select parking availability" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="none">None</SelectItem>
                                <SelectItem value="street">Street</SelectItem>
                                <SelectItem value="dedicated-spots">Dedicated spots</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="features.security"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Security Features</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="border-2 border-gray-300">
                                  <SelectValue placeholder="Select security features" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="basic-locks">Basic locks</SelectItem>
                                <SelectItem value="alarm-system">Alarm system</SelectItem>
                                <SelectItem value="security-cameras">Security cameras</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="features.storage"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Storage Space</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="border-2 border-gray-300">
                                  <SelectValue placeholder="Select storage" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="none">None</SelectItem>
                                <SelectItem value="minimal">Minimal</SelectItem>
                                <SelectItem value="dedicated-storage-areas">Dedicated storage areas</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="features.wasteDisposal"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Waste Disposal</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="border-2 border-gray-300">
                                  <SelectValue placeholder="Select waste disposal" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="standard-bins">Standard bins</SelectItem>
                                <SelectItem value="recycling">Recycling</SelectItem>
                                <SelectItem value="commercial-waste">Commercial waste</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Space Permissions */}
              <div className="citybee-element bg-white p-4">
                <Label className="text-lg font-medium flex items-center mb-6">
                  <Settings className="w-5 h-5 mr-2" />
                  Space Permissions
                </Label>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="permissions.noiseLevel"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Noise Level Allowed</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="border-2 border-gray-300">
                              <SelectValue placeholder="Select noise level" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="quiet-only">Quiet only</SelectItem>
                            <SelectItem value="moderate">Moderate</SelectItem>
                            <SelectItem value="loud-music">Loud/music</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="permissions.foodPreparation"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Food Preparation</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="border-2 border-gray-300">
                              <SelectValue placeholder="Select food preparation" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="none">None</SelectItem>
                            <SelectItem value="basic-prep">Basic prep</SelectItem>
                            <SelectItem value="commercial-kitchen">Commercial kitchen</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="permissions.publicAccess"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Public Access</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="border-2 border-gray-300">
                              <SelectValue placeholder="Select public access" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="private-events-only">Private events only</SelectItem>
                            <SelectItem value="walk-in-customers-allowed">Walk-in customers allowed</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="permissions.assemblyWork"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Assembly/Construction Work</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="border-2 border-gray-300">
                              <SelectValue placeholder="Select assembly work" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="none">None</SelectItem>
                            <SelectItem value="light-assembly">Light assembly</SelectItem>
                            <SelectItem value="heavy-work">Heavy work</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Availability Section */}
              <div className="citybee-element bg-white p-4">
                <Label className="text-lg font-medium flex items-center mb-6">
                  <Calendar className="w-5 h-5 mr-2" />
                  Availability
                </Label>

                <div className="space-y-4">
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

            </form>
          </Form>
        </div>
      </div>
      <SpacesIconButton />
      <BeeLogoButton />
      <BottomNavigation />
    </div>
  );
}