import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import BottomNavigation from "../components/bottom-navigation";
import BeeLogoButton from "../components/bee-logo-button";
import SpacesIconButton from "../components/spaces-icon-button";
import Marquee from "../components/marquee";
import ThemeToggle from "../components/theme-toggle";
import { Link } from "wouter";
import type { Booking } from "@shared/schema";

export default function CurrentBooking() {
  const { id } = useParams<{ id: string }>();
  const [timeLeft, setTimeLeft] = useState("");
  const [isOngoing, setIsOngoing] = useState(false);

  console.log('Current booking ID from URL:', id);

  // Fetch booking details
  const { data: booking, isLoading, error } = useQuery<Booking>({
    queryKey: [`/api/bookings/${id}`],
    enabled: !!id,
  });

  // Fetch space details to get the correct space info
  const { data: space } = useQuery({
    queryKey: [`/api/spaces/${booking?.spaceId}`],
    enabled: !!booking?.spaceId,
  });

  console.log('Query state:', { isLoading, error, hasData: !!booking });
  console.log('Booking ID from params:', id);
  console.log('Expected booking ID for Beautiful Cellar:', '5');

  // Calculate countdown
  useEffect(() => {
    console.log('Full booking object:', JSON.stringify(booking, null, 2));
    
    if (!booking) {
      console.log('No booking data');
      return;
    }
    
    // Check if booking is an array (API returned wrong data)
    if (Array.isArray(booking)) {
      console.log('Booking is array, this should not happen');
      return;
    }
    
    // Use the correct field names from schema
    const dateField = booking.date;
    const startField = booking.startTime;
    const endField = booking.endTime;
    
    console.log('Field check:', {
      date: dateField,
      startTime: startField,
      endTime: endField,
      allKeys: Object.keys(booking)
    });
    
    if (!dateField || !startField || !endField) {
      console.log('Missing booking fields after check');
      return;
    }

    const updateCountdown = () => {
      const now = new Date();
      
      // Parse booking date and times properly using the correct field names
      const [year, month, day] = dateField.split('-').map(Number);
      const [startHour, startMinute] = startField.split(':').map(Number);
      const [endHour, endMinute] = endField.split(':').map(Number);
      
      const bookingStart = new Date(year, month - 1, day, startHour, startMinute);
      const bookingEnd = new Date(year, month - 1, day, endHour, endMinute);
      
      console.log('Current time:', now);
      console.log('Booking start:', bookingStart);
      console.log('Booking end:', bookingEnd);
      
      if (now < bookingStart) {
        // Before booking starts
        const diff = bookingStart.getTime() - now.getTime();
        const totalMinutes = Math.floor(diff / (1000 * 60));
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        
        if (hours > 0) {
          setTimeLeft(`${hours} hours ${minutes} minutes until your booking begins.`);
        } else {
          setTimeLeft(`${minutes} minutes until your booking begins.`);
        }
        setIsOngoing(false);
      } else if (now >= bookingStart && now < bookingEnd) {
        // Booking is ongoing
        const diff = bookingEnd.getTime() - now.getTime();
        const totalMinutes = Math.floor(diff / (1000 * 60));
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        
        if (hours > 0) {
          setTimeLeft(`${hours} hours ${minutes} minutes remaining in your booking.`);
        } else {
          setTimeLeft(`${minutes} minutes remaining in your booking.`);
        }
        setIsOngoing(true);
      } else {
        // Booking has ended
        setTimeLeft("Your booking has ended.");
        setIsOngoing(false);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000); // Update every second

    return () => clearInterval(interval);
  }, [booking]);

  if (isLoading) {
    return (
      <div className="page-container justify-center items-center">
        <div className="text-xl">Loading booking...</div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="page-container justify-center items-center">
        <div className="text-xl">Booking not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white">
      <Marquee />
      
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center bg-white dark:bg-black z-50 border-b border-black dark:border-white" style={{top: '32px'}}>
        <Link href="/bookings">
          <button className="citybee-button px-4 py-2">←</button>
        </Link>
        <h1 className="text-xl font-medium">Current Booking</h1>
        <ThemeToggle />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 pt-28 pb-32">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-medium mb-4">
            There is still time.<br />
            What are you going to do?
          </h2>
        </div>

        {/* GIF Display */}
        {booking && (
          <div className="mb-8 flex justify-center">
            <img 
              src={`/images/spaces/floorplan-gifs/floorplangif-bw-space-${booking.spaceId}.gif`}
              alt="Floorplan Animation"
              className="max-w-full max-h-96 object-contain"
              onError={(e) => {
                console.log(`GIF failed to load for space ${booking.spaceId}`);
                e.currentTarget.style.display = "none";
              }}
              onLoad={() => console.log(`GIF loaded successfully for space ${booking.spaceId}`)}
            />
          </div>
        )}

        {/* Countdown */}
        <div className="text-center mb-8">
          <div className="text-xl md:text-2xl font-medium">
            {timeLeft}
          </div>
        </div>

        {/* Unlock Button */}
        <div className="w-full max-w-md">
          <button className="w-full citybee-button h-16 text-xl font-medium bg-white dark:bg-black border-2 border-black dark:border-white hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors duration-200">
            Unlock
          </button>
        </div>
      </div>

      <SpacesIconButton />
      <BeeLogoButton />
      <BottomNavigation />
    </div>
  );
}