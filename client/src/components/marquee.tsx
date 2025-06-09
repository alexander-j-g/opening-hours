import { useState, useEffect } from "react";

const quotes = [
  "Nothing but bands of intensity, potentials, thresholds, and gradients. - Gilles Deleuze and Felix Guattari",
  "Though the sacrificial stage, to an outsider, seems like any other place, a tremendous concentration of forces dwells there - and focuses on few objects. - Roberto Calasso",
  "The World is made of Events, not Things. - Carlo Rovelli",
  "Hence everything is production: production of production, of actions and of passions; productions of recording processes, of distributions and of co-ordinates that serve as points of reference; productions of consumptions, of sensual pleasures, of anxieties, and of pain. - Gilles Deleuze and Felix Guattari",
  "Wherever self-realization is underway, a closed positive feedback loop between freedom and intelligence, self-transformation and self-conception, has been established. - Reza Negarestani"
];

export default function Marquee() {
  const [currentQuote, setCurrentQuote] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 12000); // Change quote every 12 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-black text-white overflow-hidden whitespace-nowrap relative z-50">
      <div className="animate-marquee inline-block py-2 text-sm font-normal">
        <span className="px-4">
          {quotes[currentQuote]}
        </span>
      </div>
    </div>
  );
}