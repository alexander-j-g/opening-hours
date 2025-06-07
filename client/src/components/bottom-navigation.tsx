
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function BottomNavigation() {
  const [location] = useLocation();
  const [isExpanded, setIsExpanded] = useState(false);
  const { user, isAuthenticated } = useAuth();

  const getProfileButton = () => {
    if (isAuthenticated && user) {
      // Type-safe access to user properties
      const displayName = (user as any).firstName || (user as any).email?.split('@')[0] || 'Profile';
      return (
        <Link href="/profile">
          <button className="citybee-button px-4 py-2 text-sm min-h-[40px] flex items-center justify-center">{displayName}</button>
        </Link>
      );
    } else {
      return (
        <Link href="/profile">
          <button className="citybee-button px-2 py-2 bg-[#080000] text-[#ffffff] jost-medium text-[32px] min-h-[40px] flex items-center justify-center">Sign Up</button>
        </Link>
      );
    }
  };

  return (
    <div 
      className="fixed bottom-0 left-0 right-0 citybee-element bg-white z-50 mx-4"
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      {/* Expanded menu items */}
      <div 
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isExpanded ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex justify-around py-3 border-b-2 border-black">
          {getProfileButton()}
          <Link href="/bookings">
            <button className="citybee-button px-2 py-2 jost-medium text-[32px] min-h-[40px] flex items-center justify-center">Bookings</button>
          </Link>
          <Link href="/add-space">
            <button className="citybee-button px-2 py-2 jost-medium text-[32px] font-normal min-h-[40px] flex items-center justify-center text-center">Add Space</button>
          </Link>
          <Link href="/about">
            <button className="citybee-button px-2 py-2 jost-medium text-[32px] font-normal min-h-[40px] flex items-center justify-center">About</button>
          </Link>
        </div>
      </div>
      {/* Menu trigger */}
      <div 
        className="flex justify-center py-4 cursor-pointer pt-[2px] pb-[2px]"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <span 
          className="text-black select-none text-[28px]"
          style={{ fontFamily: 'cursive' }}
        >
          Menu
        </span>
      </div>
    </div>
  );
}
