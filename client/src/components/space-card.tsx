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
      <div className="space-card p-4 cursor-pointer hover:bg-gray-50">
        <div 
          className="h-32 flex items-center justify-center overflow-hidden image-frame-corners"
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
        <h3 className="font-bold text-lg mb-2">{space.name}</h3>
        <p className="text-gray-600 text-sm mb-2">{space.address}</p>
        <div className="flex items-center justify-between mb-2">
          <p className="text-gray-800 text-sm">{space.description}</p>
          {space.categories?.size && (
            <span className="text-xs font-medium px-2 py-1 rounded-full ml-2 whitespace-nowrap bg-[#000000] text-[#ffffff]">
              {space.categories.size} m²
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-1">
          {Object.entries(space.categories).slice(0, 3).map(([key, value]) => (
            <span key={key} className="px-2 py-1 text-xs bg-gray-100 rounded">
              {key.replace(/([A-Z])/g, ' $1').trim()}
            </span>
          ))}
          {Object.keys(space.categories).length > 3 && (
            <span className="px-2 py-1 text-xs bg-gray-100 rounded">
              +{Object.keys(space.categories).length - 3} more
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
```

```
</replit_final_file>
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
      <div className="space-card p-4 cursor-pointer hover:bg-gray-50">
        <div 
          className="h-32 flex items-center justify-center overflow-hidden image-frame-corners"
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
        <h3 className="font-bold text-lg mb-2">{space.name}</h3>
        <p className="text-gray-600 text-sm mb-2">{space.address}</p>
        <div className="flex items-center justify-between mb-2">
          <p className="text-gray-800 text-sm">{space.description}</p>
          {space.categories?.size && (
            <span className="text-xs font-medium px-2 py-1 rounded-full ml-2 whitespace-nowrap bg-[#000000] text-[#ffffff]">
              {space.categories.size} m²
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-1">
          {Object.entries(space.categories).slice(0, 3).map(([key, value]) => (
            <span key={key} className="px-2 py-1 text-xs bg-gray-100 rounded">
              {key.replace(/([A-Z])/g, ' $1').trim()}
            </span>
          ))}
          {Object.keys(space.categories).length > 3 && (
            <span className="px-2 py-1 text-xs bg-gray-100 rounded">
              +{Object.keys(space.categories).length - 3} more
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

</replit_final_file>