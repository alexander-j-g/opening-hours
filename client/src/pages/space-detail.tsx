import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import BottomNavigation from "../components/bottom-navigation";
import { spacesApi } from "../lib/api";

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

const placeholderImages = [
  placeholder1, placeholder2, placeholder3, placeholder4, placeholder5,
  placeholder6, placeholder7, placeholder8, placeholder9, placeholder10,
  placeholder11, placeholder12, placeholder13, placeholder14, placeholder15,
  placeholder16, placeholder17
];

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

  // Use space ID to consistently select the same placeholder for each space
  const placeholderIndex = space.id % placeholderImages.length;
  const placeholderImage = placeholderImages[placeholderIndex];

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
            <div className="h-48 bg-gray-200 flex items-center justify-center citybee-element overflow-hidden">
              <img 
                src={space.images && space.images.length > 0 ? space.images[0] : placeholderImage} 
                alt={space.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          {/* Fixed BOOK button above bottom menu */}
          <div className="fixed bottom-20 left-4 right-4 z-40">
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
              <h4 className="font-bold">Categories:</h4>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(space.categories).map(([key, value]) => (
                  <div key={key} className="citybee-element px-3 py-2 text-sm">
                    <span className="font-bold">{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:</span>
                    <br />
                    <span>{value}</span>
                  </div>
                ))}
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
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
}
