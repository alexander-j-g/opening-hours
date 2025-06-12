import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link } from "wouter";
import BottomNavigation from "../components/bottom-navigation";
import BeeLogoButton from "../components/bee-logo-button";
import SpacesIconButton from "../components/spaces-icon-button";
import Marquee from "../components/marquee";
import { spacesApi, bookingsApi } from "../lib/api";
import { useToast } from "@/hooks/use-toast";

const bookingSchema = z.object({
  date: z.string().min(1, "Date is required"),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
  numberOfPeople: z.number().min(1, "At least 1 person required"),
  description: z.string().min(1, "Description is required"),
  equipment: z.string().optional(),
  personalMessage: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

export default function Booking() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const spaceId = parseInt(id || "0");

  const { data: space, isLoading } = useQuery({
    queryKey: ["/api/spaces", spaceId],
    queryFn: () => spacesApi.getById(spaceId),
    enabled: !!spaceId,
  });

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
      startTime: "09:00",
      endTime: "17:00",
      numberOfPeople: 1,
      description: "",
      equipment: "",
      personalMessage: "",
    },
  });

  const createBookingMutation = useMutation({
    mutationFn: (data: BookingFormData) =>
      bookingsApi.create({
        spaceId,
        ...data,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
      toast({
        title: "Booking submitted successfully!",
        description: "You will be notified if your booking is confirmed.",
      });
      setLocation("/success");
    },
    onError: (error) => {
      toast({
        title: "Error submitting booking",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  // Calculate hours between start and end time
  const calculateHours = (startTime: string, endTime: string): number => {
    const start = new Date(`2000-01-01T${startTime}:00`);
    const end = new Date(`2000-01-01T${endTime}:00`);
    const diffMs = end.getTime() - start.getTime();
    return Math.max(0, diffMs / (1000 * 60 * 60));
  };

  // Watch form values to calculate total price
  const startTime = form.watch("startTime");
  const endTime = form.watch("endTime");
  const hours = calculateHours(startTime, endTime);
  const totalPrice = space ? hours * parseFloat(space.pricePerHour) : 0;

  const onSubmit = (data: BookingFormData) => {
    // Calculate total price and include it in the booking data
    const bookingData = {
      ...data,
      spaceId,
      totalPrice: totalPrice.toFixed(2)
    };
    createBookingMutation.mutate(bookingData);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white justify-center items-center">
        <div className="text-xl">Loading booking form...</div>
      </div>
    );
  }

  if (!space) {
    return (
      <div className="min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white justify-center items-center">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-4">Space Not Found</h2>
          <Link href="/">
            <button className="citybee-button px-4 py-2">Return Home</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white">
      <Marquee />
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center bg-white z-50 border-b border-black" style={{top: '32px'}}>
        <Link href={`/space/${spaceId}`}>
          <button className="citybee-button px-4 py-2">←</button>
        </Link>
        <h1 className="text-xl font-normal">Book {space.name}</h1>
        <div></div>
      </div>
      {/* Booking Form */}
      <div className="flex-1 overflow-y-auto pb-20 pt-20">
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-0 pb-20"
        >
          {/* Time Selection */}
          <div className="border-b border-black p-4 bg-white">
            <label className="font-medium text-lg mb-1 text-black dark:text-white underline italic">
              Time:
            </label>
            <div className="space-y-2">
              <input
                type="date"
                className="citybee-input w-full p-2"
                {...form.register("date")}
              />
              {form.formState.errors.date && (
                <p className="text-red-500 text-sm">
                  {form.formState.errors.date.message}
                </p>
              )}
              <div className="flex space-x-2">
                <div className="flex-1">
                  <input
                    type="time"
                    className="citybee-input w-full p-2"
                    placeholder="Start"
                    {...form.register("startTime")}
                  />
                  {form.formState.errors.startTime && (
                    <p className="text-red-500 text-sm">
                      {form.formState.errors.startTime.message}
                    </p>
                  )}
                </div>
                <div className="flex-1">
                  <input
                    type="time"
                    className="citybee-input w-full p-2"
                    placeholder="End"
                    {...form.register("endTime")}
                  />
                  {form.formState.errors.endTime && (
                    <p className="text-red-500 text-sm">
                      {form.formState.errors.endTime.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Price Display */}
          <div className="border-b border-black p-4 bg-white">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-medium text-lg text-black dark:text-white underline italic">Total Price</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {hours > 0 ? `${hours.toFixed(1)} hours × €${parseFloat(space.pricePerHour).toFixed(2)}/hour` : 'Select time to calculate price'}
                </p>
              </div>
              <div className="w-16 h-16 rounded-full border-2 border-black dark:border-white flex flex-col items-center justify-center">
                <span className="text-sm font-medium leading-none text-black dark:text-white">
                  €{totalPrice.toFixed(2)}
                </span>
                <span className="text-xs leading-none text-black dark:text-white">total</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="border-b border-black p-4 bg-white">
            <label className="font-medium text-lg mb-1 text-black dark:text-white underline italic">
              Describe what you want to do
            </label>
            <textarea
              className="citybee-input w-full p-2 h-24"
              {...form.register("description")}
            />
            {form.formState.errors.description && (
              <p className="text-red-500 text-sm">
                {form.formState.errors.description.message}
              </p>
            )}
          </div>

          {/* Number of People */}
          <div className="border-b border-black p-4 bg-white">
            <label className="font-medium text-lg mb-1 text-black dark:text-white underline italic">
              How many people do you expect?
            </label>
            <input
              type="number"
              className="citybee-input w-full p-2"
              min="1"
              {...form.register("numberOfPeople", { valueAsNumber: true })}
            />
            {form.formState.errors.numberOfPeople && (
              <p className="text-red-500 text-sm">
                {form.formState.errors.numberOfPeople.message}
              </p>
            )}
          </div>

          {/* Equipment */}
          <div className="border-b border-black p-4 bg-white">
            <label className="font-medium text-lg mb-1 text-black dark:text-white underline italic">
              Do you need any equipment?
            </label>
            <textarea
              className="citybee-input w-full p-2 h-20"
              {...form.register("equipment")}
            />
          </div>

          {/* Personal Message */}
          <div className="border-b border-black p-4 bg-white">
            <label className="font-medium text-lg mb-1 text-black dark:text-white underline italic">
              Write a personal message
            </label>
            <textarea
              className="citybee-input w-full p-2 h-24"
              {...form.register("personalMessage")}
            />
          </div>

          {/* Submit Button */}
          <div className="fixed bottom-16 left-0 right-0 z-40 border border-black bg-white">
            <button
              type="submit"
              className="citybee-button w-full py-4 text-xl font-bold border-0"
              disabled={createBookingMutation.isPending}
            >
              {createBookingMutation.isPending ? "SENDING..." : "SEND"}
            </button>
          </div>
        </form>
      </div>
      <SpacesIconButton />
      <BeeLogoButton />
      <BottomNavigation />
    </div>
  );
}
