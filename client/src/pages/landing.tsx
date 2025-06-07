import { Link } from "wouter";
import backgroundGif from "@assets/20250607170820_2-ezgif.com-optimize.gif";

export default function Landing() {
  const marqueeText = "Turn Empty Spaces Into Opportunities • Rent by the hour, not the year • Transform your unused property into income • Making space work for everyone • ";

  return (
    <div className="min-h-screen relative">
      {/* Background GIF */}
      <div className="fixed inset-0 w-full h-full z-0">
        <img 
          src={backgroundGif}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Marquee Animation */}
      <div className="relative z-10 bg-black dark:bg-white text-white dark:text-black overflow-hidden whitespace-nowrap">
        <div className="animate-marquee py-2" style={{ fontSize: '18px' }}>
          {marqueeText}
        </div>
      </div>
      
      <div className="relative z-10 page-container">
        <div className="content-scroll">
          <div className="flex-1 flex flex-col min-h-full">
            {/* Top half with logo */}
            <div className="flex-1 flex items-center justify-center">
              <img 
                src="/bee-logo.png" 
                alt="CityBee Logo" 
                className="h-32 w-32 object-contain"
                onLoad={() => console.log("Image loaded successfully")}
              />
            </div>

            {/* Bottom half with content */}
            <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
              {/* Main text - large and cursive */}
              <h1 className="text-4xl md:text-5xl font-serif italic mb-8 text-black dark:text-white leading-tight">
                Breaking things open,<br />
                breaking worlds open.
              </h1>

              {/* Explore button */}
              <Link href="/time">
                <button className="citybee-button px-8 py-4 text-xl font-bold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200">
                  Explore Space
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Small descriptive text fixed at bottom */}
      <div className="absolute bottom-0 left-0 right-0 text-center px-6 pb-4 z-10">
        <div className="text-sm md:text-base text-gray-600 dark:text-gray-300 leading-relaxed max-w-md mx-auto">
          <p className="mb-2">Turn Empty Spaces Into Opportunities</p>
          <p>Rent by the hour, not the year.</p>
          <p>Transform your unused property into income.</p>
          <p>Making space work for everyone.</p>
        </div>
      </div>
    </div>
  );
}
