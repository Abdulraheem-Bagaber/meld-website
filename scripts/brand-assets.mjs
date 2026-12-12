/**
 * Regenerates the icons from src/config, and the social images from the real
 * hero, so they never drift apart.
 *
 *   npx playwright install chromium   (once)
 *   npm run dev                       (in another terminal)
 *   npm run brand:assets
 */
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { brand } from "../src/config/brand.ts";
import { mark } from "../src/config/logo.ts";

const root = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const { plaster, oud, firuz } = brand.colors;

const shape = (s, line, dots) =>
  `<g fill="none" stroke="${line}" stroke-width="${s.stroke}">${s.lines.map((d) => `<path d="${d}"/>`).join("")}</g>` +
  `<g fill="${line}">${s.fills.map((d) => `<path d="${d}"/>`).join("")}</g>` +
  `<g fill="${dots}">${s.dots.map((d) => `<path d="${d}"/>`).join("")}</g>`;

/** The mark on a dark tile, so it reads on light and dark browser chrome alike. */
const tile = (box, radius) => {
  const [x, y, size] = box;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${size} ${size}"><rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${radius}" fill="${oud}"/>${shape(mark, plaster, firuz)}</svg>`;
};

const favicon = tile([-29, -8, 252], 36);
const appIcon = tile([-73, -52, 340], 0);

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
const site = process.env.SITE ?? "http://localhost:3000";
for (const locale of ["en", "ar"]) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
  await page.goto(`${site}/${locale}`, { waitUntil: "networkidle" }).catch(() => {
    throw new Error(`The site must be running at ${site} to draw the social images. Start it with "npm run dev".`);
  });
  await page.addStyleTag({
    content: `header, nextjs-portal { display: none !important }
      .hero { height: 630px; grid-template-columns: 1fr 630px !important }
      .hero-text { padding-inline: 56px 24px !important }
      .hero-text > div { display: none }
      .hero h1 { font-size: 62px }
      .hero-text p { font-size: 24px }`,
  });
  await writeFile(root(`public/og/${locale}.png`), await page.screenshot());
  await page.close();
}

await browser.close();
console.log("Brand assets written to public/");
