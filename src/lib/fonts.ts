import localFont from "next/font/local";

/**
 * Commissioner (OFL) with its FLAR and VOLM axes fixed at 100, which gives the
 * strokes a pen-cut flare. Headlines only.
 */
export const flare = localFont({
  src: "../fonts/commissioner-flare.woff2",
  weight: "400 700",
  variable: "--font-flare",
  display: "swap",
  adjustFontFallback: "Arial",
});

/** The same family without the flare, for reading text. */
export const text = localFont({
  src: "../fonts/commissioner-text.woff2",
  weight: "400 700",
  variable: "--font-text",
  display: "swap",
  adjustFontFallback: "Arial",
});

/**
 * Zain (OFL), Arabic glyphs only. Latin always comes from Commissioner. The
 * @font-face rules are in globals.css and the files in public/fonts, because
 * next/font cannot preload a font for one locale and not the other. After
 * changing a file, change its version suffix: these URLs are cached for a year.
 */
export const arabicFontFiles = ["/fonts/zain-regular-v1.woff2", "/fonts/zain-bold-v1.woff2"];

export const fontVariables = `${flare.variable} ${text.variable}`;
