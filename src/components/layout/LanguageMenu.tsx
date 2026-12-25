"use client";

import { Globe } from "lucide-react";
import { useEffect, useRef } from "react";
import { LanguageSwitcher, languages } from "./LanguageSwitcher";

/** Compact language choice for phones, where the header has no room for the full list. */
export function LanguageMenu({ locale, label }: { locale: string; label: string }) {
  const root = useRef<HTMLDetailsElement>(null);
  const current = languages.find((l) => l.code === locale);

  // <details> opens and closes by itself. This adds what visitors expect from a menu.
  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) root.current.open = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !root.current?.open) return;
      root.current.open = false;
      root.current.querySelector("summary")?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <details ref={root} className="shrink-0">
      <summary className="flex h-[44px] min-w-[44px] cursor-pointer list-none items-center justify-center gap-1.5 text-[0.95rem] [&::-webkit-details-marker]:hidden">
        <Globe aria-hidden="true" size={19} strokeWidth={1.5} />
        <span aria-hidden="true">{current?.short}</span>
        <span className="sr-only">
          {label}, {current?.name}
        </span>
      </summary>
      <div className="on-navy absolute inset-x-0 top-full flex justify-center border-y border-white/20 bg-navy px-gutter py-2 text-white">
        <LanguageSwitcher locale={locale} label={label} full />
      </div>
    </details>
  );
}
