import { Link } from "wouter";
import spacesIconPath from "@assets/spaces-icon-02_1749739761639.png";

export default function SpacesIconButton() {
  return (
    <Link href="/combined">
      <button className="fixed bottom-0 left-4 z-[60] h-16 w-16 bg-white p-2 hover:scale-105 transition-transform duration-200 outline-none focus:outline-none border-none focus:ring-0 pt-[4px] pb-[4px] ml-[1px] mr-[1px] mt-[1px] mb-[1px] pl-[0px] pr-[0px]">
        <img 
          src={spacesIconPath} 
          alt="Spaces" 
          className="w-full h-full object-contain"
        />
      </button>
    </Link>
  );
}