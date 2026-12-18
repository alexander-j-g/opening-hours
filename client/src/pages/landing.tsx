import { Link } from "wouter";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/lib/translations";

// Calculator model (matches the Dec 2026 design: 600 € rent → 4,17 €/h → 750,00 € at 25 %):
// a space rented by the hour earns 5× its regular hourly rent, over a 720-hour month.
const HOURS_PER_MONTH = 720;
const HOURLY_PREMIUM = 5;
const OCCUPANCIES = [10, 25];

const LOCALES: Record<Language, string> = { de: "de-DE", en: "en-GB", it: "it-IT" };
const LANGUAGES: { code: Language; label: string }[] = [
  { code: "de", label: "DE" },
  { code: "en", label: "EN" },
  { code: "it", label: "IT" },
];

const CONTACT_HREF = "mailto:alexander@groiss.com?subject=Opening%20Hours%20Pilotprojekt";

function parseRent(raw: string): number {
  const n = Number(raw.replace(/\s/g, "").replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export default function Landing() {
  const { t, language, setLanguage } = useLanguage();
  const [rentInput, setRentInput] = useState("600");
  const videoRef = useRef<HTMLVideoElement>(null);

  // Hero loop: play while on screen, stay on the poster frame for reduced motion.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.1 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const rent = parseRent(rentInput);
  const perHour = (rent / HOURS_PER_MONTH) * HOURLY_PREMIUM;
  const money = new Intl.NumberFormat(LOCALES[language], {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const euro = (n: number) => `${money.format(n)}€`;

  return (
    <div className="oh-page">
      <header className="oh-header">
        <p>{t.landing.subtitle}</p>
      </header>

      <main>
        <h1 className="sr-only">Opening Hours</h1>

        <div className="oh-hero">
          <video
            ref={videoRef}
            className="oh-hero-video"
            poster="/hero/hero-poster.jpg"
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            aria-label="Opening Hours"
          >
            <source src="/hero/hero-960.mp4" type="video/mp4" media="(max-width: 767px)" />
            <source src="/hero/hero-1920.webm" type="video/webm" />
            <source src="/hero/hero-1920.mp4" type="video/mp4" />
          </video>
        </div>

        <section className="oh-text oh-intro">
          <p>
            {t.landing.intro.map((line, i) => (
              <span key={i} className="oh-line">{line}</span>
            ))}
          </p>
          <p>
            {t.landing.pilot}{" "}
            <a href={CONTACT_HREF}>{t.landing.contactLink}</a>
          </p>
        </section>

        <section className="oh-landlords" aria-labelledby="oh-calc-title">
          <div className="oh-calc">
            <h2 id="oh-calc-title" className="oh-calc-row oh-calc-title">{t.landing.calc.title}</h2>
            <label className="oh-calc-row oh-calc-input">
              {t.landing.calc.rentLabel}{" "}
              <span className="oh-rent">
                <input
                  type="text"
                  inputMode="decimal"
                  value={rentInput}
                  size={Math.max(rentInput.length, 1)}
                  onChange={e => setRentInput(e.target.value.replace(/[^\d.,]/g, ""))}
                  onFocus={e => e.target.select()}
                  aria-label={t.landing.calc.rentInputLabel}
                />
                €
              </span>
            </label>
            <dl className="oh-calc-results" aria-live="polite">
              <div className="oh-calc-row">
                <dt>{t.landing.calc.perHour}</dt> <dd>{euro(perHour)}</dd>
              </div>
              {OCCUPANCIES.map(p => (
                <div className="oh-calc-row" key={p}>
                  <dt>{t.landing.calc.perMonth.replace("{p}", String(p))}</dt>{" "}
                  <dd>{euro(perHour * HOURS_PER_MONTH * (p / 100))}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img
            className="oh-side-image"
            src="/hero/side-door-in-glass.webp"
            alt={t.landing.sideImageAlt}
            width={900}
            height={900}
            loading="lazy"
          />
        </section>

        <section className="oh-text oh-about">
          <h2>{t.landing.aboutTitle}</h2>
          {t.landing.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </section>

        <footer className="oh-meta">
          <nav className="oh-langs" aria-label="Language">
            {LANGUAGES.map(l => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLanguage(l.code)}
                aria-pressed={language === l.code}
              >
                {l.label}
              </button>
            ))}
          </nav>
          <span>© Opening Hours, 2026</span>
        </footer>
      </main>

      <Link href="/time" className="oh-find-bar">
        {t.landing.findSpaceBar}
      </Link>
    </div>
  );
}
