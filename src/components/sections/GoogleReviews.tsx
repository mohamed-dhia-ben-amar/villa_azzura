import { useTranslations } from "next-intl";
import { restaurant } from "@/data/restaurant";
import { ButtonLink } from "../ui/Button";

/** A navy doorway in a pale wall, opening into the footer below. */
export function GoogleReviews() {
  const t = useTranslations("reviews");
  return (
    <section id="reviews" data-reveal="" className="overflow-clip bg-mist px-gutter pt-section">
      <div className="relative mx-auto max-w-[46rem]">
        <div
          aria-hidden="true"
          className="doorway-line arch absolute -inset-x-2.5 -top-2.5 bottom-0 border border-b-0 border-navy/40 lg:-inset-x-4 lg:-top-4"
        />
        <div className="arch on-navy relative bg-navy px-7 pt-[38%] pb-16 text-center text-white sm:px-20 sm:pt-52 lg:pb-20">
          <h2 className="text-section">{t("title")}</h2>
          <p className="mx-auto mt-6 max-w-[26rem] text-mist">{t("text")}</p>
          <ButtonLink href={restaurant.googleReviewUrl} external tone="light" className="mt-9">
            {t("cta")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
