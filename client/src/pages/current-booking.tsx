import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import BottomNavigation from "../components/bottom-navigation";
import BeeLogoButton from "../components/bee-logo-button";
import SpacesIconButton from "../components/spaces-icon-button";
import Marquee from "../components/marquee";
import { Link } from "wouter";
import type { Booking } from "@shared/schema";

export default function CurrentBooking() {
  const { id } = useParams<{ id: string }>();
  const [timeLeft, setTimeLeft] = useState("");
  const [isOngoing, setIsOngoing] = useState(false);

  // Fetch booking details
  const { data: booking, isLoading } = useQuery<Booking>({
    queryKey: ["/api/bookings", id],
    enabled: !!id,
  });

  // Calculate countdown
  useEffect(() => {
    if (!booking) return;

    const updateCountdown = () => {
      const now = new Date();
      const bookingDate = new Date(`${booking.date} ${booking.startTime}`);
      const endDate = new Date(`${booking.date} ${booking.endTime}`);
      
      if (now < bookingDate) {
        // Before booking starts
        const diff = bookingDate.getTime() - now.getTime();
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        setTimeLeft(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`);
        setIsOngoing(false);
      } else if (now >= bookingDate && now < endDate) {
        // Booking is ongoing
        const diff = endDate.getTime() - now.getTime();
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        setTimeLeft(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`);
        setIsOngoing(true);
      } else {
        // Booking has ended
        setTimeLeft("00:00");
        setIsOngoing(false);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 60000); // Update every minute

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
        <div className="w-16"></div>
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
        <div className="mb-8 flex justify-center">
          <img 
            src="/images/spaces/floorplan-gifs/floorplangif-bw-space-2.gif" 
            alt="Floorplan Animation"
            className="max-w-full max-h-96 object-contain"
            onError={(e) => {
              console.log("GIF failed to load");
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        {/* Countdown */}
        <div className="text-center mb-8">
          <div className="text-xl md:text-2xl font-medium">
            {timeLeft} until your booking {isOngoing ? "ends" : "begins"}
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