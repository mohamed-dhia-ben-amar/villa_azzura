import type { Metadata } from "next";
import { useLocale, useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { robots: { index: false }, alternates: null };

/** Exported as /fr/404.html and so on. Cloudflare serves the nearest one for unknown addresses. */
export default function NotFoundPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale(use(params).locale as "fr" | "en" | "ar");
  const t = useTranslations("notFound");
  const locale = useLocale();
  return (
    <section className="on-navy bg-navy text-white">
      <Container className="flex min-h-[80svh] flex-col items-start justify-center gap-6 pt-28 pb-16">
        <h1 className="text-section">{t("title")}</h1>
        <p>{t("text")}</p>
        <ButtonLink href={`/${locale}`} tone="light">
          {t("back")}
        </ButtonLink>
      </Container>
    </section>
  );
}
