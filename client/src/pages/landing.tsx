import { Link } from "wouter";
import { useState, useEffect } from "react";
import backgroundGif from "@assets/10001_6-ezgif.com-optimize_1756984241859.gif";
import NewsletterPopup from "../components/newsletter-popup";
import { Building2, TrendingUp, Users, BarChart3, Shield, Clock, MapPin, DollarSign } from "lucide-react";

export default function Landing() {
  const [showNewsletterPopup, setShowNewsletterPopup] = useState(false);

  // Show newsletter popup after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNewsletterPopup(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background GIF */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src={backgroundGif}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          {/* Logo */}
          <div className="mb-8">
            <img
              src="/bee-logo.png"
              alt="Current Dynamics"
              className="h-12 w-12 object-contain mx-auto"
            />
          </div>

          {/* Hero Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white leading-tight mb-8">
            Every empty space is an opportunity
          </h1>

          {/* Hero Subtitle */}
          <div className="text-xl md:text-2xl text-white mb-12 space-y-3 max-w-3xl mx-auto">
            <p>Rent by the day not by the year</p>
            <p>Transform your unused property into income</p>
            <p>Make space work for everyone</p>
          </div>

          {/* Primary CTA */}
          <Link href="/time">
            <button className="bg-white text-black hover:bg-gray-100 px-10 py-4 text-xl font-medium border-2 border-black transition-all duration-200">
              Get Started
            </button>
          </Link>
        </div>
      </section>

      {/* Audience Split Section */}
      <section className="py-20 px-6 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif text-center text-black dark:text-white mb-16">
            Built for Three Audiences
          </h2>
          
          <div className="grid lg:grid-cols-3 gap-12">
            {/* For Cities */}
            <div className="group">
              <div className="bg-white dark:bg-black border-2 border-black dark:border-white p-8 h-full flex flex-col hover:shadow-xl transition-all duration-300">
                <div className="text-center mb-8">
                  <Building2 className="w-20 h-20 mx-auto text-black dark:text-white mb-6" />
                  <h3 className="text-3xl font-serif text-black dark:text-white mb-6">For Cities</h3>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                    Optimize urban density and generate revenue through data-driven space management
                  </p>
                </div>
                
                <div className="flex-1">
                  <ul className="space-y-4 text-black dark:text-white mb-8">
                    <li className="flex items-start">
                      <span className="text-2xl mr-3">•</span>
                      <span>Urban density optimization</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-2xl mr-3">•</span>
                      <span>Tax revenue generation</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-2xl mr-3">•</span>
                      <span>Housing crisis solutions</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-2xl mr-3">•</span>
                      <span>Regulatory compliance</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-2xl mr-3">•</span>
                      <span>Economic impact metrics</span>
                    </li>
                  </ul>
                </div>

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 text-lg font-medium border-2 border-blue-600 transition-all duration-200">
                  Request Policy Brief
                </button>
              </div>
            </div>

            {/* For Landlords */}
            <div className="group">
              <div className="bg-white dark:bg-black border-2 border-black dark:border-white p-8 h-full flex flex-col hover:shadow-xl transition-all duration-300">
                <div className="text-center mb-8">
                  <TrendingUp className="w-20 h-20 mx-auto text-black dark:text-white mb-6" />
                  <h3 className="text-3xl font-serif text-black dark:text-white mb-6">For Landlords</h3>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                    Maximize ROI with flexible rental strategies and comprehensive property tools
                  </p>
                </div>
                
                <div className="flex-1">
                  <ul className="space-y-4 text-black dark:text-white mb-8">
                    <li className="flex items-start">
                      <span className="text-2xl mr-3">•</span>
                      <span>Revenue optimization</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-2xl mr-3">•</span>
                      <span>Property management tools</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-2xl mr-3">•</span>
                      <span>Market analytics</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-2xl mr-3">•</span>
                      <span>Tenant screening</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-2xl mr-3">•</span>
                      <span>Maintenance coordination</span>
                    </li>
                  </ul>
                </div>

                <Link href="/add-space" className="block">
                  <button className="w-full bg-green-600 hover:bg-green-700 text-white py-4 px-6 text-lg font-medium border-2 border-green-600 transition-all duration-200">
                    Calculate Earnings
                  </button>
                </Link>
              </div>
            </div>

            {/* For Everyone */}
            <div className="group">
              <div className="bg-white dark:bg-black border-2 border-black dark:border-white p-8 h-full flex flex-col hover:shadow-xl transition-all duration-300">
                <div className="text-center mb-8">
                  <Users className="w-20 h-20 mx-auto text-black dark:text-white mb-6" />
                  <h3 className="text-3xl font-serif text-black dark:text-white mb-6">For Everyone</h3>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                    Access flexible, affordable spaces with community-focused features
                  </p>
                </div>
                
                <div className="flex-1">
                  <ul className="space-y-4 text-black dark:text-white mb-8">
                    <li className="flex items-start">
                      <span className="text-2xl mr-3">•</span>
                      <span>Flexible rental options</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-2xl mr-3">•</span>
                      <span>Community features</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-2xl mr-3">•</span>
                      <span>Affordability</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-2xl mr-3">•</span>
                      <span>Easy booking process</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-2xl mr-3">•</span>
                      <span>Location diversity</span>
                    </li>
                  </ul>
                </div>

                <Link href="/time" className="block">
                  <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 px-6 text-lg font-medium border-2 border-purple-600 transition-all duration-200">
                    Find Space
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Solution Narrative */}
      <section className="py-20 px-6 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif text-center text-black dark:text-white mb-16">
            Solving Universal Housing Challenges
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-serif text-black dark:text-white mb-6">The Problem</h3>
              <div className="space-y-4 text-lg text-black dark:text-white">
                <p>Cities struggle with underutilized properties while housing costs soar</p>
                <p>Landlords face vacancy losses and inflexible long-term commitments</p>
                <p>Renters need affordable, flexible solutions for temporary needs</p>
                <p>Market inefficiencies waste valuable urban space and economic potential</p>
              </div>
            </div>
            
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-serif text-black dark:text-white mb-6">Our Solution</h3>
              <div className="space-y-4 text-lg text-black dark:text-white">
                <p>Dynamic platform connecting space owners with short-term renters</p>
                <p>Hourly and daily rental flexibility maximizing property utilization</p>
                <p>Data-driven insights for optimal pricing and availability</p>
                <p>Seamless booking system with built-in trust and safety features</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof & Trust Signals */}
      <section className="py-20 px-6 bg-white dark:bg-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif text-center text-black dark:text-white mb-16">
            Trusted by Communities Worldwide
          </h2>
          
          {/* Usage Statistics */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-black dark:text-white mb-4">10,000+</div>
              <p className="text-xl text-black dark:text-white">Spaces Listed</p>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-black dark:text-white mb-4">50+</div>
              <p className="text-xl text-black dark:text-white">Partner Cities</p>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-black dark:text-white mb-4">98%</div>
              <p className="text-xl text-black dark:text-white">User Satisfaction</p>
            </div>
          </div>

          {/* Testimonials by Audience */}
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 dark:bg-gray-900 border-2 border-black dark:border-white p-8">
              <p className="text-lg text-black dark:text-white italic mb-6">
                "Current Dynamics helped us increase property utilization by 40% and generate $2M in additional tax revenue."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-4">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-black dark:text-white font-semibold">Maria Rodriguez</p>
                  <p className="text-gray-600 dark:text-gray-300">City Planning Director</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-900 border-2 border-black dark:border-white p-8">
              <p className="text-lg text-black dark:text-white italic mb-6">
                "I've doubled my property income with flexible hourly rentals. The platform handles everything seamlessly."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-black dark:text-white font-semibold">James Chen</p>
                  <p className="text-gray-600 dark:text-gray-300">Property Owner</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-900 border-2 border-black dark:border-white p-8">
              <p className="text-lg text-black dark:text-white italic mb-6">
                "Perfect for my freelance work. I can book professional spaces by the hour whenever I need them."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mr-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-black dark:text-white font-semibold">Sarah Kim</p>
                  <p className="text-gray-600 dark:text-gray-300">Creative Professional</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="py-20 px-6 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif text-center text-black dark:text-white mb-16">
            Platform Capabilities
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-black dark:bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-white dark:text-black" />
              </div>
              <h3 className="text-xl font-semibold text-black dark:text-white mb-4">Instant Booking</h3>
              <p className="text-black dark:text-white">Book spaces in real-time with immediate confirmation and automated workflows</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-black dark:bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-white dark:text-black" />
              </div>
              <h3 className="text-xl font-semibold text-black dark:text-white mb-4">Secure Platform</h3>
              <p className="text-black dark:text-white">Enterprise-grade security with compliance standards and verified users</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-black dark:bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                <BarChart3 className="w-8 h-8 text-white dark:text-black" />
              </div>
              <h3 className="text-xl font-semibold text-black dark:text-white mb-4">Analytics Dashboard</h3>
              <p className="text-black dark:text-white">Comprehensive insights and performance metrics for optimization</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-black dark:bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-white dark:text-black" />
              </div>
              <h3 className="text-xl font-semibold text-black dark:text-white mb-4">Location Intelligence</h3>
              <p className="text-black dark:text-white">Advanced mapping and location-based search with market analysis</p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies/Success Stories */}
      <section className="py-20 px-6 bg-white dark:bg-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif text-center text-black dark:text-white mb-16">
            Success Stories
          </h2>
          
          <div className="grid lg:grid-cols-3 gap-12">
            {/* City Partnership */}
            <div className="bg-blue-50 dark:bg-blue-900 border-2 border-blue-600 p-8">
              <Building2 className="w-12 h-12 text-blue-600 mb-6" />
              <h3 className="text-2xl font-semibold text-black dark:text-white mb-4">Portland Partnership</h3>
              <p className="text-black dark:text-white mb-6">
                Downtown office optimization resulted in 35% increased utilization and $1.8M additional tax revenue in year one.
              </p>
              <div className="text-blue-600 font-bold text-xl">
                +35% Space Utilization
              </div>
            </div>

            {/* Landlord Success */}
            <div className="bg-green-50 dark:bg-green-900 border-2 border-green-600 p-8">
              <TrendingUp className="w-12 h-12 text-green-600 mb-6" />
              <h3 className="text-2xl font-semibold text-black dark:text-white mb-4">Revenue Transformation</h3>
              <p className="text-black dark:text-white mb-6">
                Commercial property owner increased building revenue by 60% through strategic hourly rentals alongside traditional leases.
              </p>
              <div className="text-green-600 font-bold text-xl">
                +60% Revenue Growth
              </div>
            </div>

            {/* Community Impact */}
            <div className="bg-purple-50 dark:bg-purple-900 border-2 border-purple-600 p-8">
              <Users className="w-12 h-12 text-purple-600 mb-6" />
              <h3 className="text-2xl font-semibold text-black dark:text-white mb-4">Community Empowerment</h3>
              <p className="text-black dark:text-white mb-6">
                Small businesses and creatives found affordable workspace solutions, with 94% reporting increased productivity.
              </p>
              <div className="text-purple-600 font-bold text-xl">
                94% Satisfaction Rate
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-6 bg-black dark:bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-white dark:text-black mb-8">
            Ready to Transform Your Space Strategy?
          </h2>
          <p className="text-xl text-white dark:text-black mb-12 max-w-3xl mx-auto">
            Join thousands of cities, landlords, and users who are optimizing their space utilization with Current Dynamics.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/time">
              <button className="bg-white dark:bg-black text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 px-10 py-4 text-lg font-medium border-2 border-white dark:border-black transition-all duration-200">
                Explore Spaces
              </button>
            </Link>
            <Link href="/add-space">
              <button className="bg-transparent text-white dark:text-black hover:bg-white hover:text-black dark:hover:bg-black dark:hover:text-white px-10 py-4 text-lg font-medium border-2 border-white dark:border-black transition-all duration-200">
                List Your Space
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-black py-12 px-6 border-t-2 border-black dark:border-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-black dark:text-white text-lg font-serif mb-2">
            Building a machinic infrastructure of the common.
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            Current Dynamics - Making space work for everyone
          </p>
        </div>
      </footer>

      {/* Newsletter Popup */}
      <NewsletterPopup 
        isOpen={showNewsletterPopup} 
        onClose={() => setShowNewsletterPopup(false)} 
      />
    </div>
  );
}