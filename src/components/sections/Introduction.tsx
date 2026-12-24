import { useTranslations } from "next-intl";
import Image from "next/image";
import { Container } from "../ui/Container";

export function Introduction() {
  const t = useTranslations("intro");
  return (
    <section id="house" className="pt-section pb-section md:pt-44 lg:pt-52">
      <Container className="grid gap-x-10 gap-y-12 md:grid-cols-12 lg:gap-y-20">
        <div className="md:col-span-7">
          <h2 className="max-w-[13ch] text-section">{t("title")}</h2>
        </div>
        <div className="md:col-span-5 md:self-end lg:col-span-4 lg:col-start-9">
          <p className="max-w-[34rem]">{t("text")}</p>
        </div>
        <div className="md:col-span-8">
          <div
            data-reveal=""
            className="reveal-photo relative aspect-[4/3] overflow-hidden bg-mist lg:aspect-[16/10]"
          >
            <Image
              src="/images/gallery/web/breakfast.webp"
              alt={t("breakfastAlt")}
              fill
              sizes="(min-width: 1360px) 830px, (min-width: 768px) 62vw, 92vw"
              className="object-cover object-[50%_40%]"
            />
          </div>
        </div>
        <div className="ms-auto w-3/5 md:col-span-4 md:ms-0 md:w-full md:self-end">
          <div
            data-reveal=""
            className="reveal-photo from-below relative aspect-[4/5] overflow-hidden bg-mist"
          >
            <Image
              src="/images/gallery/web/crepe.webp"
              alt={t("dessertAlt")}
              fill
              sizes="(min-width: 1024px) 520px, 75vw"
              className="object-cover object-[55%_50%]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
