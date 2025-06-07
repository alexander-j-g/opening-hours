import { Link } from "wouter";

export default function Landing() {
  return (
    <div className="page-container">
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
              <button className="citybee-button px-8 py-4 text-xl font-bold mb-16 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200">
                Explore Space
              </button>
            </Link>
          </div>

          {/* Small descriptive text at bottom */}
          <div className="text-center px-6 pb-8">
            <div className="text-sm md:text-base text-gray-600 dark:text-gray-300 leading-relaxed max-w-md mx-auto">
              <p className="mb-2">Turn Empty Spaces Into Opportunities</p>
              <p>Rent by the hour, not the year.</p>
              <p>Transform your unused property into income.</p>
              <p>Making space work for everyone.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
