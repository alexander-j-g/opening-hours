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

// Mock address suggestions for Vienna - in a real app, you'd use a geocoding API
const getAddressSuggestions = (query: string) => {
  const suggestions = [
    "Mariahilfer Strasse 1, 1060 Wien, Austria",
    "Stephansplatz 1, 1010 Wien, Austria",
    "Prater 1, 1020 Wien, Austria",
    "Naschmarkt 1, 1040 Wien, Austria",
    "Museumsplatz 1, 1070 Wien, Austria",
    "Graben 1, 1010 Wien, Austria",
    "Ringstrasse 1, 1010 Wien, Austria",
    "Donaukanal 1, 1010 Wien, Austria",
    "Schönbrunn 1, 1130 Wien, Austria",
    "Belvedere 1, 1030 Wien, Austria"
  ];
  
  if (!query || query.length < 2) return [];
  
  return suggestions.filter(address => 
    address.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 5);
};

export default function AddSpace() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [addressQuery, setAddressQuery] = useState("");
  const [addressSuggestions, setAddressSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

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

  const handleAddressChange = (value: string) => {
    setAddressQuery(value);
    form.setValue("address", value);
    
    if (value.length >= 2) {
      const suggestions = getAddressSuggestions(value);
      setAddressSuggestions(suggestions);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const selectAddress = (address: string) => {
    setAddressQuery(address);
    form.setValue("address", address);
    setShowSuggestions(false);
    
    // In a real app, you'd geocode this address to get lat/lng
    // For now, we'll use default Vienna coordinates
    form.setValue("lat", "48.2082");
    form.setValue("lng", "16.3738");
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
                                    {suggestion}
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
                <div className="text-gray-600 p-4 border border-gray-200 rounded">
                  <p>Specify any rules, restrictions, or requirements for your space (noise levels, equipment usage, etc.)</p>
                  <Button type="button" variant="outline" className="mt-3">
                    Add Restrictions
                  </Button>
                </div>
              </div>

              {/* Available From */}
              <div className="citybee-element bg-white p-4">
                <FormField
                  control={form.control}
                  name="availability.hours"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg font-medium flex items-center">
                        <Calendar className="w-5 h-5 mr-2" />
                        Available from:
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Specify your availability (e.g., Monday-Friday 9:00-18:00, Weekends by appointment)"
                          className="border-2 border-black bg-transparent text-lg p-4 min-h-24 resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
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