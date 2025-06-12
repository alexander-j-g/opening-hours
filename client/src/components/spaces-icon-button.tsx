import { Link } from "wouter";
import spacesIconPath from "@assets/spaces-icon-02_1749739761639.png";

export default function SpacesIconButton() {
  return (
    <Link href="/">
      <div className="fixed bottom-20 left-4 z-[9999]">
        <button className="w-12 h-12 bg-white border-2 border-black rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors duration-200">
          <img 
            src={spacesIconPath} 
            alt="Spaces" 
            className="w-8 h-8 object-contain"
          />
        </button>
      </div>
    </Link>
  );
}