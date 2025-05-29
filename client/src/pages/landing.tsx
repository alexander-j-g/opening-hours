import { Link } from "wouter";

export default function Landing() {
  return (
    <div className="page-container justify-center items-center p-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-8 citybee-element p-4">citybee</h1>
        <h2 className="text-2xl mb-12">I am looking for</h2>
        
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
