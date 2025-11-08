import { Link } from "wouter";
import ThemeToggle from "../components/theme-toggle";
import LanguageChooser from "../components/language-chooser";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Landing() {
  const { t } = useLanguage();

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
            <Link href="/about" className="text-black dark:text-white hover:underline">
              {t.nav.about}
            </Link>
            <Link href="/time" className="text-black dark:text-white hover:underline">
              {t.nav.findSpace}
            </Link>
            <Link href="/add-space" className="text-black dark:text-white hover:underline">
              {t.nav.offerSpace}
            </Link>
            <LanguageChooser />
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Hero Title */}
          <h1 className="text-5xl md:text-6xl font-normal text-black dark:text-white mb-16 leading-tight">
            {t.hero.title}
          </h1>

          {/* Main Text Content */}
          <div className="space-y-8 text-lg md:text-xl text-black dark:text-white leading-relaxed mb-16">
            <p>
              {t.content.paragraph1}
            </p>

            <p>
              {t.content.paragraph2}
            </p>

            <p>
              {t.content.paragraph3}
            </p>

            <p>
              {t.content.paragraph4}
            </p>

            <p>
              {t.content.paragraph5}
            </p>

            <p>
              {t.content.paragraph6.text}{" "}
              <a href="#" className="underline">
                {t.content.paragraph6.ownBuildings}
              </a>{" "}
              {t.content.paragraph6.and}{" "}
              <a href="#" className="underline">
                {t.content.paragraph6.municipalities}
              </a>{" "}
              {t.content.paragraph6.develop}
            </p>
          </div>

          {/* Call to Action Links */}
          <div className="space-y-6 text-lg md:text-xl">
            <div className="flex items-baseline">
              <span className="font-normal text-black dark:text-white mr-2">{t.cta.cities}</span>
              <a href="#" className="italic text-black dark:text-white hover:underline">
                {t.cta.citiesLink}
              </a>
            </div>

            <div className="flex items-baseline">
              <span className="font-normal text-black dark:text-white mr-2">{t.cta.landlords}</span>
              <Link href="/add-space" className="italic text-black dark:text-white hover:underline">
                {t.cta.landlordsLink}
              </Link>
            </div>

            <div className="flex items-baseline">
              <span className="font-normal text-black dark:text-white mr-2">{t.cta.everyone}</span>
              <Link href="/time" className="italic text-black dark:text-white hover:underline">
                {t.cta.everyoneLink}
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
