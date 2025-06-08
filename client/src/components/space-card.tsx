
import { Link } from "wouter";
import type { Space } from "@shared/schema";

interface SpaceCardProps {
  space: Space;
}

export default function SpaceCard({ space }: SpaceCardProps) {
  // Generate a unique color for each space as fallback
  const backgroundColor = `hsl(${space.id * 137.5 % 360}, 70%, 85%)`;

  // Try multiple image formats - will fallback through these options
  const imageFormats = ['png', 'jpg', 'jpeg'];
  const baseUrl = window.location.protocol + '//' + window.location.host;
  // Always try local files first - ignore database image URLs
  const spaceImageUrl = `${baseUrl}/images/spaces/space-${space.id}.${imageFormats[0]}`;

  return (
    <Link href={`/space/${space.id}`}>
      <div className="border-b border-black dark:border-white p-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 bg-white dark:bg-black">
        <div className="flex gap-4 h-32 md:h-40">
          {/* Full height image on the left */}
          <div 
            className="w-32 md:w-40 h-full flex-shrink-0 flex items-center justify-center overflow-hidden border border-black" 
            style={{ backgroundColor }}
          >
            <img 
              src={spaceImageUrl} 
              alt={space.name}
              className="w-full h-full object-cover"
              onLoad={() => {
                console.log(`Image loaded for space ${space.id}: ${spaceImageUrl}`);
              }}
              onError={(e) => {
                console.log(`Image failed for space ${space.id}: ${e.currentTarget.src}`);
                // Try next image format
                const currentSrc = e.currentTarget.src;
                const currentFormat = currentSrc.split('.').pop();
                const currentFormatIndex = imageFormats.indexOf(currentFormat || '');

                if (currentFormatIndex < imageFormats.length - 1) {
                  // Try next format
                  const nextFormat = imageFormats[currentFormatIndex + 1];
                  console.log(`Trying next format for space ${space.id}: ${nextFormat}`);
                  e.currentTarget.src = `${baseUrl}/images/spaces/space-${space.id}.${nextFormat}`;
                } else {
                  // All formats failed, show colored background with initials
                  console.log(`All formats failed for space ${space.id}, showing fallback`);
                  e.currentTarget.style.display = 'none';
                  const parent = e.currentTarget.parentElement;
                  if (parent) {
                    parent.innerHTML = `<span class="text-white font-bold text-sm">${space.name.substring(0, 3).toUpperCase()}</span>`;
                  }
                }
              }}
            />
          </div>

          {/* Text content on the right */}
          <div className="flex-1 min-w-0 flex flex-col justify-start py-1">
            {/* Name and size in header */}
            <div className="flex items-start justify-between mb-1">
              <h3 className="text-lg text-black dark:text-white font-normal">{space.name}</h3>
              {space.features?.size && (
                <span className="text-xs font-medium px-2 py-1 rounded-full ml-2 whitespace-nowrap bg-[#000000] text-[#ffffff]">
                  {space.features.size} m²
                </span>
              )}
            </div>

            {/* Address */}
            <p className="dark:text-gray-300 text-sm text-[#000000] font-normal mb-1">{space.address}</p>

            {/* Description */}
            <p className="text-gray-800 dark:text-gray-200 text-sm line-clamp-2 mb-2 flex-1">{space.description}</p>

            {/* Tags at bottom */}
            <div className="flex flex-wrap gap-1 mt-auto">
              {space.features && Object.entries(space.features)
                .filter(([key]) => key !== 'size')
                .slice(0, 2)
                .map(([key, value]) => (
                <span key={key} className="px-2 py-1 text-xs text-black dark:text-white border border-black dark:border-white rounded">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
              ))}
              {space.permissions && Object.entries(space.permissions).slice(0, 1).map(([key, value]) => (
                <span key={key} className="px-2 py-1 text-xs text-black dark:text-white border border-black dark:border-white rounded">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
              ))}
              {space.features && space.permissions && 
                (Object.keys(space.features).filter(key => key !== 'size').length + Object.keys(space.permissions).length > 3) && (
                <span className="px-2 py-1 text-xs text-black dark:text-white border border-black dark:border-white rounded">
                  +{Object.keys(space.features).filter(key => key !== 'size').length + Object.keys(space.permissions).length - 3} more
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
