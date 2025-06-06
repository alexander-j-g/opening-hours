import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import BottomNavigation from "../components/bottom-navigation";
import { spacesApi } from "../lib/api";

export default function SpaceDetail() {
  const { id } = useParams();
  const spaceId = parseInt(id || "0");

  const { data: space, isLoading, error } = useQuery({
    queryKey: ["/api/spaces", spaceId],
    queryFn: () => spacesApi.getById(spaceId),
    enabled: !!spaceId,
  });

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

  // Generate image URL for this space
  const imageFormats = ['png', 'jpg', 'jpeg'];
  const spaceImageUrl = `/images/spaces/space-${space.id}.${imageFormats[0]}`;
  const backgroundColor = `hsl(${space.id * 137.5 % 360}, 70%, 85%)`;

  return (
    <div className="page-container">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 citybee-element p-4 flex justify-between items-center bg-white z-50 mx-4">
        <Link href="/time">
          <button className="citybee-button px-4 py-2">← Back</button>
        </Link>
        <h1 className="text-xl font-bold">Space Details</h1>
        <div></div>
      </div>
      {/* Space Content */}
      <div className="content-scroll px-4 pt-20">
        <div className="space-y-6 pb-20">
          <div className="citybee-element p-4">
            <h2 className="text-2xl font-bold mb-2">{space.name}</h2>
            <p className="text-lg">{space.address}</p>
          </div>

          <div className="citybee-element p-4">
            <div 
              className="h-48 flex items-center justify-center citybee-element overflow-hidden"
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
                    e.currentTarget.src = `/images/spaces/space-${space.id}.${nextFormat}`;
                  } else {
                    // All formats failed, show colored background with initials
                    console.log(`All formats failed for space ${space.id}, showing fallback`);
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      parent.innerHTML = `<span class="text-white font-bold text-lg">${space.name.substring(0, 3).toUpperCase()}</span>`;
                    }
                  }
                }}
              />
            </div>
          </div>

          {/* Fixed BOOK button above bottom menu */}
          <div className="fixed bottom-16 left-4 right-4 z-40">
            <Link href={`/book/${space.id}`}>
              <button className="citybee-button w-full py-4 text-2xl font-bold bg-white">
                BOOK
              </button>
            </Link>
          </div>

          <div className="citybee-element p-4">
            <h3 className="font-bold text-lg mb-2">Available Time</h3>
            <p>{space.availability?.hours || "Available by arrangement"}</p>
            <div className="mt-2">
              {space.availability?.dates?.map((date: string) => (
                <span key={date} className="citybee-element px-2 py-1 text-xs mr-2 mb-2 inline-block">
                  {date}
                </span>
              ))}
            </div>
          </div>

          <div className="citybee-element p-4">
            <h3 className="font-bold text-lg mb-2">Description and Regulations</h3>
            <p className="mb-4">{space.description}</p>

            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                {space.categories && Object.entries(space.categories).map(([key, value]) => (
                  <div key={key} className="citybee-element px-3 py-2 text-sm">
                    <span className="font-bold">{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:</span>
                    <br />
                    <span>{value}</span>
                  </div>
                ))}
                {!space.categories && (
                  <p className="text-sm text-gray-500 col-span-2">No categories specified</p>
                )}
              </div>
            </div>

            <div className="mt-4 space-y-1 text-sm citybee-element p-3">
              <h4 className="font-bold mb-2">General Regulations:</h4>
              <p>• No smoking allowed</p>
              <p>• Clean up after use</p>
              <p>• Respect noise limitations</p>
              <p>• Equipment must be returned in original condition</p>
            </div>
          </div>

          <div className="citybee-element p-4">
            <h4 className="font-bold mb-4">Features & Amenities</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h5 className="font-semibold mb-2">Features</h5>
                <div className="space-y-1">
                  {space.features && Object.entries(space.features).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-sm">
                      <span>{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                      <span className="font-medium">{value || 'Not specified'}</span>
                    </div>
                  ))}
                  {!space.features && (
                    <p className="text-sm text-gray-500">No features specified</p>
                  )}
                </div>
              </div>
              <div>
                <h5 className="font-semibold mb-2">Permissions</h5>
                <div className="space-y-1">
                  {space.permissions && Object.entries(space.permissions).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-sm">
                      <span>{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                      <span className="font-medium">{value || 'Not specified'}</span>
                    </div>
                  ))}
                  {!space.permissions && (
                    <p className="text-sm text-gray-500">No permissions specified</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BottomNavigation />
    </div>
  );
}