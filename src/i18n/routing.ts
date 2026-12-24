import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en", "ar"],
  defaultLocale: "fr",
  localePrefix: "always",
  // French is the default for everyone; visitors switch from the header.
  localeDetection: false,
  // Language links are declared in the page metadata and the sitemap. A second set would conflict.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
