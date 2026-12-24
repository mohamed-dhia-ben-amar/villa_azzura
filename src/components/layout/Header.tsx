import { useLocale, useTranslations } from "next-intl";
import { restaurant } from "@/data/restaurant";
import { HeaderBar } from "./HeaderBar";

export const sectionIds = ["house", "location", "gallery", "contact", "reviews"] as const;

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  return (
    <HeaderBar
      locale={locale}
      links={sectionIds.map((id) => ({ id, label: t(id) }))}
      phone={restaurant.phone}
      phoneDisplay={restaurant.phoneDisplay}
      labels={{
        nav: t("label"),
        home: t("home"),
        call: t("call"),
        open: t("openMenu"),
        close: t("closeMenu"),
        language: t("language"),
      }}
    />
  );
}
