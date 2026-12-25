import { useLocale, useTranslations } from "next-intl";
import { hoursDisplay, restaurant } from "@/data/restaurant";
import { NewTabHint } from "../ui/Button";
import { Ltr } from "../ui/Ltr";
import { Container } from "../ui/Container";
import { Logo } from "../ui/Logo";
import { sectionIds } from "./Header";
import { LanguageSwitcher } from "./LanguageSwitcher";

const link = "inline-block min-w-11 py-2 decoration-gold underline-offset-6 hover:underline";

export function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <footer className="on-navy bg-navy text-white">
      <Container className="pt-16 pb-24 lg:pt-24">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr] lg:gap-20">
          <div>
            <Logo variant="full" className="w-[11.6rem] max-w-full lg:w-[14.15rem]" />
            <p className="mt-7 max-w-xs text-mist">{t("footer.description")}</p>
          </div>
          <nav aria-label={t("footer.nav")}>
            <ul>
              {sectionIds.map((id) => (
                <li key={id}>
                  <a href={`/${locale}#${id}`} className={link}>
                    {t(`nav.${id}`)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <address className="not-italic">
              <a href={`tel:${restaurant.phone}`} className={link}>
                <Ltr>{restaurant.phoneDisplay}</Ltr>
              </a>
              <p className="py-1.5">
                <Ltr>{restaurant.address.street}</Ltr>
                <br />
                <Ltr>{restaurant.address.postalCode}</Ltr>
                {locale === "ar" ? "، " : ", "}
                {t("location.country")}
              </p>
            </address>
            <p className="py-1.5">
              {t("location.everyDay")}
              <br />
              <Ltr>{hoursDisplay}</Ltr>
            </p>
            <a
              href={restaurant.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${link} me-6`}
            >
              {t("footer.maps")}
              <NewTabHint />
            </a>
            <a href={restaurant.instagramUrl} target="_blank" rel="noopener noreferrer" className={link}>
              {t("footer.instagram")}
              <NewTabHint />
            </a>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-6">
          <p className="text-[0.95rem] text-mist">
            © {restaurant.name}. {t("footer.rights")}
          </p>
          <LanguageSwitcher locale={locale} label={t("nav.language")} full />
        </div>
      </Container>
    </footer>
  );
}
