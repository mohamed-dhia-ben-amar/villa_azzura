"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Shown while scrolling up, so it never sits on what someone is reading on the way down, and at the
 * page end, where the footer leaves room for it. Hidden while the hero is on screen.
 */
export function BackToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const atEnd = y + window.innerHeight >= document.documentElement.scrollHeight - 24;
      const pastHero = y > window.innerHeight;
      // Small movements, such as a finger resting on the screen, do not count as a direction.
      if (!atEnd && pastHero && Math.abs(y - last) < 12) return;
      setVisible(atEnd || (pastHero && y < last));
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#top"
      aria-label={label}
      title={label}
      className={`fixed end-gutter bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-30 grid size-12 place-items-center border border-navy bg-white text-navy transition-[opacity,visibility,background-color] duration-200 hover:bg-gold ${
        visible ? "" : "invisible opacity-0"
      }`}
    >
      <ArrowUp aria-hidden="true" strokeWidth={1.5} />
    </a>
  );
}
