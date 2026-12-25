import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import type { ReactNode } from "react";
import { hoursDisplay, restaurant } from "@/data/restaurant";
import { NewTabHint } from "../ui/Button";
import { Ltr } from "../ui/Ltr";

export function Contact() {
  const t = useTranslations("contact");
  const l = useTranslations("location");
  const locale = useLocale();
  return (
    <section id="contact" className="on-navy grid grid-cols-1 bg-navy text-white md:grid-cols-[5fr_7fr]">
      <div
        data-reveal=""
        className="reveal-photo overflow-clip [--cover:var(--color-navy)] relative min-h-[26rem] lg:min-h-[48rem]"
      >
        <Image
          src="/images/gallery/web/mojito_blue.webp"
          alt={t("imageAlt")}
          fill
          sizes="(min-width: 768px) 60vw, 110vw"
          className="object-cover object-[48%_60%]"
        />
      </div>
      <div className="px-gutter py-section md:ps-10 lg:ps-20 lg:pe-edge">
        <h2 className="text-section">{t("title")}</h2>
        <p className="mt-6 max-w-[27rem] text-mist">{t("text")}</p>
        <p data-reveal="" className="mt-10">
          <span className="text-gold">{l("everyDay")}</span>
          <Ltr className="reveal-hours numerals block text-[min(clamp(3.4rem,7.4vw,7rem),17vw)] leading-none tracking-tight rtl:text-end">
            {hoursDisplay}
          </Ltr>
        </p>
        <ul className="mt-12 border-b border-white/20">
          <Action
            href={`tel:${restaurant.phone}`}
            label={t("call")}
            icon={<Phone aria-hidden="true" strokeWidth={1.5} />}
          >
            <Ltr className="numerals">{restaurant.phoneDisplay}</Ltr>
          </Action>
          <Action
            href={restaurant.googleMapsUrl}
            external
            label={t("directions")}
            icon={<MapPin aria-hidden="true" strokeWidth={1.5} />}
          >
            <Ltr className="numerals">{restaurant.address.street}</Ltr>
            {locale === "ar" ? "، " : ", "}
            <Ltr className="numerals">{restaurant.address.postalCode}</Ltr>
            {locale === "ar" ? "، " : ", "}
            {l("country")}
          </Action>
          <Action
            href={restaurant.instagramUrl}
            external
            label={t("follow")}
            icon={<ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="rtl:-scale-x-100" />}
          >
            <Ltr className="numerals">{restaurant.instagramHandle}</Ltr>
          </Action>
        </ul>
      </div>
    </section>
  );
}

function Action(props: {
  href: string;
  label: string;
  icon: ReactNode;
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <li className="border-t border-white/20">
      <a
        href={props.href}
        {...(props.external && { target: "_blank", rel: "noopener noreferrer" })}
        className="group flex items-center justify-between gap-6 py-5 transition-colors duration-200 hover:text-gold"
      >
        <span>
          <span className="block text-mist">{props.label}</span>
          <span className="block font-display text-[clamp(1.4rem,2vw,1.9rem)] leading-snug">
            {props.children}
          </span>
        </span>
        <span className="shrink-0 text-gold">{props.icon}</span>
        {props.external && <NewTabHint />}
      </a>
    </li>
  );
}
