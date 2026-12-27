/**
 * Facts that appear on the landing page and the legal pages.
 * Change them here, not in the components.
 */
export const SITE = {
  operator: "Alexander Groiss",
  email: "hello@opening-hours.eu",
  /** Business address for the Impressum, e.g. "Musterstraße 1/2, 1040 Wien". Must be set before publishing. */
  address: "",
  /** Second direct contact channel for the Impressum. Optional; the page also has contact forms. */
  phone: "",
  /** Company that hosts the server and the database, with country. Must be set before publishing. */
  hosting: "",

  /** Shop and restaurant spaces on offer in Vienna: "active_unique" in landlord-pipeline/out/summary.json */
  spacesForRent: 1106,
  spacesForRentDate: "2026-12-23",

  /** The first pop-up. After this day the section switches from invitation to follow-up. */
  popupDate: "2027-01-17",
};

/** Pricing model (business plan, Nov 2026): monthly rent × 4 ÷ 720 h, minus 10 % commission. */
export const PRICING = {
  rentMultiplier: 4,
  hoursPerMonth: 720,
  ownerCommission: 0.1,
  hoursPerDay: 12,
};

export function ownerPayout(monthlyRent: number, daysPerMonth: number) {
  const perHour =
    ((monthlyRent * PRICING.rentMultiplier) / PRICING.hoursPerMonth) * (1 - PRICING.ownerCommission);
  const perDay = perHour * PRICING.hoursPerDay;
  return { perHour, perDay, perMonth: perDay * daysPerMonth };
}
