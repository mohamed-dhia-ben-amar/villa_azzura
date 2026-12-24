import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/restaurant";
import { routing } from "@/i18n/routing";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const languages = {
    ...Object.fromEntries(routing.locales.map((l) => [l, `${siteUrl}/${l}`])),
    "x-default": `${siteUrl}/${routing.defaultLocale}`,
  };
  return routing.locales.map((l) => ({ url: `${siteUrl}/${l}`, alternates: { languages } }));
}
