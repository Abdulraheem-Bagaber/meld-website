import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/brand";
import { locales } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: `${siteUrl}/en`, ar: `${siteUrl}/ar`, "x-default": `${siteUrl}/en` };
  return locales.map((locale) => ({ url: `${siteUrl}/${locale}`, alternates: { languages } }));
}
