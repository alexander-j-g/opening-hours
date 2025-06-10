import { useState, useEffect } from "react";
import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import BottomNavigation from "../components/bottom-navigation";
import BeeLogoButton from "../components/bee-logo-button";
import Marquee from "../components/marquee";
import { spacesApi } from "../lib/api";

export default function SpaceDetail() {
  const { id } = useParams();
  const spaceId = parseInt(id || "0");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState<boolean[]>([]);

  const {
    data: space,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["/api/spaces", spaceId],
    queryFn: () => spacesApi.getById(spaceId),
    enabled: !!spaceId,
  });

  // Define possible images for slideshow including floorplans - moved before early returns
  const baseUrl = window.location.protocol + "//" + window.location.host;
  const imageOptions = space ? [
    `${baseUrl}/images/spaces/space-${space.id}.png`,
    `${baseUrl}/images/spaces/space-${space.id}.jpg`,
    `${baseUrl}/images/spaces/space-${space.id}.jpeg`,
    `${baseUrl}/images/spaces/space-${space.id}-floorplan.png`,
    `${baseUrl}/images/spaces/space-${space.id}-floorplan.svg`,
    `${baseUrl}/images/spaces/space-${space.id}-floorplan.jpg`,
  ] : [];

  // Test which images are available - always called
  useEffect(() => {
    if (!space) return;
    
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
  }, [space?.id, imageOptions.length]);

  // Get available images
  const availableImages = imageOptions.filter((_, index) => imagesLoaded[index]);
  const currentImageUrl = availableImages[currentImageIndex] || (imageOptions[0] || '');
  const backgroundColor = space ? `hsl(${(space.id * 137.5) % 360}, 70%, 85%)` : '#f5f5f5';

  if (isLoading) {
    return (
      <div className="page-container justify-center items-center">
        <div className="text-xl">Loading space details...</div>
      </div>
    );
  }

  if (error || !space) {
    return (
      <div className="page-container justify-center items-center">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-4">Space Not Found</h2>
          <Link href="/">
            <button className="citybee-button px-4 py-2">Return Home</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white">
      <Marquee />
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center bg-white z-50 border-b border-black" style={{top: '32px'}}>
        <Link href="/time">
          <button className="citybee-button px-4 py-2">←</button>
        </Link>
        <h1 className="text-xl font-medium">Space Details</h1>
        <div></div>
      </div>
      {/* Space Content */}
      <div className="flex-1 overflow-y-auto pb-20 pt-20">
        <div className="space-y-0 pb-20">
          <div className="border-b border-black p-4 bg-white">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl mb-2 font-normal">{space.name}</h2>
                <p className="text-lg">{space.address}</p>
              </div>
              {/* Price circle */}
              <div className="w-16 h-16 rounded-full flex flex-col items-center justify-center">
                <span className="text-sm font-medium leading-none text-black dark:text-white">€{parseFloat(space.pricePerHour).toFixed(2)}</span>
                <span className="text-xs leading-none text-black dark:text-white">/hour</span>
              </div>
            </div>
          </div>

          {/* Desktop: Image and Content Side by Side, Mobile: Stacked */}
          <div className="md:flex md:border-b md:border-black">
            {/* Image Container with Slideshow */}
            <div className="md:w-1/2 border-b md:border-b-0 md:border-r border-black p-4 bg-white">
              <div
                className="aspect-square w-full flex items-center justify-center overflow-hidden border border-black relative"
                style={{ backgroundColor }}
              >
                <img
                  src={currentImageUrl}
                  alt={space.name}
                  className="w-full h-full object-cover"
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
                      fallback.className = 'text-white font-bold text-lg fallback-text';
                      fallback.textContent = space.name.substring(0, 3).toUpperCase();
                      parent.appendChild(fallback);
                    }
                  }}
                />
                
                {/* Navigation Controls */}
                {availableImages.length > 1 && (
                  <>
                    {/* Previous Button */}
                    <button
                      onClick={() => setCurrentImageIndex((prev) => 
                        prev === 0 ? availableImages.length - 1 : prev - 1
                      )}
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 text-white p-2 rounded-full hover:bg-black/90 bg-[#00000000]"
                    >
                      ←
                    </button>
                    
                    {/* Next Button */}
                    <button
                      onClick={() => setCurrentImageIndex((prev) => 
                        (prev + 1) % availableImages.length
                      )}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 text-white p-2 rounded-full hover:bg-black/90 bg-[#00000000]"
                    >
                      →
                    </button>
                    
                    {/* Image Indicators */}
                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-2">
                      {availableImages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-3 h-3 rounded-full ${
                            index === currentImageIndex 
                              ? 'bg-white' 
                              : 'bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                    
                    {/* Image Type Indicator */}
                    <div className="absolute top-2 right-2 text-white px-2 py-1 rounded bg-[#00000000] text-[12px]">
                      {availableImages[currentImageIndex]?.includes('floorplan') ? 'Floorplan' : 'Photo'}
                      <span className="ml-1 text-xs">
                        {currentImageIndex + 1}/{availableImages.length}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Content Container */}
            <div className="md:w-1/2">
              <div className="border-b border-black p-4 bg-white">
                <h3 className="font-medium text-lg mb-1 text-black dark:text-white underline italic">Description</h3>
                <p className="mb-4">{space.description}</p>
              </div>

              <div className="border-b border-black p-4 bg-white">
                <h3 className="font-medium text-lg mb-1 text-black dark:text-white underline italic">Features</h3>
                <div className="grid grid-cols-2 gap-0">
                  {space.features &&
                    Object.entries(space.features).map(([key, value]) => (
                      <div key={key} className="px-3 py-2 text-sm bg-white pt-[2px] pb-[2px]">
                        <span className="font-bold">
                          {key
                            .replace(/([A-Z])/g, " $1")
                            .replace(/^./, (str) => str.toUpperCase())}
                          :
                        </span>
                        <span className="ml-2 break-words">
                          {String(value)}
                        </span>
                      </div>
                    ))}
                  {!space.features && (
                    <p className="text-sm text-gray-500">
                      No features specified
                    </p>
                  )}
                </div>
              </div>

              <div className="border-b border-black p-4 bg-white">
                <h3 className="font-medium text-lg mb-1 text-black dark:text-white underline italic">Permissions</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-0">
                  {space.permissions &&
                    Object.entries(space.permissions).map(([key, value]) => (
                      <div key={key} className="px-3 py-2 text-sm bg-white pt-[2px] pb-[2px]">
                        <span className="font-bold">
                          {key
                            .replace(/([A-Z])/g, " $1")
                            .replace(/^./, (str) => str.toUpperCase())}
                          :
                        </span>
                        <span className="ml-2 break-words">
                          {String(value)}
                        </span>
                      </div>
                    ))}
                  {!space.permissions && (
                    <p className="text-sm text-gray-500">
                      No permissions specified
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="border-b border-black p-4 bg-white">
            <h3 className="font-medium text-lg mb-1 text-black dark:text-white underline italic">Available Time</h3>
            <p>{space.availability?.hours || "Available by arrangement"}</p>
            <div className="mt-2">
              {space.availability?.dates?.map((date: string) => (
                <span
                  key={date}
                  className="border border-black px-2 py-1 text-xs mr-2 mb-2 inline-block bg-white"
                >
                  {date}
                </span>
              ))}
            </div>
          </div>

          {/* Fixed BOOK button above bottom menu */}
          <div className="fixed bottom-16 left-0 right-0 z-40 border border-black bg-white">
            <Link href={`/book/${space.id}`}>
              <button className="citybee-button w-full py-4 text-2xl font-bold bg-white border-0">
                BOOK
              </button>
            </Link>
          </div>

          <div className="border-b border-black p-4 bg-white">
            <h3 className="font-medium text-lg mb-1 text-black dark:text-white underline italic">General Regulations</h3>
            <div className="space-y-1 text-sm border border-black p-3 bg-white">
              <p>• No smoking allowed</p>
              <p>• Clean up after use</p>
              <p>• Respect noise limitations</p>
              <p>• Equipment must be returned in original condition</p>
            </div>
          </div>
        </div>
      </div>
      <BottomNavigation />
      <BeeLogoButton />
    </div>
  );
}