import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import backgroundGif from "@assets/20250607170820_2-ezgif.com-optimize.gif";
import NewsletterPopup from "../components/newsletter-popup";
import type { Space } from "@shared/schema";

export default function Landing() {
  const [randomSpace, setRandomSpace] = useState<Space | null>(null);
  const [showNewsletterPopup, setShowNewsletterPopup] = useState(false);

  // Fetch spaces data
  const { data: spaces } = useQuery<Space[]>({
    queryKey: ["/api/spaces"],
  });

  // Select a random space when spaces data loads
  useEffect(() => {
    if (spaces && spaces.length > 0) {
      // Only select from spaces that have GIF files (2-10, 12)
      const spacesWithGifs = spaces.filter(space => 
        [2, 3, 4, 5, 6, 7, 8, 9, 10, 12].includes(space.id)
      );
      
      if (spacesWithGifs.length > 0) {
        const randomIndex = Math.floor(Math.random() * spacesWithGifs.length);
        setRandomSpace(spacesWithGifs[randomIndex]);
      }
    }
  }, [spaces]);

  // Show newsletter popup after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNewsletterPopup(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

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
            {/* Top half */}
            <div className="flex-1 flex items-center justify-center">
              <img
                src="/bee-logo.png"
                alt="Logo"
                className="h-8 w-8 object-contain"
                onLoad={() => console.log("Image loaded successfully")}
              />
            </div>

            {/* Bottom half with content */}
            <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
              {/* Main text - large and cursive */}
              <h1 className="text-lg md:text-5xl font-serif text-black dark:text-white leading-tight mt-[-20px] mb-[-20px]">
                <br />
                <br />
                There are palaces everywhere for those with eyes to see.
  
                <br />
                What are you going to do?
                <br />
                <br />
                <br />

              </h1>

              {/* Random Space Container */}
              {randomSpace && (
                <div className="citybee-element bg-white dark:bg-black border border-black dark:border-white p-6 mb-8 max-w-md mx-auto">
                  {/* Floorplan GIF */}
                  <div className="mb-4 flex justify-center">
                    <img 
                      src={`/images/spaces/floorplan-gifs/floorplangif-bw-space-${randomSpace.id}.gif`}
                      alt={`${randomSpace.name} floorplan`}
                      className="max-w-full max-h-48 object-contain"
                      onError={(e) => {
                        console.log(`GIF failed to load for space ${randomSpace.id}`);
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>

                  {/* Title */}
                  <h2 className="text-xl font-medium text-center mb-4 text-black dark:text-white">
                    {randomSpace.name}
                  </h2>

                  {/* Book Button */}
                  <div className="text-center">
                    <Link href={`/space/${randomSpace.id}`}>
                      <button className="citybee-button px-6 py-3 text-base w-full">
                        Book This Space
                      </button>
                    </Link>
                  </div>
                </div>
              )}

              {/* Explore button */}
              <div className="flex items-center justify-center">
                <Link href="/time">
                  <button className="citybee-button px-8 py-4 text-lg hover:bg-black-100 dark:hover:bg-gray-800 transition-colors duration-200 mt-[10px] mb-[10px] pt-[10px] pb-[10px]">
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

      {/* Newsletter Popup */}
      <NewsletterPopup 
        isOpen={showNewsletterPopup} 
        onClose={() => setShowNewsletterPopup(false)} 
      />
    </div>
  );
}
