import { Link } from "wouter";
import type { Space } from "@shared/schema";

// Import placeholder images
import placeholder1 from "@assets/placeholder-images/00002-002-1.png";
import placeholder2 from "@assets/placeholder-images/00003-002-1.png";
import placeholder3 from "@assets/placeholder-images/00005-002-1.png";
import placeholder4 from "@assets/placeholder-images/00007-002-1.png";
import placeholder5 from "@assets/placeholder-images/00008-004-1.png";
import placeholder6 from "@assets/placeholder-images/00010-002-1.png";
import placeholder7 from "@assets/placeholder-images/00012-008-1.png";
import placeholder8 from "@assets/placeholder-images/00013-006-1.png";
import placeholder9 from "@assets/placeholder-images/00014-002-1.png";
import placeholder10 from "@assets/placeholder-images/00017-008-1.png";
import placeholder11 from "@assets/placeholder-images/00018-010-1.png";
import placeholder12 from "@assets/placeholder-images/00019-006-1.png";
import placeholder13 from "@assets/placeholder-images/00020-012-1.png";
import placeholder14 from "@assets/placeholder-images/00022-002-1.png";
import placeholder15 from "@assets/placeholder-images/00022-008-1.png";
import placeholder16 from "@assets/placeholder-images/00023-012-1.png";
import placeholder17 from "@assets/placeholder-images/00024-010-1.png";

interface SpaceCardProps {
  space: Space;
}

const placeholderImages = [
  placeholder1, placeholder2, placeholder3, placeholder4, placeholder5,
  placeholder6, placeholder7, placeholder8, placeholder9, placeholder10,
  placeholder11, placeholder12, placeholder13, placeholder14, placeholder15,
  placeholder16, placeholder17
];

export default function SpaceCard({ space }: SpaceCardProps) {
  const hasImages = space.images && space.images.length > 0;
  
  // Use space ID to consistently select the same placeholder for each space
  const placeholderIndex = space.id % placeholderImages.length;
  const placeholderImage = placeholderImages[placeholderIndex];
  
  return (
    <Link href={`/space/${space.id}`}>
      <div className="space-card p-4 cursor-pointer hover:bg-gray-50">
        <div className="h-32 mb-3 bg-gray-200 flex items-center justify-center overflow-hidden" >
          <img 
            src={hasImages && space.images ? space.images[0] : placeholderImage} 
            alt={space.name}
            className="w-full h-full object-cover"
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
