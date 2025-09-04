import { Link } from "wouter";
import backgroundGif from "@assets/10001_6-ezgif.com-optimize_1756982173017.gif";
import { useState, useEffect } from "react";
import NewsletterPopup from "../components/newsletter-popup";
import { BarChart3, Building2, Users, TrendingUp, Shield, Clock, MapPin, DollarSign } from "lucide-react";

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
      <div className="relative min-h-screen">
        {/* Background GIF */}
        <div className="fixed inset-0 w-full h-full z-0">
          <img
            src={backgroundGif}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-10 page-container bg-[#ffffff]">
          <div className="content-scroll">
            <div className="min-h-screen flex flex-col justify-center items-center text-center px-6">
              {/* Logo */}
              <div className="mb-8">
                <img
                  src="/bee-logo.png"
                  alt="Current Dynamics"
                  className="h-8 w-8 object-contain mx-auto"
                />
              </div>

              {/* Hero Title */}
              <h1 className="text-3xl md:text-6xl font-serif text-black dark:text-white leading-tight mb-6">
                Every empty space is an opportunity
              </h1>

              {/* Hero Subtitle */}
              <div className="text-lg md:text-xl text-black dark:text-white mb-8 space-y-2 max-w-2xl">
                <p>Rent by the day not by the year</p>
                <p>Transform your unused property into income</p>
                <p>Make space work for everyone</p>
              </div>

              {/* Primary CTA */}
              <Link href="/time">
                <button className="citybee-button px-8 py-4 text-lg mb-12">
                  Get Started
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Audience Split Section */}
      <div className="bg-white dark:bg-black py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif text-center text-black dark:text-white mb-12">
            Solutions for Every Stakeholder
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* For Cities */}
            <div className="citybee-element bg-white dark:bg-black border border-black dark:border-white p-8 text-center">
              <div className="mb-6">
                <Building2 className="w-16 h-16 mx-auto text-black dark:text-white" />
              </div>
              <h3 className="text-2xl font-serif text-black dark:text-white mb-4">For Cities</h3>
              <div className="text-black dark:text-white mb-6 space-y-3">
                <p>• Urban density optimization</p>
                <p>• Tax revenue generation</p>
                <p>• Housing crisis solutions</p>
                <p>• Regulatory compliance</p>
                <p>• Economic impact metrics</p>
              </div>
              <button className="citybee-button w-full">
                Request Policy Brief
              </button>
            </div>

            {/* For Landlords */}
            <div className="citybee-element bg-white dark:bg-black border border-black dark:border-white p-8 text-center">
              <div className="mb-6">
                <TrendingUp className="w-16 h-16 mx-auto text-black dark:text-white" />
              </div>
              <h3 className="text-2xl font-serif text-black dark:text-white mb-4">For Landlords</h3>
              <div className="text-black dark:text-white mb-6 space-y-3">
                <p>• Revenue optimization</p>
                <p>• Property management tools</p>
                <p>• Market analytics</p>
                <p>• Tenant screening</p>
                <p>• Maintenance coordination</p>
              </div>
              <Link href="/add-space">
                <button className="citybee-button w-full">
                  List Property
                </button>
              </Link>
            </div>

            {/* For Everyone */}
            <div className="citybee-element bg-white dark:bg-black border border-black dark:border-white p-8 text-center">
              <div className="mb-6">
                <Users className="w-16 h-16 mx-auto text-black dark:text-white" />
              </div>
              <h3 className="text-2xl font-serif text-black dark:text-white mb-4">For Everyone</h3>
              <div className="text-black dark:text-white mb-6 space-y-3">
                <p>• Flexible rental options</p>
                <p>• Community features</p>
                <p>• Affordability</p>
                <p>• Easy booking process</p>
                <p>• Location diversity</p>
              </div>
              <Link href="/time">
                <button className="citybee-button w-full">
                  Find Space
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Problem/Solution Narrative */}
      <div className="bg-gray-50 dark:bg-gray-900 py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-black dark:text-white mb-8">
            Solving Universal Housing Challenges
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-semibold text-black dark:text-white mb-4">The Problem</h3>
              <div className="text-black dark:text-white space-y-3">
                <p>• Cities struggle with underutilized properties</p>
                <p>• Landlords face vacancy losses and rigid leasing</p>
                <p>• Renters need flexible, short-term solutions</p>
                <p>• Market inefficiencies waste valuable urban space</p>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-black dark:text-white mb-4">Our Solution</h3>
              <div className="text-black dark:text-white space-y-3">
                <p>• Dynamic space utilization platform</p>
                <p>• Hourly and daily rental flexibility</p>
                <p>• Data-driven optimization tools</p>
                <p>• Seamless booking and management system</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Social Proof & Trust Signals */}
      <div className="bg-white dark:bg-black py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif text-center text-black dark:text-white mb-12">
            Trusted by Communities Worldwide
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Usage Statistics */}
            <div className="text-center">
              <div className="text-4xl font-bold text-black dark:text-white mb-2">10,000+</div>
              <p className="text-black dark:text-white">Spaces Listed</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black dark:text-white mb-2">50+</div>
              <p className="text-black dark:text-white">Partner Cities</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black dark:text-white mb-2">98%</div>
              <p className="text-black dark:text-white">User Satisfaction</p>
            </div>
          </div>

          {/* Testimonials by Audience */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="citybee-element bg-gray-50 dark:bg-gray-900 border border-black dark:border-white p-6">
              <p className="text-black dark:text-white italic mb-4">
                "Current Dynamics helped us increase property utilization by 40% and generate $2M in additional tax revenue."
              </p>
              <p className="text-black dark:text-white font-semibold">- City Planning Director</p>
            </div>
            <div className="citybee-element bg-gray-50 dark:bg-gray-900 border border-black dark:border-white p-6">
              <p className="text-black dark:text-white italic mb-4">
                "I've doubled my property income with flexible hourly rentals. The platform handles everything seamlessly."
              </p>
              <p className="text-black dark:text-white font-semibold">- Property Owner</p>
            </div>
            <div className="citybee-element bg-gray-50 dark:bg-gray-900 border border-black dark:border-white p-6">
              <p className="text-black dark:text-white italic mb-4">
                "Perfect for my freelance work. I can book professional spaces by the hour whenever I need them."
              </p>
              <p className="text-black dark:text-white font-semibold">- Creative Professional</p>
            </div>
          </div>
        </div>
      </div>

      {/* Features & Benefits */}
      <div className="bg-gray-50 dark:bg-gray-900 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif text-center text-black dark:text-white mb-12">
            Platform Capabilities
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <Clock className="w-12 h-12 mx-auto text-black dark:text-white mb-4" />
              <h3 className="text-lg font-semibold text-black dark:text-white mb-2">Instant Booking</h3>
              <p className="text-black dark:text-white">Book spaces in real-time with immediate confirmation</p>
            </div>
            <div className="text-center">
              <Shield className="w-12 h-12 mx-auto text-black dark:text-white mb-4" />
              <h3 className="text-lg font-semibold text-black dark:text-white mb-2">Secure Platform</h3>
              <p className="text-black dark:text-white">Enterprise-grade security and compliance</p>
            </div>
            <div className="text-center">
              <BarChart3 className="w-12 h-12 mx-auto text-black dark:text-white mb-4" />
              <h3 className="text-lg font-semibold text-black dark:text-white mb-2">Analytics Dashboard</h3>
              <p className="text-black dark:text-white">Comprehensive insights and performance metrics</p>
            </div>
            <div className="text-center">
              <MapPin className="w-12 h-12 mx-auto text-black dark:text-white mb-4" />
              <h3 className="text-lg font-semibold text-black dark:text-white mb-2">Location Intelligence</h3>
              <p className="text-black dark:text-white">Advanced mapping and location-based search</p>
            </div>
          </div>
        </div>
      </div>

      {/* Case Studies/Success Stories */}
      <div className="bg-white dark:bg-black py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif text-center text-black dark:text-white mb-12">
            Success Stories
          </h2>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {/* City Partnership */}
            <div className="citybee-element bg-white dark:bg-black border border-black dark:border-white p-8">
              <Building2 className="w-8 h-8 text-black dark:text-white mb-4" />
              <h3 className="text-xl font-semibold text-black dark:text-white mb-4">City Partnership Success</h3>
              <p className="text-black dark:text-white mb-4">
                Portland partnered with Current Dynamics to optimize downtown office spaces, resulting in 35% increased utilization and $1.8M additional tax revenue in the first year.
              </p>
              <div className="text-black dark:text-white font-semibold">
                +35% Space Utilization
              </div>
            </div>

            {/* Landlord Success */}
            <div className="citybee-element bg-white dark:bg-black border border-black dark:border-white p-8">
              <DollarSign className="w-8 h-8 text-black dark:text-white mb-4" />
              <h3 className="text-xl font-semibold text-black dark:text-white mb-4">Landlord Revenue Growth</h3>
              <p className="text-black dark:text-white mb-4">
                Commercial property owner Sarah Chen increased her building's revenue by 60% by offering flexible hourly rentals alongside traditional leases.
              </p>
              <div className="text-black dark:text-white font-semibold">
                +60% Revenue Increase
              </div>
            </div>

            {/* User Satisfaction */}
            <div className="citybee-element bg-white dark:bg-black border border-black dark:border-white p-8">
              <Users className="w-8 h-8 text-black dark:text-white mb-4" />
              <h3 className="text-xl font-semibold text-black dark:text-white mb-4">Community Impact</h3>
              <p className="text-black dark:text-white mb-4">
                Creative professionals and small businesses found affordable workspace solutions, with 94% reporting increased productivity and cost savings.
              </p>
              <div className="text-black dark:text-white font-semibold">
                94% User Satisfaction
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="bg-gray-50 dark:bg-gray-900 py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-black dark:text-white mb-6">
            Ready to Transform Your Space Strategy?
          </h2>
          <p className="text-lg text-black dark:text-white mb-8 max-w-2xl mx-auto">
            Join thousands of cities, landlords, and users who are already optimizing their space utilization with Current Dynamics.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/time">
              <button className="citybee-button px-8 py-4 text-lg">
                Explore Spaces
              </button>
            </Link>
            <Link href="/add-space">
              <button className="citybee-button px-8 py-4 text-lg">
                List Your Space
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Footer with Company Info */}
      <div className="bg-black dark:bg-white py-8 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-white dark:text-black text-sm">
            Building a machinic infrastructure of the common.
          </p>
        </div>
      </div>

      {/* Newsletter Popup */}
      <NewsletterPopup 
        isOpen={showNewsletterPopup} 
        onClose={() => setShowNewsletterPopup(false)} 
      />
    </div>
  );
}