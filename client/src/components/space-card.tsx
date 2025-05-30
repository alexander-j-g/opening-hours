import { Link } from "wouter";
import type { Space } from "@shared/schema";

interface SpaceCardProps {
  space: Space;
}

export default function SpaceCard({ space }: SpaceCardProps) {
  return (
    <Link href={`/space/${space.id}`}>
      <div className="space-card px-0 py-4 cursor-pointer hover:bg-gray-50">
        <div className="citybee-element h-32 mb-3 bg-gray-200 flex items-center justify-center mx-4">
          <span className="text-gray-500 text-sm">Image placeholder</span>
        </div>
        <div className="px-4">
          <h3 className="font-bold text-lg mb-2">{space.name}</h3>
          <p className="text-sm mb-2">{space.address}</p>
          <p className="text-sm mb-3">{space.description}</p>
          <div className="flex flex-wrap gap-1">
          {Object.entries(space.categories).slice(0, 3).map(([key, value]) => (
            <span key={key} className="citybee-element px-2 py-1 text-xs">
              {value}
            </span>
          ))}
          {Object.keys(space.categories).length > 3 && (
            <span className="citybee-element px-2 py-1 text-xs">
              +{Object.keys(space.categories).length - 3} more
            </span>
          )}
          </div>
        </div>
      </div>
    </Link>
  );
}
