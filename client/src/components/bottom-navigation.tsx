import { Link, useLocation } from "wouter";

export default function BottomNavigation() {
  const [location] = useLocation();

  return (
    <div className="fixed bottom-0 left-0 right-0 citybee-element bg-white z-50">
      <div className="flex justify-around py-3">
        <Link href="/profile">
          <button className="citybee-button px-4 py-2 text-sm">Profile</button>
        </Link>
        <Link href="/">
          <button className="citybee-button px-4 py-2 text-sm">Home</button>
        </Link>
        <Link href="/add-space">
          <button className="citybee-button px-4 py-2 text-sm">Add Space</button>
        </Link>
      </div>
    </div>
  );
}
