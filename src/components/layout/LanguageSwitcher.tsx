"use client";

import type { MouseEvent } from "react";

export const languages = [
  { code: "fr", short: "FR", name: "Français" },
  { code: "en", short: "EN", name: "English" },
  { code: "ar", short: "عربي", name: "العربية" },
];

interface Props {
  locale: string;
  label: string;
  /** Show full language names instead of abbreviations. */
  full?: boolean;
}

/** Points the link at the section in the middle of the screen, or at the open gallery category. */
function keepSection(event: MouseEvent<HTMLAnchorElement>) {
  const middle = window.innerHeight / 2;
  const current = Array.from(document.querySelectorAll("main section[id]")).find((s) => {
    const { top, bottom } = s.getBoundingClientRect();
    return top <= middle && bottom > middle;
  });
  const { hash } = window.location;
  // A hash that matches no element is a gallery category, such as #desserts.
  const category = current?.id === "gallery" && hash && !document.getElementById(hash.slice(1));
  event.currentTarget.hash = category ? hash : current && current.id !== "top" ? current.id : "";
}

/** Full page links, so `lang`, `dir` and fonts all reload together. */
export function LanguageSwitcher({ locale, label, full }: Props) {
  return (
    <ul aria-label={label} className={`flex items-center ${full ? "flex-wrap gap-x-6" : "gap-1"}`}>
      {languages.map((l) => (
        <li key={l.code}>
          <a
            href={`/${l.code}`}
            hrefLang={l.code}
            lang={l.code}
            translate="no"
            onClick={keepSection}
            aria-current={l.code === locale ? "true" : undefined}
            className="grid min-h-11 min-w-11 place-items-center text-[0.95rem] underline-offset-8 decoration-2 hover:underline aria-[current]:underline aria-[current]:decoration-gold"
          >
            {full ? (
              l.name
            ) : (
              <span>
                {l.short}
                {/* Keeps the visible text inside the accessible name, for voice control. */}
                <span className="sr-only"> {l.name}</span>
              </span>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
