import { Link } from "wouter";
import ThemeToggle from "../components/theme-toggle";

export default function Landing() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Top Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-black border-b border-black dark:border-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <img
              src="/bee-logo.png"
              alt="Current Dynamics"
              className="h-8 w-8 object-contain"
            />
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-12">
            <Link href="/about">
              <a className="text-black dark:text-white hover:underline">About</a>
            </Link>
            <Link href="/time">
              <a className="text-black dark:text-white hover:underline">Find a Space</a>
            </Link>
            <Link href="/add-space">
              <a className="text-black dark:text-white hover:underline">Offer a Space</a>
            </Link>
            <span className="text-black dark:text-white">English</span>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Hero Title */}
          <h1 className="text-5xl md:text-6xl font-normal text-black dark:text-white mb-16 leading-tight">
            Every empty Space is an Opportunity
          </h1>

          {/* Main Text Content */}
          <div className="space-y-8 text-lg md:text-xl text-black dark:text-white leading-relaxed mb-16">
            <p>
              Current dynamics is a platform that makes it possible to purchase a little
              time in spaces that are currently vacant.
            </p>

            <p>
              By keeping the minimum timeframe of a rental as small as an hour, the
              consumer can try out a space at extremely small cost.
            </p>

            <p>
              By taking care of all legal and logistical work, the landlord can enjoy
              additional income without any additional efforts.
            </p>

            <p>
              By making it possible to use spaces that were previously inaccessible, cities
              reduce vacancies, become more vibrant and offer more to their citizens.
            </p>

            <p>
              Having a beautiful dedicated space for a few hours, at ones free disposal, to
              serve a drink, exhibit work or play a game should be a quick and gratifying
              process in a contemporary city, and current dynamics will make it as easy
              as we deserve.
            </p>

            <p>
              We are currently looking for partners that{" "}
              <a href="#" className="underline">
                own buildings they want to make accessible
              </a>{" "}
              and{" "}
              <a href="#" className="underline">
                municipalities that want to counter urban vacancies
              </a>{" "}
              to develop pilot projects.
            </p>
          </div>

          {/* Call to Action Links */}
          <div className="space-y-6 text-lg md:text-xl">
            <div className="flex items-baseline">
              <span className="font-normal text-black dark:text-white mr-2">For Cities:</span>
              <a href="#" className="italic text-black dark:text-white hover:underline">
                Get in Touch
              </a>
            </div>

            <div className="flex items-baseline">
              <span className="font-normal text-black dark:text-white mr-2">For Landlords:</span>
              <Link href="/add-space">
                <a className="italic text-black dark:text-white hover:underline">
                  Calculate your Earnings
                </a>
              </Link>
            </div>

            <div className="flex items-baseline">
              <span className="font-normal text-black dark:text-white mr-2">For Everyone:</span>
              <Link href="/time">
                <a className="italic text-black dark:text-white hover:underline">
                  Find a Space
                </a>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}