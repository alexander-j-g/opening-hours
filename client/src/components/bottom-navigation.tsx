
import { Link, useLocation } from "wouter";
import { useState } from "react";

export default function BottomNavigation() {
  const [location] = useLocation();
  const [isExpanded, setIsExpanded] = useState(false);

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
          <Link href="/profile">
            <button className="citybee-button px-4 py-2 text-sm">Profile</button>
          </Link>
          <Link href="/">
            <button className="citybee-button px-4 py-2 text-sm">Bookings</button>
          </Link>
          <Link href="/add-space">
            <button className="citybee-button px-4 py-2 text-sm">Add Space</button>
          </Link>
        </div>
      </div>
      
      {/* Menu trigger */}
      <div 
        className="flex justify-center py-4 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <span 
          className="text-2xl text-black select-none"
          style={{ fontFamily: 'cursive' }}
        >
          Menu
        </span>
      </div>
    </div>
  );
}
