import { Link } from "wouter";
import type { Space } from "@shared/schema";

interface SpaceCardProps {
  space: Space;
}

export default function SpaceCard({ space }: SpaceCardProps) {
  const hasImages = space.images && space.images.length > 0;
  
  return (
    <Link href={`/space/${space.id}`}>
      <div className="space-card p-4 cursor-pointer hover:bg-gray-50">
        <div className="h-32 mb-3 bg-gray-200 flex items-center justify-center overflow-hidden" >
          {hasImages ? (
            <img 
              src={space.images[0]} 
              alt={space.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-gray-500 text-sm">Image placeholder</span>
          )}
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
