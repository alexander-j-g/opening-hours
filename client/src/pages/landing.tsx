import { Link } from "wouter";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageChooser from "../components/language-chooser";

const formatter = new Intl.NumberFormat('de-DE', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const glowCellStyle: React.CSSProperties = {
  background: 'radial-gradient(120% 140% at 50% 50%, #f5a0da 0%, #d838b4 48%, #b018a0 100%)',
  boxShadow: 'inset 0 0 20px 8px rgba(255,255,255,0.5)',
};

const wordStyle: React.CSSProperties = {
  fontSize: '24px',
  fontFamily: 'Times New Roman, Times, serif',
  fontWeight: 700,
  color: 'white',
  lineHeight: 1,
  userSelect: 'none',
};

const expandVariants = {
  initial: { height: 0, opacity: 0 },
  animate: { height: 'auto', opacity: 1, transition: { duration: 0.25, ease: 'easeOut' } },
  exit: { height: 0, opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } },
};

export default function Landing() {
  const { t } = useLanguage();
  const [calcOpen, setCalcOpen] = useState(false);
  const [rent, setRent] = useState(600);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isHovering = useRef(false);
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    const handleEnded = () => {
      video.currentTime = 0;
      // Desktop: only restart when mouse is still over it; mobile: always restart
      if (!isDesktop || isHovering.current) {
        video.play().catch(() => {});
      }
    };
    video.addEventListener('ended', handleEnded);

    if (!isDesktop) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) video.play().catch(() => {});
          else video.pause();
        },
        { threshold: 0.25 }
      );
      observer.observe(video);
      return () => { observer.disconnect(); video.removeEventListener('ended', handleEnded); };
    }

    return () => video.removeEventListener('ended', handleEnded);
  }, []);

  const perHour = (rent / 720) * 5;
  const monthly25 = (perHour * 720) / 4;
  const monthly50 = (perHour * 720) / 2;

  return (
    <div className="min-h-screen bg-white flex flex-col pb-4" style={{ fontFamily: 'Helvetica Neue, Helvetica, Arial, sans-serif' }}>
      <div className="w-full border-y border-black flex flex-col flex-1">

        {/* Wordmark — sticky, full width on both layouts */}
        <div className="sticky top-0 z-50 flex items-stretch h-[26px]">
          <div className="shrink-0 flex items-center justify-center px-2" style={glowCellStyle}>
            <span className="wordmark-text" style={{ ...wordStyle, WebkitTextStroke: '2px rgba(255,255,255,0.9)' }}>Current</span>
          </div>
          <div className="shrink-0 self-stretch w-40 px-1">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 321.35 53.53" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '100%' }}>
              <path fill="white" stroke="#000" strokeLinecap="round" strokeLinejoin="round" d="M4.7,26.77h0c25.94-.13,53.76-1.33,79.58-4,12.84-1.32,26.76-3.16,39.44-5.67,3.52-.7,7-1.46,10.49-2.33,3-.74,5.93-1.54,8.85-2.47,2.16-.68,4.29-1.43,6.39-2.27a50.55,50.55,0,0,0,5-2.32,25.16,25.16,0,0,0,3.63-2.33,12.32,12.32,0,0,0,2.32-2.3,1.39,1.39,0,0,0,.26-.76,1.4,1.4,0,0,0,.27.76,12.27,12.27,0,0,0,2.31,2.3,25.82,25.82,0,0,0,3.64,2.33,49.36,49.36,0,0,0,5,2.32c2.1.85,4.24,1.59,6.4,2.27,2.92.93,5.87,1.74,8.84,2.47,3.48.87,7,1.63,10.49,2.33,12.67,2.51,26.59,4.35,39.43,5.67,25.82,2.65,53.64,3.85,79.59,4h0c-25.94.12-53.76,1.33-79.58,4-12.84,1.32-26.76,3.16-39.44,5.68q-5.28,1-10.5,2.32c-3,.74-5.92,1.55-8.84,2.47-2.16.69-4.29,1.43-6.4,2.28a51.38,51.38,0,0,0-5,2.31,26.75,26.75,0,0,0-3.64,2.33,12,12,0,0,0-2.31,2.31,1.37,1.37,0,0,0-.27.75,1.36,1.36,0,0,0-.26-.75,12.38,12.38,0,0,0-2.32-2.31,26,26,0,0,0-3.63-2.33,51.55,51.55,0,0,0-5-2.31c-2.1-.85-4.24-1.6-6.4-2.28-2.92-.92-5.87-1.73-8.84-2.47q-5.22-1.29-10.49-2.32c-12.67-2.52-26.59-4.36-39.43-5.67C58.47,28.1,30.64,26.89,4.7,26.77Z"/>
              <path fill="#000" d="M0,24.44a1.62,1.62,0,0,0,.67,1.2,4.29,4.29,0,0,0,1.24.68,8.28,8.28,0,0,0,2.79.45c25.94-.13,53.76-1.33,79.58-4,12.84-1.32,26.76-3.16,39.44-5.67,3.52-.7,7-1.46,10.49-2.33,3-.74,5.93-1.54,8.85-2.47,2.16-.68,4.29-1.43,6.39-2.27a50.55,50.55,0,0,0,5-2.32,25.16,25.16,0,0,0,3.63-2.33,12.32,12.32,0,0,0,2.32-2.3,1.25,1.25,0,0,0,0-1.51,3.21,3.21,0,0,0-1.27-1A7.93,7.93,0,0,0,156,0H4.66A8.14,8.14,0,0,0,1.89.46a4.21,4.21,0,0,0-1.23.67A1.63,1.63,0,0,0,0,2.33Z"/>
              <path fill="#000" d="M0,29.1a1.66,1.66,0,0,1,.67-1.21,4.26,4.26,0,0,1,1.24-.67,8,8,0,0,1,2.79-.45c25.94.12,53.76,1.33,79.58,4,12.84,1.32,26.76,3.16,39.44,5.68q5.28,1,10.49,2.32c3,.74,5.93,1.55,8.85,2.47,2.16.69,4.29,1.43,6.39,2.28a50.48,50.48,0,0,1,5,2.31,26,26,0,0,1,3.63,2.33,12.38,12.38,0,0,1,2.32,2.31,1.25,1.25,0,0,1,0,1.51,3.18,3.18,0,0,1-1.27,1,7.76,7.76,0,0,1-3.15.61H4.66a8.13,8.13,0,0,1-2.77-.45A4.24,4.24,0,0,1,.66,52.4,1.61,1.61,0,0,1,0,51.21Z"/>
              <path fill="#000" d="M321.35,29.1a1.66,1.66,0,0,0-.67-1.21,4.26,4.26,0,0,0-1.24-.67,8,8,0,0,0-2.79-.45c-25.94.12-53.76,1.33-79.58,4-12.84,1.32-26.76,3.16-39.44,5.68q-5.28,1-10.5,2.32c-3,.74-5.92,1.55-8.84,2.47-2.16.69-4.29,1.43-6.4,2.28a51.38,51.38,0,0,0-5,2.31,26.75,26.75,0,0,0-3.64,2.33,12,12,0,0,0-2.31,2.31,1.25,1.25,0,0,0,0,1.51,3.08,3.08,0,0,0,1.26,1,7.8,7.8,0,0,0,3.16.61H316.69a8.17,8.17,0,0,0,2.77-.45,4.24,4.24,0,0,0,1.23-.68,1.61,1.61,0,0,0,.66-1.19Z"/>
              <path fill="#000" d="M321.35,24.44a1.62,1.62,0,0,1-.67,1.2,4.29,4.29,0,0,1-1.24.68,8.28,8.28,0,0,1-2.79.45c-25.94-.13-53.76-1.33-79.58-4-12.84-1.32-26.76-3.16-39.44-5.67-3.52-.7-7-1.46-10.5-2.33-3-.74-5.92-1.54-8.84-2.47-2.16-.68-4.29-1.43-6.4-2.27a51.46,51.46,0,0,1-5-2.32,25.82,25.82,0,0,1-3.64-2.33,12,12,0,0,1-2.31-2.3,1.25,1.25,0,0,1,0-1.51,3.11,3.11,0,0,1,1.26-1A8,8,0,0,1,165.34,0H316.69a8.18,8.18,0,0,1,2.77.46,4.21,4.21,0,0,1,1.23.67,1.63,1.63,0,0,1,.66,1.2Z"/>
            </svg>
          </div>
          <div className="flex-1 flex items-center justify-start px-2" style={glowCellStyle}>
            <span className="wordmark-text" style={wordStyle}>Dynamics</span>
          </div>
        </div>

        {/* Subtitle — full width, closes header with border-b */}
        <div className="px-4 py-3 border-b border-black text-lg text-black">
          {t.landing.subtitle}
        </div>

        {/* Two-column body:
            Mobile  → flex-col, video first (order-1), über uns second (order-2)
            Desktop → 2-col grid, über uns left (DOM-first = col 1), video+rows right (col 2) */}
        <div className="flex flex-col lg:grid lg:grid-cols-2">

          {/* LEFT column: Über uns */}
          <div className="order-2 lg:order-none border-black lg:border-r">
            <div className="row-label w-full px-4 py-2 text-left text-lg text-black border-b border-black bg-cd-row-blue">
              {t.landing.rows.about}
            </div>
            <div className="px-4 py-3 space-y-3 leading-relaxed text-black text-base">
              {t.landing.about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          {/* RIGHT column: hero video + accordion rows */}
          <div className="order-1 lg:order-none">
            <video
              ref={videoRef}
              poster="/title-poster.jpg"
              muted
              playsInline
              preload="metadata"
              className="block w-full aspect-video border-b border-black"
              aria-label={t.landing.subtitle}
              onMouseEnter={!reducedMotion && isDesktop ? () => { isHovering.current = true; videoRef.current?.play().catch(() => {}); } : undefined}
              onMouseLeave={!reducedMotion && isDesktop ? () => { isHovering.current = false; const v = videoRef.current; if (v) { v.pause(); v.currentTime = 0; } } : undefined}
            >
              <source src="/title.mp4" type="video/mp4" />
              <source src="/title.webm" type="video/webm" />
            </video>

            {/* Für Vermieter — calculator toggle */}
            <button
              className="row-label w-full px-4 py-2 text-left text-lg text-black border-b border-black cursor-pointer bg-cd-row-yellow"
              onClick={() => setCalcOpen(o => !o)}
            >
              {t.landing.rows.landlords}
            </button>
            <AnimatePresence initial={false}>
              {calcOpen && (
                <motion.div
                  key="calc-body"
                  variants={expandVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="overflow-hidden"
                >
                  <div className="border-b border-black">
                    <div className="flex items-center justify-center gap-3 px-4 py-3 border-b border-black bg-white">
                      <span className="text-black text-base">{t.landing.calc.rentLabel}</span>
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          min={0}
                          value={rent}
                          onChange={e => setRent(Math.max(0, Number(e.target.value)))}
                          className="w-20 border border-black px-2 py-1 text-right text-black text-base focus:outline-none"
                        />
                        <span className="text-black text-base">€</span>
                      </div>
                    </div>
                    <div className="bg-[#1a1a1a] text-white text-center px-4 py-4 space-y-3">
                      <div>
                        <div className="text-base">{t.landing.calc.perHour}</div>
                        <div className="text-4xl mt-1">{formatter.format(perHour)} €</div>
                      </div>
                      <div>
                        <div className="text-base">{t.landing.calc.occ25}</div>
                        <div className="text-4xl mt-1">{formatter.format(monthly25)} €</div>
                      </div>
                      <div>
                        <div className="text-base">{t.landing.calc.occ50}</div>
                        <div className="text-4xl mt-1">{formatter.format(monthly50)} €</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Für Jeden — time page */}
            <Link href="/time" className="row-label block w-full px-4 py-2 text-left text-lg text-black border-b border-black bg-cd-row-green">
              {t.landing.rows.everyone}
            </Link>

            {/* Für Städte — mailto */}
            <a
              href="mailto:alexander@groiss.com?subject=Kontakt%20(St%C3%A4dte)"
              className="row-label block w-full px-4 py-2 text-left text-lg text-black border-b border-black bg-cd-row-blue"
            >
              {t.landing.rows.cities}
            </a>
          </div>
        </div>

        {/* "Finde einen Raum" — full width on mobile, inset on desktop */}
        <Link href="/time">
          <div className="wordmark-text w-full bg-black py-0 text-center text-white text-xl font-bold cursor-pointer border-b border-black">
            {t.landing.findSpaceBar}
          </div>
        </Link>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between lg:justify-center lg:gap-8 px-4 py-3">
          <LanguageChooser />
          <span className="text-xs text-gray-400">© Current Dynamics, 2026</span>
        </div>

      </div>
    </div>
  );
}
