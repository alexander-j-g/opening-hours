import { useEffect, useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import Frame from "@/components/landing/frame";
import InquiryForm from "@/components/landing/inquiry-form";
import MissingMarketChart from "@/components/landing/missing-market-chart";
import OwnerCalculator from "@/components/landing/owner-calculator";
import ShopWeek from "@/components/landing/shop-week";
import { DATE_LOCALE, LANDING, NUMBER_LOCALE } from "@/lib/landing-content";
import { SITE } from "@/lib/site";
import "@/landing.css";

/** Start the hero film again from the top, unless it is already playing. */
function replay(video: HTMLVideoElement) {
  if (!video.paused && !video.ended) return;
  if (video.ended || video.currentTime >= video.duration - 0.05) video.currentTime = 0;
  video.play().catch(() => {});
}

/** The logo film plays once when it comes into view, then rests on the last frame. Hover or tap replays it. */
function HeroFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        video.play().catch(() => {});
        observer.disconnect();
      },
      { threshold: 0.1 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="oh-hero">
      <video
        ref={videoRef}
        className="oh-hero-video"
        poster="/hero/hero-poster.jpg"
        muted
        playsInline
        preload="auto"
        aria-label="Opening Hours"
        onMouseEnter={e => replay(e.currentTarget)}
        onClick={e => replay(e.currentTarget)}
      >
        <source src="/hero/hero-960.mp4" type="video/mp4" media="(max-width: 767px)" />
        <source src="/hero/hero-1920.mp4" type="video/mp4" />
      </video>
    </div>
  );
}

export default function Landing() {
  const { language } = useLanguage();
  const c = LANDING[language];
  const numberLocale = NUMBER_LOCALE[language];
  const formatDate = (iso: string, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(DATE_LOCALE[language], options).format(new Date(`${iso}T12:00:00`));
  const popupIsOver = Date.now() > new Date(`${SITE.popupDate}T23:59:59`).getTime();

  // Links from other pages arrive as /#section before the section exists.
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <Frame home>
      <HeroFilm />
      <section className="oh-opening">
        <h1>{c.headline}</h1>
        <div className="oh-doors">
          <a href="#eigentuemer" className="oh-door is-black"><span>{c.haveSpace}</span><span aria-hidden="true">→</span></a>
          <a href="#raum-suchen" className="oh-door is-yellow"><span>{c.needSpace}</span><span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section>
        <h2>{c.week.title}</h2>
        <ShopWeek key={language} week={c.week} />
        <p className="oh-note">{c.week.note}</p>
      </section>

      <section className="oh-problem">
        <div>
          <p className="oh-big">{new Intl.NumberFormat(numberLocale, { useGrouping: "always" }).format(SITE.spacesForRent)}</p>
          <p className="oh-lead">{c.problem.count}</p>
          <p className="oh-note">
            {c.problem.source.replace("{date}", formatDate(SITE.spacesForRentDate, { day: "numeric", month: "long", year: "numeric" }))}
          </p>
        </div>
        <div>
          <p className="oh-lead">{c.problem.line} <mark>{c.problem.highlight}</mark></p>
          <MissingMarketChart chart={c.chart} />
        </div>
      </section>

      <section id="eigentuemer">
        <h2>{c.owners.title}</h2>
        <div className="oh-owners">
          <OwnerCalculator owners={c.owners} locale={numberLocale} />
          <img className="oh-glass-door" src="/hero/side-door-in-glass.webp" alt="" width={900} height={900} loading="lazy" />
        </div>
        <ul className="oh-columns is-three">
          {c.owners.promises.map(p => <li key={p}>{p}</li>)}
        </ul>
        <div className="oh-ask">
          <div>
            <h3>{c.owners.formTitle}</h3>
            <p>{c.owners.formText}</p>
          </div>
          <InquiryForm kind="owner" form={c.form} language={language} />
        </div>
      </section>

      <section>
        <h2>{c.steps.title}</h2>
        <ol className="oh-columns is-four">
          {c.steps.items.map(step => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p className="oh-note">{step.text}</p>
              <p className={`oh-tag ${step.live ? "is-black" : "is-yellow"}`}>{step.status}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="oh-popup" id="pop-up">
        <div>
          <p className="oh-label">{c.popup.label}</p>
          <h2 className="oh-big">
            {popupIsOver ? c.popup.doneTitle : formatDate(SITE.popupDate, { day: "numeric", month: "long" })}
          </h2>
          <p className="oh-lead">{popupIsOver ? c.popup.doneText : c.popup.text}</p>
          {!popupIsOver && <InquiryForm kind="invite" form={c.form} language={language} />}
        </div>
        <img src="/landing/shop-beach.webp" alt="" width={1600} height={900} loading="lazy" />
      </section>

      <section id="raum-suchen" className="oh-ask is-large">
        <div>
          <h2>{c.seekers.title}</h2>
          <p className="oh-lead">{c.seekers.text}</p>
        </div>
        <InquiryForm kind="seeker" form={c.form} language={language} />
      </section>

      <section id="ueber-uns">
        <h2>{c.about.title}</h2>
        <div className="oh-about">
          <img src="/landing/team-alexander.webp" alt="Alexander Groiss" width={371} height={520} loading="lazy" />
          <div>
            <h3><mark>Alexander Groiss</mark> {c.about.role}</h3>
            <p>{c.about.bio}</p>
          </div>
          <p className="oh-vision">{c.about.vision}</p>
        </div>
        <p className="oh-grant">{c.about.grant}</p>
      </section>

      <section>
        <h2>{c.faq.title}</h2>
        <div className="oh-faq">
          {c.faq.items.map(item => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </Frame>
  );
}
