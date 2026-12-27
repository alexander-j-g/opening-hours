import { useEffect, useRef } from "react";

/** Frames 000–105.webp in public/landing/door: every second frame of the "singledoor/v2" render. */
const FRAMES = 106;
const SIZE = 720;
const frameUrl = (i: number) => `/landing/door/${String(i).padStart(3, "0")}.webp`;

/** Every frame once, coarse steps first, so the door can already move while the rest is loading. */
function loadingOrder(first: number, finestStep: number) {
  const order = new Set([first, 0, FRAMES - 1]);
  for (let step = 16; step >= finestStep; step /= 2) {
    for (let i = 0; i < FRAMES; i += step) order.add(i);
  }
  return Array.from(order);
}

/** The glass door turns and opens as `progress` goes from 0 to 1. */
export default function GlassDoor({ progress }: { progress: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const target = useRef(progress * (FRAMES - 1));
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    target.current = progress * (FRAMES - 1);
    wake.current();
  }, [progress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const jump = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const images: HTMLImageElement[] = [];
    let position = target.current;
    let drawn = -1;
    let frame = 0;
    let last = 0;
    let stopped = false;

    /** Draws the loaded frame closest to the current position. */
    const draw = () => {
      let best = -1;
      images.forEach((_, i) => {
        if (best < 0 || Math.abs(i - position) < Math.abs(best - position)) best = i;
      });
      if (best < 0 || best === drawn) return;
      context.clearRect(0, 0, SIZE, SIZE);
      context.drawImage(images[best], 0, 0, SIZE, SIZE);
      drawn = best;
    };

    /** Follows the slider with a little inertia, then stops until it moves again. */
    const tick = (now: number) => {
      const elapsed = Math.min(now - last, 50);
      last = now;
      const distance = target.current - position;
      position = jump || Math.abs(distance) < 0.3 ? target.current : position + distance * (1 - Math.exp(-elapsed / 110));
      draw();
      frame = position === target.current ? 0 : requestAnimationFrame(tick);
    };
    wake.current = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const load = async () => {
      const finestStep = window.innerWidth < 768 ? 2 : 1;
      const queue = loadingOrder(Math.round(target.current), finestStep);
      const worker = async () => {
        for (let i = queue.shift(); i !== undefined && !stopped; i = queue.shift()) {
          const image = new Image();
          image.src = frameUrl(i);
          try {
            await image.decode();
          } catch {
            continue; // a missing frame is skipped, the nearest one is shown instead
          }
          if (stopped) return;
          images[i] = image;
          if (!frame) draw();
        }
      };
      await Promise.all(Array.from({ length: 6 }, worker));
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        void load();
      },
      { rootMargin: "800px" },
    );
    observer.observe(canvas);

    return () => {
      stopped = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      wake.current = () => {};
    };
  }, []);

  return <canvas ref={canvasRef} className="oh-glass-door" width={SIZE} height={SIZE} aria-hidden="true" />;
}
