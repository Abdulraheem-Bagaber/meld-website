import { ar } from "./ar";
import { en, type Dictionary } from "./en";

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

const dictionaries: Record<Locale, Dictionary> = { en, ar };

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);
export const getDictionary = (locale: Locale) => dictionaries[locale];
export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

export type { Dictionary };
