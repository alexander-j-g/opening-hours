import { Link } from "wouter";
import BottomNavigation from "../components/bottom-navigation";
import BeeLogoButton from "../components/bee-logo-button";
import SpacesIconButton from "../components/spaces-icon-button";
import Marquee from "../components/marquee";

export default function Success() {
  return (
    <div className="page-container justify-center items-center p-4">
      <Marquee />
      <div className="text-center citybee-element p-8 max-w-md">
        <h1 className="text-3xl font-bold mb-4">Thanks!</h1>
        <p className="text-xl mb-6">You will be notified if your booking is confirmed</p>
        <Link href="/">
          <button className="citybee-button px-6 py-3 text-lg">
            Return Home
          </button>
        </Link>
      </div>

      <SpacesIconButton />
      <BeeLogoButton />
      <BottomNavigation />
    </div>
  );
}