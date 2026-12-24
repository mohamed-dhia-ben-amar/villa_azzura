import { useLocale, useTranslations } from "next-intl";
import { gallery, galleryCategories } from "@/data/gallery";
import { Container } from "../ui/Container";
import { ImageCarousel, type Slide } from "../ui/ImageCarousel";

export function Gallery() {
  const t = useTranslations("gallery");
  const locale = useLocale();
  const slides: Slide[] = gallery.map((g) => ({ ...g, title: g.title[locale], alt: g.alt[locale] }));

  const categories = galleryCategories.filter((c) => gallery.some((g) => g.category === c));

  return (
    <section id="gallery" className="pt-[clamp(4.5rem,7vw,6.5rem)] pb-section">
      <Container>
        <h2 className="mb-8 text-section">{t("title")}</h2>
      </Container>
      <ImageCarousel
        slides={slides}
        filters={(["selection", ...categories] as const).map((id) => ({ id, label: t(id) }))}
        labels={{
          filter: t("filter"),
          carousel: t("carousel"),
          previous: t("previous"),
          next: t("next"),
          position: t.raw("position"),
        }}
      />
    </section>
  );
}
