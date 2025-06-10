import { useState, useEffect } from "react";
import { Link } from "wouter";
import type { Space } from "@shared/schema";

interface SpaceCardProps {
  space: Space;
}

export default function SpaceCard({ space }: SpaceCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState<boolean[]>([]);

  // Generate a unique color for each space as fallback
  const backgroundColor = `hsl(${(space.id * 137.5) % 360}, 70%, 85%)`;

  const baseUrl = window.location.protocol + "//" + window.location.host;
  
  // Define possible images for slideshow
  const imageOptions = [
    `${baseUrl}/images/spaces/space-${space.id}.png`,
    `${baseUrl}/images/spaces/space-${space.id}.jpg`,
    `${baseUrl}/images/spaces/space-${space.id}.jpeg`,
    `${baseUrl}/images/spaces/space-${space.id}-floorplan.png`,
    `${baseUrl}/images/spaces/space-${space.id}-floorplan.svg`,
    `${baseUrl}/images/spaces/space-${space.id}-floorplan.jpg`,
  ];

  // Test which images are available
  useEffect(() => {
    const testImages = async () => {
      const results = await Promise.all(
        imageOptions.map(async (url) => {
          return new Promise<boolean>((resolve) => {
            const img = new Image();
            img.onload = () => resolve(true);
            img.onerror = () => resolve(false);
            img.src = url;
          });
        })
      );
      setImagesLoaded(results);
    };
    
    testImages();
  }, [space.id]);

  // Get available images
  const availableImages = imageOptions.filter((_, index) => imagesLoaded[index]);
  const currentImageUrl = availableImages[currentImageIndex] || imageOptions[0];

  // Auto-advance slideshow every 3 seconds if multiple images
  useEffect(() => {
    if (availableImages.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % availableImages.length);
      }, 3000);
      
      return () => clearInterval(interval);
    }
  }, [availableImages.length]);

  return (
    <Link href={`/space/${space.id}`}>
      <div className="border-b border-black dark:border-white p-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 bg-white dark:bg-black">
        <div className="flex gap-4 h-32 md:h-40">
          {/* Full height image on the left with slideshow */}
          <div
            className="w-32 md:w-40 h-full flex-shrink-0 flex items-center justify-center overflow-hidden border border-black relative"
            style={{ backgroundColor }}
          >
            <img
              src={currentImageUrl}
              alt={space.name}
              className="w-full h-full object-cover transition-opacity duration-300"
              onLoad={() => {
                console.log(
                  `Image loaded for space ${space.id}: ${currentImageUrl}`,
                );
              }}
              onError={(e) => {
                console.log(
                  `Image failed for space ${space.id}: ${e.currentTarget.src}`,
                );
                // Show colored background with initials as fallback
                e.currentTarget.style.display = "none";
                const parent = e.currentTarget.parentElement;
                if (parent && !parent.querySelector('.fallback-text')) {
                  const fallback = document.createElement('span');
                  fallback.className = 'text-white font-bold text-sm fallback-text';
                  fallback.textContent = space.name.substring(0, 3).toUpperCase();
                  parent.appendChild(fallback);
                }
              }}
            />
            
            {/* Slideshow indicators */}
            {availableImages.length > 1 && (
              <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex gap-1">
                {availableImages.map((_, index) => (
                  <div
                    key={index}
                    className={`w-1.5 h-1.5 rounded-full ${
                      index === currentImageIndex 
                        ? 'bg-white' 
                        : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            )}
            
            {/* Image type indicator */}
            {availableImages[currentImageIndex]?.includes('floorplan') && (
              <div className="absolute top-1 right-1 bg-black/70 text-white text-xs px-1 py-0.5 rounded">
                Plan
              </div>
            )}
          </div>

          {/* Text content on the right */}
          <div className="flex-1 min-w-0 flex flex-col justify-start py-1 relative">
            {/* Price circle - positioned absolutely in top right */}
            <div className="absolute top-0 right-0 w-12 h-12 rounded-full bg-transparent flex flex-col items-center justify-center text-black dark:text-white z-5">
              <span className="font-medium text-[12px]">€{parseFloat(space.pricePerHour).toFixed(2)}</span>
              <span className="text-[8px] leading-none">/hour</span>
            </div>

            {/* Name and size in header */}
            <div className="flex items-start justify-between mb-1 pr-14">
              <div className="flex-1">
                <h3 className="text-lg text-black dark:text-white font-normal">
                  {space.name}
                </h3>
              </div>
              <div className="flex flex-col items-end gap-1 flex-shrink-0">
                {space.features?.size && (
                  <span className="text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap bg-[#000000] text-[#ffffff]">
                    {space.features.size} m²
                  </span>
                )}
              </div>
            </div>

            {/* Address */}
            <p className="dark:text-gray-300 text-sm text-[#000000] font-normal mb-1 pr-14">
              {space.address}
            </p>

            {/* Description */}
            <div className="text-gray-800 dark:text-gray-200 text-sm mb-2 flex-1 pr-14" style={{ 
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              lineHeight: '1.3',
              maxHeight: '2.6em'
            }}>
              {space.description}
            </div>

            {/* Details at bottom - single line */}
            <div className="flex items-center gap-2 mt-auto text-xs text-gray-600 dark:text-gray-400 truncate">
              {space.features &&
                Object.entries(space.features)
                  .filter(([key]) => key !== "size")
                  .slice(0, 3)
                  .map(([key, value]) => (
                    <span key={key} className="whitespace-nowrap">
                      {key
                        .replace(/([A-Z])/g, " $1")
                        .trim()
                        .toLowerCase()}
                      : {String(value)}
                    </span>
                  ))}
              {space.permissions &&
                Object.entries(space.permissions)
                  .slice(0, 1)
                  .map(([key, value]) => (
                    <span key={key} className="whitespace-nowrap">
                      {key
                        .replace(/([A-Z])/g, " $1")
                        .trim()
                        .toLowerCase()}
                      : {String(value)}
                    </span>
                  ))}
              {space.features &&
                space.permissions &&
                Object.keys(space.features).filter((key) => key !== "size")
                  .length +
                  Object.keys(space.permissions).length >
                  4 && (
                  <span className="whitespace-nowrap">
                    +
                    {Object.keys(space.features).filter((key) => key !== "size")
                      .length +
                      Object.keys(space.permissions).length -
                      4}{" "}
                    more
                  </span>
                )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}