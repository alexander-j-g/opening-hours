import { Link } from "wouter";

export default function Landing() {
  const marqueeText = "Turn Empty Spaces Into Opportunities • Rent by the hour, not the year. • Discover unique spaces for your next project, event, or creative venture. From vacant storefronts perfect for pop-up shops to empty flats ideal for workshops, photo shoots, or intimate gatherings. • Why Choose Short-Term Space Rental? • For Space Owners: Transform your unused property into steady income. Empty between tenants? Renovating next month? Your downtime becomes profitable uptime. • For Renters: Pay only for the time you actually need. No long-term commitments, no wasted months of rent. Perfect for: Pop-up events and markets • Creative workshops and classes • Photography and video shoots • Small conferences and meetups • Art exhibitions and performances • Product launches and testing • Smart. Affordable. Flexible. • Whether you need a space for 3 hours or 3 days, find exactly what you're looking for. Every unused hour in traditional rental is money saved in your pocket. • Making space work for everyone. • ";

  return (
    <div className="min-h-screen">
      {/* Marquee Animation */}
      <div className="bg-black text-white overflow-hidden whitespace-nowrap">
        <div className="animate-marquee py-2" style={{ fontSize: '18px' }}>
          {marqueeText}
        </div>
      </div>
      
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
    </div>
  );
}
