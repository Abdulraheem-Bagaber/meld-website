/**
 * Single source of truth for brand facts.
 *
 * "Nasaq" is a provisional name. To rebrand, change this file and `logo.ts`,
 * then run `npm run brand:assets` to regenerate the icons and social images.
 * See README, "Changing the brand".
 *
 * Optional contact fields are `null` until they are real. The site hides
 * anything that is null, so nothing invented is ever published.
 */

type Localized = { en: string; ar: string };

type Brand = {
  name: Localized;
  tagline: Localized;
  copyrightYear: number;
  contact: {
    email: string | null;
    phone: string | null;
    location: Localized | null;
  };
  /** Add only profiles that exist, e.g. { label: "LinkedIn", href: "https://…" } */
  social: { label: string; href: string }[];
  /** Add only pages that exist, e.g. { label: { en: "Privacy", ar: "الخصوصية" }, href: "/privacy" } */
  legal: { label: Localized; href: string }[];
  colors: { plaster: string; oud: string; firuz: string };
};

export const brand: Brand = {
  name: { en: "Nasaq", ar: "نسق" },
  tagline: { en: "Intelligence, orchestrated.", ar: "ذكاءٌ على نسقٍ واحد." },
  copyrightYear: 2026,
  contact: { email: null, phone: null, location: null },
  social: [],
  legal: [],
  /** Mirrors the tokens in globals.css for places CSS cannot reach. */
  colors: { plaster: "#EFF3F2", oud: "#231A17", firuz: "#17B3AD" },
};

/** Public origin. Set NEXT_PUBLIC_SITE_URL in production. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");
