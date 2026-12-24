"use client";

import { useEffect } from "react";

/**
 * Plays each `[data-reveal]` element once, when it comes into view.
 *
 * Elements are visible by default. Only those still below the fold are set to "wait", so nothing
 * is ever hidden without JavaScript, with reduced motion, or in content already on screen.
 * The effects themselves are in globals.css.
 */
export function Reveals() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.reveal = "play";
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -18% 0px" },
    );

    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const below = elements.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.82);
    for (const el of below) {
      el.dataset.reveal = "wait";
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return null;
}
