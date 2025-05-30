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
            <button className="citybee-button px-4 py-2 text-sm">Home</button>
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
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2a5 5 0 0 0-5 5v3H4a3 3 0 0 0-3 3v0a3 3 0 0 0 3 3h3v3a5 5 0 0 0 5 5v0a5 5 0 0 0 5-5v-3h3a3 3 0 0 0 3-3v0a3 3 0 0 0-3-3h-3V7a5 5 0 0 0-5-5z"/>
                <circle cx="12" cy="12" r="1" fill="currentColor"/>
              </svg>
      </div>
    </div>
  );
}