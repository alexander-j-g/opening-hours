import BottomNavigation from "../components/bottom-navigation";
import Marquee from "../components/marquee";

export default function About() {
  return (
    <div className="page-container">
      <Marquee />
      <div className="content-scroll px-4 pt-8 pb-24">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Turn Empty Spaces Into Opportunities
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-6">
              Rent by the hour, not the year.
            </p>
            <p className="text-lg leading-relaxed text-[#000000]">
              Discover unique spaces for your next project, event, or creative venture. 
              From vacant storefronts perfect for pop-up shops to empty offices ideal for 
              workshops, photo shoots, or intimate gatherings.
            </p>
          </div>

          {/* Why Choose Section */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Why Choose Short-Term Space Rental?
            </h2>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* For Space Owners */}
              <div className="p-6 rounded-lg bg-[#ffffff]">
                <h3 className="text-xl font-semibold mb-4 text-[#000000]">
                  For Space Owners:
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Transform your unused property into steady income. Empty between tenants? 
                  Renovating next month? Your downtime becomes profitable uptime.
                </p>
              </div>

              {/* For Renters */}
              <div className="p-6 rounded-lg bg-[#ffffff]">
                <h3 className="text-xl font-semibold mb-4 text-[#000000]">
                  For Renters:
                </h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Pay only for the time you actually need. No long-term commitments, 
                  no wasted months of rent. Perfect for:
                </p>
                <ul className="space-y-2 text-[#000000]">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    Pop-up events and markets
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    Creative workshops and classes
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    Photography and video shoots
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    Small conferences and meetups
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    Art exhibitions and performances
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    Product launches and testing
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-black text-white p-8 rounded-lg">
            <p className="text-lg leading-relaxed">This website is part of the masters thesis „A Palace for a Second" by Alexander Groiss. It exists, as of now, as an image of possibility more than a real service. The idea that spaces in the city should be accessible for everyone for very short times and that small platforms ingrained in local contexts can bring about a vast degree of potentiality that is orthogonal to both the modus operandi of silicon valley funded behemoths and traditional governance of urban space, however is an earnest one. This project is a first attempt to open the window of possibility in this direction and experiment how we can shape the future of our cities bottom up. If you are interested in any of this, please get in touch with me at alex@groiss.com</p>
          </div>
        </div>
      </div>
      <BottomNavigation />
      <BeeLogoButton />
    </div>
  );
}

function BeeLogoButton() {
  return (
    <a href="/" style={{
      position: 'fixed',
      bottom: '10px',
      right: '10px',
      zIndex: 1000,
    }}>
      <img src="/bee-logo.png" alt="Homepage" style={{
        width: '50px',
        height: 'auto',
        cursor: 'pointer',
      }} />
    </a>
  );
}