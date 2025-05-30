import { Link } from "wouter";

export default function Landing() {
  return (
    <div className="page-container justify-center items-center p-4">
      <div className="text-center mb-12">
        <div className="mb-8">
          <img
            src="/bee-logo.png"
            alt="Bee Logo"
            className="mx-auto w-32 h-32 object-contain"
            onError={(e) => {
              console.log("Image failed to load:", e);
              e.currentTarget.style.display = "none";
              const fallback = document.createElement("div");
              fallback.innerHTML = "🐝";
              fallback.className = "text-6xl mx-auto";
              e.currentTarget.parentNode?.appendChild(fallback);
            }}
            onLoad={() => console.log("Image loaded successfully")}
          />
        </div>
        <h2 className="text-2xl mb-12">
          Welcome! Are you looking for a specific
        </h2>

        <div className="flex justify-center space-x-8">
          <Link href="/time">
            <button className="citybee-button w-40 h-20 text-xl font-bold">
              Time
            </button>
          </Link>
          <Link href="/map">
            <button className="citybee-button w-40 h-20 text-xl font-bold">
              Location
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
