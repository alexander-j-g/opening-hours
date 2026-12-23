import type { LandingContent } from "@/lib/landing-content";

/** The "missing market" chart from the pitch deck. Phones get fewer, larger labels. */
export default function MissingMarketChart({ chart }: { chart: LandingContent["chart"] }) {
  return (
    <>
      <Chart chart={chart} />
      <Chart chart={chart} compact />
    </>
  );
}

function Chart({ chart, compact = false }: { chart: LandingContent["chart"]; compact?: boolean }) {
  const box = compact ? { x: 272, y: 206, width: 152, height: 28 } : { x: 274, y: 209, width: 94, height: 18 };
  return (
    <svg className={`oh-chart ${compact ? "is-compact" : ""}`} viewBox={compact ? "44 0 602 272" : "0 0 650 292"} role="img" aria-label={chart.title}>
      <polygon points="50,80 478.9,80 50,232" fillOpacity="0.09" />
      <g fill="none" stroke="currentColor">
        <path d="M50 240V20M50 240H634" strokeWidth="0.75" />
        <path d="M50 80H620M50 232L620 30" strokeWidth="2" />
        <path d="M50 200H620" strokeWidth="1.5" strokeDasharray="5 3" />
        <path d="M66 88V189" />
      </g>
      <path d="M50 14l-3.5 7h7zM641 240l-7-3.5v7zM66 196l-4-8h8z" />
      <circle cx="478.9" cy="80" r="3.5" />
      <circle cx="140.3" cy="200" r="3.5" />
      {!compact && <text x="58" y="22" className="is-quiet">{chart.perBooking}</text>}
      <text x="80" y="71">{chart.fixedEffort}</text>
      <text x="572" y="30" textAnchor="end">{chart.income}</text>
      <text x="180" y="134" textAnchor="middle" fontWeight="bold">{chart.missing}</text>
      {!compact && <text x="180" y="151" textAnchor="middle" className="is-quiet">{chart.missingNote}</text>}
      <text x="552" y="130" textAnchor="middle" fontWeight="bold">{chart.today}</text>
      {!compact && <text x="552" y="147" textAnchor="middle" className="is-quiet">{chart.todayNote}</text>}
      <text x={box.x - 6} y={box.y + box.height * 0.74} textAnchor="end">{chart.effortWith}</text>
      <rect {...box} />
      <text x={box.x + box.width / 2} y={box.y + box.height * 0.74} textAnchor="middle" className="is-inverted">Opening Hours</text>
      {chart.lengths.map((label, i) => (
        <text key={label} x={140 + i * 113} y={compact ? 264 : 258} textAnchor="middle" className="is-quiet">{label}</text>
      ))}
      {!compact && <text x="641" y="280" textAnchor="end" className="is-quiet">{chart.axis}</text>}
    </svg>
  );
}
