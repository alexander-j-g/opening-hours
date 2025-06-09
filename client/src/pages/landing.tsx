import { Link } from "wouter";
import backgroundGif from "@assets/20250607170820_2-ezgif.com-optimize.gif";

export default function Landing() {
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
      <div className="relative z-10 page-container bg-[#ffffff]">
        <div className="content-scroll">
          <div className="flex-1 flex flex-col min-h-full">
            {/* Top half with logo */}
            <div className="flex-1 flex items-center justify-center">
              <img
                src="/bee-logo.png"
                alt="CityBee Logo"
                className="h-20 w-20 object-contain"
                onLoad={() => console.log("Image loaded successfully")}
              />
            </div>

            {/* Bottom half with content */}
            <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
              {/* Main text - large and cursive */}
              <h1 className="text-lg md:text-5xl font-serif mb-8 text-black dark:text-white leading-tight">
                <br />
                <br />
                There's palaces everywhere for those with eyes to see.
  
                <br />
                What are you going to do?
                <br />
                <br />
                <br />

              </h1>

              {/* Explore button */}
              <div className="flex items-center justify-center">
                <Link href="/time">
                  <button className="citybee-button px-8 py-4 text-lg hover:bg-black-100 dark:hover:bg-gray-800 transition-colors duration-200">
                    Explore Spaces
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Small descriptive text fixed at bottom */}
      <div className="absolute bottom-0 left-0 right-0 text-center px-6 pb-4 z-10">
        <div className="text-sm md:text-base text-black dark:text-white leading-relaxed max-w-md mx-auto">
          <p>Building a machinic infrastructure of the common.</p>
          <p>Rent by the hour, not the year.</p>
          <p>Transform your unused property into income.</p>
          <p>Making space work for everyone.</p>
        </div>
      </div>
    </div>
  );
}
