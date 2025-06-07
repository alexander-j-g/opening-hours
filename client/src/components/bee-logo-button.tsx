
import { Link } from "wouter";

export default function BeeLogoButton() {
  return (
    <Link href="/">
      <button className="fixed bottom-0 right-4 z-[60] h-16 w-16 bg-white p-2 hover:scale-105 transition-transform duration-200 outline-none focus:outline-none border-none focus:ring-0 pt-[4px] pb-[4px] ml-[1px] mr-[1px] mt-[1px] mb-[1px] pl-[0px] pr-[0px]">
        <img
          src="/bee-logo.png"
          alt="Home"
          className="w-full h-full object-contain"
          onError={(e) => {
            console.log("Bee logo failed to load");
            e.currentTarget.style.display = "none";
            const fallback = document.createElement("div");
            fallback.innerHTML = "🐝";
            fallback.className = "text-2xl flex items-center justify-center w-full h-full";
            e.currentTarget.parentNode?.appendChild(fallback);
          }}
        />
      </button>
    </Link>
  );
}
