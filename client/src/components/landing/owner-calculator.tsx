import { useEffect, useRef, useState } from "react";
import type { LandingContent } from "@/lib/landing-content";
import { ownerPayout } from "@/lib/site";
import GlassDoor from "./glass-door";

const MAX_RENT = 100_000;
const MIN_DAYS = 1;
const MAX_DAYS = 20;

/** Counts from the previous value to the new one, so a change is visible. */
function useCountUp(target: number) {
  const [value, setValue] = useState(target);
  const current = useRef(target);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      current.current = target;
      setValue(target);
      return;
    }
    const from = current.current;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / 350, 1);
      current.current = t === 1 ? target : from + (target - from) * (1 - (1 - t) ** 3);
      setValue(current.current);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return value;
}

export default function OwnerCalculator({ owners, locale }: { owners: LandingContent["owners"]; locale: string }) {
  const [rent, setRent] = useState(2000);
  const [days, setDays] = useState(4);
  const [editing, setEditing] = useState<string | null>(null);

  const payout = ownerPayout(rent, days);
  const perMonth = useCountUp(payout.perMonth);
  const whole = new Intl.NumberFormat(locale, { maximumFractionDigits: 0, useGrouping: "always" });
  const money = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: "always" });
  const symbolFirst = locale === "en-GB";
  const euro = (n: number) => (symbolFirst ? `€${money.format(n)}` : `${money.format(n)} €`);

  const field = editing ?? whole.format(rent);

  return (
    <div className="oh-owners">
      <div className="oh-calc">
        <h3 className="oh-strip is-yellow">{owners.calcTitle}</h3>
        <label className="oh-strip is-white">
          <span>{owners.rent}</span>
          <span className="oh-rent">
            {symbolFirst && "€"}
            <input
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={field}
              size={Math.max(field.length, 2)}
              onFocus={e => {
                setEditing(String(rent || ""));
                const input = e.target;
                requestAnimationFrame(() => input.select());
              }}
              onChange={e => {
                // Whole euros only, so "2.000", "2,000" and "2 000" all mean two thousand.
                const digits = e.target.value.replace(/\D/g, "").slice(0, 6);
                setEditing(digits);
                setRent(Math.min(Number(digits), MAX_RENT));
              }}
              onBlur={() => setEditing(null)}
            />
            {!symbolFirst && " €"}
          </span>
        </label>
        <label className="oh-strip is-white oh-days">
          <span>{owners.days}</span>
          <input type="range" min={MIN_DAYS} max={MAX_DAYS} value={days} onChange={e => setDays(Number(e.target.value))} />
          <output className="oh-num">{days}</output>
        </label>
        <dl className="oh-results">
          <div className="oh-strip is-black"><dt>{owners.perHour}</dt><dd>{euro(payout.perHour)}</dd></div>
          <div className="oh-strip is-black"><dt>{owners.perDay}</dt><dd>{euro(payout.perDay)}</dd></div>
          <div className="oh-strip is-black is-total"><dt>{owners.perMonth}</dt><dd>{euro(perMonth)}</dd></div>
        </dl>
        <p className="oh-note">{owners.note}</p>
      </div>
      <GlassDoor progress={(days - MIN_DAYS) / (MAX_DAYS - MIN_DAYS)} />
    </div>
  );
}
