import { Link } from "wouter";
import type { Space } from "@shared/schema";

interface SpaceCardProps {
  space: Space;
}

// Use only the verified working placeholder images and repeat them
const workingImages = [
  "/attached_assets/placeholder-images/00019-006-1.png",
  "/attached_assets/placeholder-images/00020-012-1.png"
];

// Create a larger array by repeating the working images
const placeholderImages = [
  ...workingImages,
  ...workingImages,
  ...workingImages,
  ...workingImages,
  ...workingImages,
  ...workingImages,
  ...workingImages,
  ...workingImages
];

export default function SpaceCard({ space }: SpaceCardProps) {
  const hasImages = space.images && space.images.length > 0;
  
  // Use space ID to consistently select the same placeholder for each space
  const placeholderIndex = space.id % placeholderImages.length;
  const placeholderImage = placeholderImages[placeholderIndex];
  
  return (
    <Link href={`/space/${space.id}`}>
      <div className="space-card p-4 cursor-pointer hover:bg-gray-50">
        <div className="h-32 mb-3 bg-gray-200 flex items-center justify-center overflow-hidden relative">
          <img 
            src={hasImages && space.images ? space.images[0] : placeholderImage} 
            alt={space.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              console.error('Image failed to load:', placeholderImage);
              // Create a colored div when image fails
              e.currentTarget.style.display = 'none';
              const parent = e.currentTarget.parentElement;
              if (parent && !parent.querySelector('.fallback-bg')) {
                const fallbackDiv = document.createElement('div');
                fallbackDiv.className = 'fallback-bg w-full h-full absolute inset-0 flex items-center justify-center text-white font-bold';
                fallbackDiv.style.background = `hsl(${space.id * 137.5 % 360}, 70%, 60%)`;
                fallbackDiv.textContent = space.name.substring(0, 2).toUpperCase();
                parent.appendChild(fallbackDiv);
              }
            }}
            onLoad={() => {
              console.log('Image loaded successfully:', hasImages ? space.images![0] : placeholderImage);
            }}
          />
        </div>
        <h3 className="font-bold text-lg mb-2">{space.name}</h3>
        <p className="text-sm mb-2">{space.address}</p>
        <p className="text-sm mb-3">{space.description}</p>
        <div className="flex flex-wrap gap-1">
          {Object.entries(space.categories).slice(0, 3).map(([key, value]) => (
            <span key={key} className="px-2 py-1 text-xs bg-gray-100">
              {value}
            </span>
          ))}
          {Object.keys(space.categories).length > 3 && (
            <span className="px-2 py-1 text-xs bg-gray-100">
              +{Object.keys(space.categories).length - 3} more
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
