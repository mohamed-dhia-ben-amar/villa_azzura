import { useTranslations } from "next-intl";
import Image from "next/image";
import { ArchEchoes } from "../ui/ArchEchoes";
import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Container";

/** Swap this path to change the hero photo. A square or portrait image works best. */
const HERO_IMAGE = "/images/gallery/web/spaghetti_fruits_mer.webp";

export function Hero() {
  const t = useTranslations("hero");
  return (
    <section id="top" className="on-navy relative overflow-clip bg-navy text-white md:overflow-y-visible">
      <Container className="grid gap-x-10 pt-22 pb-14 md:grid-cols-12 md:grid-rows-[1fr_auto] md:pt-32 md:pb-0 lg:min-h-[min(100svh-4rem,58rem)]">
        <h1 className="relative z-10 max-w-[7.7em] hero-title text-hero md:col-span-6 md:self-end">{t("title")}</h1>

        {/* The arch from the logo, standing on the page below. */}
        <div className="relative mt-8 md:col-span-6 md:col-start-7 md:row-span-2 md:row-start-1 md:mt-0 md:-mb-16 md:self-end">
          <ArchEchoes
            className="-bottom-[100svh] md:bottom-16"
            tones={[
              "color-mix(in srgb, var(--color-navy) 90%, var(--color-sky))",
              "color-mix(in srgb, var(--color-navy) 79%, var(--color-sky))",
              "color-mix(in srgb, var(--color-navy) 66%, var(--color-sky))",
            ]}
          />
          <div
            aria-hidden="true"
            className="hero-outline arch absolute -inset-x-2.5 -top-2.5 bottom-0 border border-b-0 border-gold lg:-inset-x-4 lg:-top-4 md:bottom-16"
          />
          {/* Clips the arch while it rises, so it appears to come out of the page. */}
          <div className="overflow-clip">
            <div className="hero-frame arch relative h-[clamp(12.5rem,32svh,21rem)] overflow-hidden bg-navy md:h-[32rem] lg:h-[min(46rem,calc(100svh-9rem))]">
              <Image
                src={HERO_IMAGE}
                alt={t("imageAlt")}
                fill
                preload
                sizes="(min-width: 1360px) 616px, (min-width: 768px) 75vw, 92vw"
                className="object-cover object-[42%_50%]"
              />
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-6 md:col-span-6 md:mt-9 md:pb-16 lg:col-span-5">
          <p className="max-w-[27rem] text-mist">{t("text")}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 md:mt-8 gap-y-4">
            <ButtonLink href="#location" tone="light">
              {t("visit")}
            </ButtonLink>
            <a
              href="#gallery"
              className="py-2 underline decoration-gold decoration-1 underline-offset-8 transition-[text-decoration-thickness] hover:decoration-2"
            >
              {t("food")}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
