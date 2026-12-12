"use client";

import type { Locale } from "@/content";

/** Switches language and keeps the visitor at the same section. */
export function LanguageLink({ locale, label, className }: { locale: Locale; label: string; className?: string }) {
  const other: Locale = locale === "en" ? "ar" : "en";
  return (
    <a
      href={`/${other}`}
      hrefLang={other}
      lang={other}
      className={className}
      onClick={(event) => {
        event.currentTarget.href = `/${other}${window.location.hash}`;
      }}
    >
      {label}
    </a>
  );
}
