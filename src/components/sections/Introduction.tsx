import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { gallery, type GalleryCategory } from "@/data/gallery";
import { Container } from "../ui/Container";

/**
 * The day at the villa as an arcade: the wall darkens from morning white to night navy, and the
 * arches grow with it. Each arch opens its gallery category. `photo` is a file in gallery/web.
 */
const arcade: { category: GalleryCategory; photo: string; focus: string; wall: string; height: string }[] = [
  {
    category: "breakfast",
    photo: "breakfast",
    focus: "8% 50%",
    wall: "bg-white",
    height: "h-[60vw] md:h-[clamp(17rem,31vw,29rem)]",
  },
  {
    category: "main-dishes",
    photo: "crevettes_pannes",
    focus: "46% 50%",
    wall: "bg-mist",
    height: "h-[66vw] md:h-[clamp(19rem,35vw,33rem)]",
  },
  {
    category: "desserts",
    photo: "cheescake",
    focus: "42% 50%",
    wall: "bg-sky",
    height: "h-[60vw] md:h-[clamp(21rem,39vw,37rem)]",
  },
  {
    category: "drinks",
    photo: "the",
    focus: "50% 50%",
    wall: "on-navy bg-navy text-white",
    height: "h-[66vw] md:h-[clamp(23rem,43vw,41rem)]",
  },
];

export function Introduction() {
  const t = useTranslations("intro");
  const g = useTranslations("gallery");
  const locale = useLocale();
  return (
    <section id="house" className="pt-section md:pt-44 lg:pt-52">
      <Container className="grid gap-x-10 gap-y-8 pb-14 md:grid-cols-12 lg:pb-20">
        <h2 className="text-hero md:col-span-8">{t("title")}</h2>
        <p className="max-w-[34rem] md:col-span-4 md:self-end">{t("text")}</p>
      </Container>

      <ul data-reveal="" className="arcade grid grid-cols-2 md:grid-cols-4">
        {arcade.map(({ category, photo, focus, wall, height }) => {
          const image = gallery.find((i) => i.src.endsWith(`/${photo}.webp`));
          return (
            <li key={category} className={`flex overflow-clip ${wall}`}>
              <a
                href={`#${category}`}
                className="group flex w-full flex-col justify-end px-[7%] pt-10 focus-visible:-outline-offset-4 md:pt-14"
              >
                <span className="mb-5 text-center font-display text-[clamp(1.5rem,2.5vw,2.4rem)] leading-tight decoration-1 underline-offset-8 group-hover:underline md:mb-7">
                  {g(category)}
                </span>
                <span className={`arcade-arch arch relative mx-auto block w-full max-w-[26rem] overflow-hidden bg-navy ${height}`}>
                  {image && (
                    <Image
                      src={image.src}
                      alt={image.alt[locale]}
                      fill
                      sizes="(min-width: 768px) 45vw, 80vw"
                      className="object-cover"
                      style={{ objectPosition: focus }}
                    />
                  )}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
