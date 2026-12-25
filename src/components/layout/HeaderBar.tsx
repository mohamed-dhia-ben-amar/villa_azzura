"use client";

import { Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "../ui/Logo";
import { Ltr } from "../ui/Ltr";
import { LanguageMenu } from "./LanguageMenu";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface Props {
  locale: string;
  links: { id: string; label: string }[];
  phone: string;
  phoneDisplay: string;
  labels: Record<"nav" | "home" | "call" | "open" | "close" | "language", string>;
}

export function HeaderBar({ locale, links, phone, phoneDisplay, labels }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const menu = useRef<HTMLDialogElement>(null);
  const home = `/${locale}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));

    // The menu is hidden from 1024px up, so do not leave it open behind the desktop layout.
    const desktop = matchMedia("(min-width: 64rem)");
    const closeMenu = () => menu.current?.close();
    desktop.addEventListener("change", closeMenu);

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
      desktop.removeEventListener("change", closeMenu);
    };
  }, []);

  // Bar sizes are in px so that very large text settings do not push the controls off a phone.
  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled ? "border-navy/15 bg-white text-navy" : "on-navy border-transparent text-white"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[85rem] items-center justify-between gap-2 px-gutter whitespace-nowrap transition-[height] sm:gap-6 duration-300 ${
          scrolled ? "h-[72px]" : "h-[72px] lg:h-26"
        }`}
      >
        <a href={`${home}#top`} aria-label={labels.home} className="shrink-0">
          <Logo className={`w-auto transition-[height] duration-300 ${scrolled ? "h-[52px]" : "h-[56px] lg:h-19"}`} />
        </a>

        <nav aria-label={labels.nav} className="hidden lg:block">
          <ul className="flex gap-5 xl:gap-8">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`${home}#${l.id}`}
                  aria-current={active === l.id ? "location" : undefined}
                  className="block border-b-2 border-transparent py-2 transition-colors duration-200 hover:border-current aria-[current]:border-gold"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex min-w-0 items-center gap-1 sm:gap-4 lg:gap-2 xl:gap-4">
          <div className="hidden sm:block">
            <LanguageSwitcher locale={locale} label={labels.language} />
          </div>
          <div className="me-1 shrink-0 sm:hidden">
            <LanguageMenu locale={locale} label={labels.language} />
          </div>
          {/* When space runs out, with very large text for example, the label wraps out of view and
              the phone icon stays. */}
          <a
            href={`tel:${phone}`}
            className={`flex h-[44px] min-w-[45px] flex-wrap justify-center gap-x-2.5 overflow-hidden px-[14px] font-medium leading-[44px] sm:px-4 transition-[background-color,color,box-shadow] duration-200 xl:px-5 ${
              scrolled
                ? "bg-navy text-white hover:shadow-[inset_0_-4px_0_var(--color-gold)]"
                : "bg-white text-navy hover:bg-gold"
            }`}
          >
            <Phone aria-hidden="true" size={17} strokeWidth={1.75} className="h-[44px] shrink-0" />
            <span>{labels.call}</span>
          </a>
          <button
            type="button"
            aria-label={labels.open}
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
            className="-me-2 grid size-[44px] shrink-0 place-items-center transition-opacity duration-200 hover:opacity-70 lg:hidden"
          >
            <Menu aria-hidden="true" strokeWidth={1.5} size={28} />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label={labels.nav}
        className="menu on-navy m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-navy text-white"
      >
        <div className="flex min-h-full flex-col px-gutter pb-8">
          <div className="flex h-18 items-center justify-between">
            <Logo className="h-14 w-auto" />
            <button
              type="button"
              aria-label={labels.close}
              onClick={() => menu.current?.close()}
              className="-me-2 grid size-11 place-items-center transition-colors duration-200 hover:text-gold"
            >
              <X aria-hidden="true" strokeWidth={1.5} size={28} />
            </button>
          </div>
          <nav aria-label={labels.nav} className="my-auto py-8">
            <ul>
              {links.map((l) => (
                <li key={l.id} className="border-b border-white/20">
                  <a
                    href={`${home}#${l.id}`}
                    onClick={() => menu.current?.close()}
                    className="block py-3.5 transition-colors duration-200 hover:text-gold font-display text-4xl leading-tight"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <LanguageSwitcher locale={locale} label={labels.language} full />
            <a
              href={`tel:${phone}`}
              className="inline-flex min-h-11 items-center gap-2.5 decoration-gold underline-offset-6 hover:underline"
            >
              <Phone aria-hidden="true" size={17} strokeWidth={1.75} className="text-gold" />
              <Ltr>{phoneDisplay}</Ltr>
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
