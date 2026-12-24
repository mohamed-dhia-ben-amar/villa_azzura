"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

/** Appears once the hero has left the screen. The footer leaves room for it at the page end. */
export function BackToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting));
    observer.observe(hero);
    return () => observer.disconnect();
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
