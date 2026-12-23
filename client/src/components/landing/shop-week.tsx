import { useCallback, useEffect, useRef, useState } from "react";
import type { LandingContent } from "@/lib/landing-content";

const SCENES = ["beach", "cinema", "restaurant"] as const;
const START_DAY = 4; // Friday
const SHUTTER_MS = 320;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** An opening-hours sign beside a shop window. Choosing a day rolls the shutter down and up again. */
export default function ShopWeek({ week }: { week: LandingContent["week"] }) {
  const [active, setActive] = useState(START_DAY);
  const [shown, setShown] = useState(START_DAY); // the day whose scene is behind the shutter
  const [shutterDown, setShutterDown] = useState(false);
  const timer = useRef<number>();
  const touched = useRef(false);
  const root = useRef<HTMLDivElement>(null);

  const select = useCallback(
    (index: number) => {
      window.clearTimeout(timer.current);
      setActive(index);
      if (reducedMotion()) {
        setShown(index);
        setShutterDown(!week.days[index].scene);
        return;
      }
      setShutterDown(true);
      timer.current = window.setTimeout(() => {
        setShown(index);
        if (week.days[index].scene) setShutterDown(false);
      }, SHUTTER_MS + 60);
    },
    [week],
  );

  // Once, when the window first scrolls into view: closed on Monday, then open on Wednesday, Thursday, Friday.
  useEffect(() => {
    const el = root.current;
    if (!el || reducedMotion()) return;
    const timers: number[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (touched.current) return;
        [0, 2, 3, 4].forEach((day, i) => {
          timers.push(window.setTimeout(() => !touched.current && select(day), i * 1500));
        });
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      timers.forEach(window.clearTimeout);
      window.clearTimeout(timer.current);
    };
  }, [select]);

  const day = week.days[active];
  const scene = week.days[shown].scene;

  return (
    <div className="oh-week" ref={root}>
      <div className="oh-shop" role="img" aria-label={`${week.sceneAlt}: ${day.full}, ${day.use}`}>
        {SCENES.map(name => (
          <img
            key={name}
            src={`/landing/shop-${name}.webp`}
            alt=""
            width={1600}
            height={900}
            loading="lazy"
            className={scene === name || (!scene && name === "restaurant") ? "is-shown" : undefined}
          />
        ))}
        <div className={`oh-shutter ${shutterDown ? "is-down" : ""}`} aria-hidden="true">
          <img src="/landing/shop-shutter.webp" alt="" loading="lazy" />
        </div>
      </div>
      <ul className="oh-hours">
        {week.days.map((d, i) => (
          <li key={d.day}>
            <button
              type="button"
              aria-pressed={i === active}
              className={d.scene ? "is-open" : undefined}
              onClick={() => {
                touched.current = true;
                select(i);
              }}
            >
              <abbr title={d.full}>{d.day}</abbr>
              <span>{d.use}</span>
              <span className="oh-num">{d.hours}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
