import { useLocale, useTranslations } from "next-intl";
import { hoursDisplay, mapEmbedUrl, restaurant } from "@/data/restaurant";
import { ButtonLink } from "../ui/Button";
import { Ltr } from "../ui/Ltr";

export function Location() {
  const t = useTranslations("location");
  const locale = useLocale();
  return (
    <section id="location" className="grid bg-mist lg:grid-cols-[5fr_7fr]">
      <div className="px-gutter py-section lg:ps-edge lg:pe-14">
        <h2 className="text-section">{t("title")}</h2>
        <dl className="mt-10 space-y-7">
          <div>
            <dt>{t("address")}</dt>
            <dd className="font-display text-statement leading-tight">
              <Ltr className="numerals">{restaurant.address.street}</Ltr>
              <br />
              <Ltr className="numerals">{restaurant.address.postalCode}</Ltr>
              {locale === "ar" ? "، " : ", "}
              {t("country")}
            </dd>
          </div>
          <div className="border-t border-navy/25 pt-6">
            <dt>{t("hours")}</dt>
            <dd className="font-display text-statement leading-tight">
              {t("everyDay")}
              <br />
              <Ltr className="numerals">{hoursDisplay}</Ltr>
            </dd>
          </div>
        </dl>
        <ButtonLink href={restaurant.googleMapsUrl} external className="mt-10">
          {t("directions")}
        </ButtonLink>
      </div>
      <iframe
        src={mapEmbedUrl(locale)}
        title={t("mapTitle")}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="h-[26rem] w-full border-0 lg:h-full lg:min-h-[42rem]"
      />
    </section>
  );
}
