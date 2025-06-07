
import { Link } from "wouter";

export default function BeeLogoButton() {
  return (
    <Link href="/">
      <button className="fixed bottom-4 right-4 z-[60] w-12 h-12 citybee-button p-1 hover:scale-110 transition-transform duration-200">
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
