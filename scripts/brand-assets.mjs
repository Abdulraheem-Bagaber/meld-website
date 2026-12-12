/**
 * Regenerates every raster and vector brand asset from src/config.
 *
 *   npx playwright install chromium   (once)
 *   npm run brand:assets
 *
 * Chromium draws the images because Arabic needs real text shaping, which
 * next/og (satori) does not do.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { brand } from "../src/config/brand.ts";
import { mark, wordmarkArabic, wordmarkLatin } from "../src/config/logo.ts";
import { ar } from "../src/content/ar.ts";
import { en } from "../src/content/en.ts";

const root = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const { plaster, oud, firuz } = brand.colors;

const shape = (s, line, dots) =>
  `<g fill="none" stroke="${line}" stroke-width="${s.stroke}">${s.lines.map((d) => `<path d="${d}"/>`).join("")}</g>` +
  `<g fill="${line}">${s.fills.map((d) => `<path d="${d}"/>`).join("")}</g>` +
  `<g fill="${dots}">${s.dots.map((d) => `<path d="${d}"/>`).join("")}</g>`;

const svg = (s, line, dots, attrs = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${s.viewBox}" ${attrs}>${shape(s, line, dots)}</svg>`;

/** The mark on a dark tile, so it reads on light and dark browser chrome alike. */
const tile = (box, radius) => {
  const [x, y, size] = box;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${size} ${size}"><rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${radius}" fill="${oud}"/>${shape(mark, plaster, firuz)}</svg>`;
};

const favicon = tile([-29, -8, 252], 36);
const appIcon = tile([-73, -52, 340], 0);

const font = async (file) => `data:font/woff2;base64,${(await readFile(root(file))).toString("base64")}`;

const ogPage = async (locale, t) => {
  const rtl = locale === "ar";
  return `<!doctype html><html lang="${locale}" dir="${rtl ? "rtl" : "ltr"}"><meta charset="utf-8"><style>
    @font-face{font-family:Flare;font-weight:400 700;src:url(${await font("src/fonts/commissioner-flare.woff2")})}
    @font-face{font-family:Zain;font-weight:700;src:url(${await font("public/fonts/zain-bold-v1.woff2")})}
    *{margin:0;box-sizing:border-box}
    body{width:1200px;height:630px;background:${plaster};color:${oud};padding:64px;display:flex;flex-direction:column;justify-content:space-between}
    header{display:flex;justify-content:space-between;align-items:flex-start;gap:56px}
    h1{font:${rtl ? "700 84px/1.22 Zain" : "600 76px/1.06 Flare"};letter-spacing:${rtl ? "0" : "-.022em"};max-width:${rtl ? "820px" : "800px"};text-wrap:balance}
    .name{height:54px;flex:none;margin-top:12px}
    .word{width:100%;display:block;height:auto}
  </style><body><header><h1>${t.hero.title}</h1>${rtl ? "" : svg(wordmarkLatin, oud, firuz, 'class="name"')}</header>
  ${svg({ ...wordmarkArabic, viewBox: "156 8 1186 428" }, oud, firuz, 'class="word" style="width:760px;align-self:flex-end"')}</body></html>`;
};

/** A one-image .ico that wraps a PNG. */
const ico = (png, size) => {
  const head = Buffer.alloc(22);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(1, 4);
  head.writeUInt8(size, 6);
  head.writeUInt8(size, 7);
  head.writeUInt16LE(1, 10);
  head.writeUInt16LE(32, 12);
  head.writeUInt32LE(png.length, 14);
  head.writeUInt32LE(22, 18);
  return Buffer.concat([head, png]);
};

await mkdir(root("public/og"), { recursive: true });
const browser = await chromium.launch();

const shoot = async (html, width, height) => {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ omitBackground: true });
  await page.close();
  return png;
};
const raster = (source, size) =>
  shoot(`<style>*{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${source}`, size, size);

const small = await raster(favicon, 48);
await writeFile(root("public/icon.svg"), favicon);
await writeFile(root("public/icon-48.png"), small);
await writeFile(root("public/favicon.ico"), ico(small, 48));
await writeFile(root("public/icon-512.png"), await raster(appIcon, 512));
await writeFile(root("public/apple-icon.png"), await raster(appIcon, 180));
for (const [locale, t] of [["en", en], ["ar", ar]]) {
  await writeFile(root(`public/og/${locale}.png`), await shoot(await ogPage(locale, t), 1200, 630));
}

await browser.close();
console.log("Brand assets written to public/");
