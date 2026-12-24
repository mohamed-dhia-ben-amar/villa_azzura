"use client";

import { useParams } from "next/navigation";
import { restaurant } from "@/data/restaurant";

// Kept here, not in messages/: this must render even when the rest of the page has failed.
const copy = {
  fr: {
    title: "La page n’a pas pu s’afficher",
    text: "Rechargez-la, ou appelez-nous :",
    retry: "Recharger la page",
  },
  en: { title: "The page couldn’t be displayed", text: "Reload it, or call us:", retry: "Reload the page" },
  ar: { title: "تعذّر عرض الصفحة", text: "أعد تحميلها أو اتصل بنا:", retry: "إعادة تحميل الصفحة" },
};

export default function ErrorPage() {
  const { locale } = useParams<{ locale: string }>();
  const t = copy[locale as keyof typeof copy] ?? copy.fr;
  return (
    <section className="on-navy flex min-h-[80svh] flex-col items-start justify-center gap-6 bg-navy px-edge pt-28 pb-16 text-white">
      <h1 className="text-section">{t.title}</h1>
      <p>
        {t.text}{" "}
        <a href={`tel:${restaurant.phone}`} className="underline decoration-gold underline-offset-6">
          <bdi dir="ltr">{restaurant.phoneDisplay}</bdi>
        </a>
      </p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="min-h-13 bg-white px-7 font-medium text-navy transition-colors duration-200 hover:bg-gold"
      >
        {t.retry}
      </button>
    </section>
  );
}
