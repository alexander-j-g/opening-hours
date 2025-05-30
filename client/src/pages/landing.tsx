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
          />
        </div>
        <h2 className="text-2xl mb-12">Welcome! Are you looking for a specific</h2>
        
        <div className="space-y-6">
          <Link href="/time">
            <button className="citybee-button w-64 h-20 text-2xl font-bold">
              A TIME
            </button>
          </Link>
          <Link href="/map">
            <button className="citybee-button w-64 h-20 text-2xl font-bold">
              A LOCATION
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
