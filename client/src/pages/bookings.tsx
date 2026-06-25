import { useQuery } from "@tanstack/react-query";
import BottomNavigation from "../components/bottom-navigation";
import BeeLogoButton from "../components/bee-logo-button";
import SpacesIconButton from "../components/spaces-icon-button";
import Marquee from "../components/marquee";
import BookingTimeline from "../components/booking-timeline";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "wouter";

interface BookingWithSpace {
  id: number;
  spaceId: number;
  date: string;
  startTime: string;
  endTime: string;
  numberOfPeople: number;
  description: string;
  personalMessage?: string;
  equipment?: string;
  status: string;
  totalPrice?: string;
  createdAt: string;
  updatedAt: string;
  space: {
    id: number;
    name: string;
    address: string;
    pricePerHour: string;
  };
}

export default function Bookings() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();

  const { data: bookings = [], isLoading } = useQuery<BookingWithSpace[]>({
    queryKey: ["/api/bookings/user"],
    enabled: isAuthenticated,
  });

  if (authLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white justify-center items-center">
        <div className="text-xl">Loading your bookings...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white justify-center items-center">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-4">Sign In Required</h2>
          <p className="text-lg mb-6">You need to sign in to view your bookings</p>
          <div className="space-y-4">
            <Link href="/login" className="citybee-button px-6 py-2 block">Sign In</Link>
            <Link href="/">
              <button className="citybee-button px-6 py-2">Browse Spaces</button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white justify-center items-center">
        <div className="text-xl">Loading your bookings...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white">
      <Marquee />
      
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center bg-white dark:bg-black z-50 border-b border-black dark:border-white" style={{top: '32px'}}>
        <Link href="/">
          <button className="citybee-button px-4 py-2">←</button>
        </Link>
        <h1 className="text-xl font-medium">My Bookings</h1>
        <Link href="/">
          <button className="citybee-button px-4 py-2">+ Book</button>
        </Link>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-20 pt-28">
        <div className="p-4">
          <BookingTimeline bookings={bookings} />
        </div>
      </div>

      <SpacesIconButton />
      <BeeLogoButton />
      <BottomNavigation />
    </div>
  );
}