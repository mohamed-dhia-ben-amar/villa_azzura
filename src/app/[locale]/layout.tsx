import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { restaurant, siteUrl } from "@/data/restaurant";
import { routing } from "@/i18n/routing";
import "../globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-cormorant",
});
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const notoArabic = localFont({
  src: "../../fonts/noto-sans-arabic.woff2",
  weight: "400 500",
  variable: "--font-noto-arabic",
  declarations: [{ prop: "unicode-range", value: "U+0600-06FF" }],
  // Fetched only when Arabic text is on the page; Latin falls through to the brand fonts.
  preload: false,
  adjustFontFallback: false,
});

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export const viewport: Viewport = { themeColor: "#0A2F52", viewportFit: "cover" };

const ogLocale = { fr: "fr_TN", en: "en_US", ar: "ar_TN" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  const images = [{ url: "/images/branding/share.jpg", width: 1200, height: 630, alt: restaurant.name }];

  return {
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    title: t("title"),
    description: t("description"),
    // Omitted until the domain is known, so pages never declare localhost as canonical.
    alternates: siteUrl
      ? {
          canonical: `/${locale}`,
          languages: {
            ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}`])),
            "x-default": `/${routing.defaultLocale}`,
          },
        }
      : undefined,
    openGraph: {
      type: "website",
      siteName: restaurant.name,
      title: t("title"),
      description: t("description"),
      url: `/${locale}`,
      locale: ogLocale[locale],
      images,
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("nav");

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${cormorant.variable} ${dmSans.variable} ${notoArabic.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <a
          href="#main"
          className="fixed start-4 top-4 z-50 -translate-y-24 bg-white px-5 py-3 text-navy focus:translate-y-0"
        >
          {t("skip")}
        </a>
        <NextIntlClientProvider messages={null}>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
