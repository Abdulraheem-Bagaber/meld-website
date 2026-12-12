import type { Metadata } from "next";
import { Wordmark } from "@/components/brand/logo";
import { buttonClass } from "@/components/ui/button";
import { brand } from "@/config/brand";
import { dirOf, getDictionary, locales } from "@/content";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: `404 | ${brand.name.en}`,
  robots: { index: false },
};

/** Unmatched URLs have no language, so the page speaks both. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <main className="shell grid min-h-dvh content-center gap-16 py-16 md:grid-cols-2">
          {locales.map((locale) => {
            const t = getDictionary(locale).notFound;
            return (
              <section key={locale} lang={locale} dir={dirOf(locale)} className="font-sans">
                <Wordmark locale={locale} className="h-14 w-auto" />
                <h1 className="type-heading mt-10">{t.title}</h1>
                <p className="mt-2 text-stone">{t.text}</p>
                <a href={`/${locale}`} className={buttonClass("dark", "mt-7")}>
                  {t.back}
                </a>
              </section>
            );
          })}
        </main>
      </body>
    </html>
  );
}
