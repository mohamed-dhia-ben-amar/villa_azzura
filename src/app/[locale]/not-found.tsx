import { useLocale, useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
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
