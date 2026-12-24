import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Contact } from "@/components/sections/Contact";
import { Gallery } from "@/components/sections/Gallery";
import { GoogleReviews } from "@/components/sections/GoogleReviews";
import { Hero } from "@/components/sections/Hero";
import { Introduction } from "@/components/sections/Introduction";
import { Location } from "@/components/sections/Location";
import { BackToTop } from "@/components/ui/BackToTop";
import { Reveals } from "@/components/ui/Reveals";
import { restaurant, siteUrl } from "@/data/restaurant";
import { routing } from "@/i18n/routing";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("meta");
  const nav = await getTranslations("nav");

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurant.name,
    description: t("description"),
    servesCuisine: "Mediterranean",
    telephone: restaurant.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: restaurant.address.street,
      postalCode: restaurant.address.postalCode,
      addressCountry: restaurant.address.countryCode,
    },
    geo: { "@type": "GeoCoordinates", ...restaurant.coordinates },
    hasMap: restaurant.googleMapsUrl,
    sameAs: [restaurant.instagramUrl],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      ...restaurant.openingHours,
    },
    ...(siteUrl && {
      url: `${siteUrl}/${locale}`,
      image: [
        "branding/share.jpg",
        "gallery/web/spaghetti_fruits_mer.webp",
        "gallery/web/breakfast.webp",
        "gallery/web/crepe.webp",
        "gallery/web/mojito_blue.webp",
      ].map((path) => `${siteUrl}/images/${path}`),
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Introduction />
      <Location />
      <Gallery />
      <Contact />
      <GoogleReviews />
      <Reveals />
      <BackToTop label={nav("toTop")} />
    </>
  );
}
