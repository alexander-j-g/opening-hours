import { Link } from "wouter";
import type { Space } from "@shared/schema";

interface SpaceCardProps {
  space: Space;
}

// Array of placeholder image paths
const placeholderImages = [
  "/attached_assets/placeholder-images/00002-002-1.png",
  "/attached_assets/placeholder-images/00003-002-1.png",
  "/attached_assets/placeholder-images/00005-002-1.png",
  "/attached_assets/placeholder-images/00007-002-1.png",
  "/attached_assets/placeholder-images/00008-004-1.png",
  "/attached_assets/placeholder-images/00010-002-1.png",
  "/attached_assets/placeholder-images/00012-008-1.png",
  "/attached_assets/placeholder-images/00013-006-1.png",
  "/attached_assets/placeholder-images/00014-002-1.png",
  "/attached_assets/placeholder-images/00017-008-1.png",
  "/attached_assets/placeholder-images/00018-010-1.png",
  "/attached_assets/placeholder-images/00019-006-1.png",
  "/attached_assets/placeholder-images/00020-012-1.png",
  "/attached_assets/placeholder-images/00022-002-1.png",
  "/attached_assets/placeholder-images/00022-008-1.png",
  "/attached_assets/placeholder-images/00023-012-1.png",
  "/attached_assets/placeholder-images/00024-010-1.png"
];

export default function SpaceCard({ space }: SpaceCardProps) {
  const hasImages = space.images && space.images.length > 0;
  
  // Use space ID to consistently select the same placeholder for each space
  const placeholderIndex = space.id % placeholderImages.length;
  const placeholderImage = placeholderImages[placeholderIndex];
  
  return (
    <Link href={`/space/${space.id}`}>
      <div className="space-card p-4 cursor-pointer hover:bg-gray-50">
        <div className="h-32 mb-3 bg-gray-200 flex items-center justify-center overflow-hidden relative" >
          <img 
            src={hasImages && space.images ? space.images[0] : placeholderImage} 
            alt={space.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              console.error('Image failed to load:', placeholderImage);
              // Show a simple colored background instead
              e.currentTarget.style.display = 'none';
              const parent = e.currentTarget.parentElement;
              if (parent) {
                parent.style.background = `hsl(${space.id * 137.5 % 360}, 70%, 85%)`;
              }
            }}
            onLoad={() => {
              console.log('Image loaded successfully:', hasImages ? space.images![0] : placeholderImage);
            }}
          />
        </div>
        <h3 className="font-bold text-lg mb-2">{space.name}</h3>
        <p className="text-sm text-gray-600 mb-2">{space.address}</p>
        <p className="text-sm text-gray-800 mb-3 line-clamp-2">{space.description}</p>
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
