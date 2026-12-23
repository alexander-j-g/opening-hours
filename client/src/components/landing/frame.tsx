import type { ReactNode } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/lib/translations";
import { LANDING } from "@/lib/landing-content";
import { SITE } from "@/lib/site";

const LANGUAGES: Language[] = ["de", "en", "it"];

/** Black bars at the top and bottom, shared by the landing page and the legal pages. */
export default function Frame({ children, home = false }: { children: ReactNode; home?: boolean }) {
  const { language, setLanguage } = useLanguage();
  const c = LANDING[language];
  const anchor = (id: string) => (home ? `#${id}` : `/#${id}`);

  return (
    <div className="oh-page">
      <header className="oh-header">
        {home ? <p className="oh-tagline">{c.tagline}</p> : <Link href="/" className="oh-tagline">Opening Hours</Link>}
        <nav className="oh-nav">
          <a href={anchor("eigentuemer")}>{c.nav.owners}</a>
          <a href={anchor("raum-suchen")}>{c.nav.seekers}</a>
          <a href={anchor("ueber-uns")}>{c.nav.about}</a>
        </nav>
        <div className="oh-langs" role="group" aria-label="Sprache / Language / Lingua">
          {LANGUAGES.map(code => (
            <button key={code} type="button" lang={code} aria-pressed={language === code} onClick={() => setLanguage(code)}>
              {code.toUpperCase()}
            </button>
          ))}
        </div>
      </header>
      <main>{children}</main>
      <footer className="oh-footer">
        <span>© Opening Hours, {new Date().getFullYear()}</span>
        <nav>
          <a href={`mailto:${SITE.email}`}>{c.footer.contact}</a>
          <Link href="/impressum">{c.footer.imprint}</Link>
          <Link href="/datenschutz">{c.footer.privacy}</Link>
        </nav>
      </footer>
    </div>
  );
}
