"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { type PointerEvent, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

export interface Slide {
  src: string;
  title: string;
  alt: string;
  category: string;
  shape: "wide" | "tall" | "small";
  focus?: string;
  featured?: boolean;
}

interface Props {
  slides: Slide[];
  filters: { id: string; label: string }[];
  labels: {
    filter: string;
    carousel: string;
    previous: string;
    next: string;
    /** Contains {current} and {total}. */
    position: string;
  };
}

const frames = {
  wide: {
    box: "w-[82vw] sm:w-[34rem] lg:w-[44rem]",
    photo: "h-[92vw] sm:h-[26rem] lg:h-[clamp(26rem,58svh,36rem)]",
    sizes: "(min-width: 1024px) 704px, (min-width: 640px) 544px, 110vw",
  },
  tall: {
    box: "w-[82vw] sm:w-[20rem] lg:w-[26rem]",
    photo: "h-[92vw] sm:h-[26rem] lg:h-[clamp(26rem,58svh,36rem)]",
    sizes: "(min-width: 1024px) 560px, (min-width: 640px) 440px, 100vw",
  },
  small: {
    box: "w-[82vw] sm:w-[17rem] lg:w-[22rem]",
    photo: "h-[92vw] sm:h-[18rem] lg:h-[clamp(18rem,41svh,25rem)]",
    sizes: "(min-width: 1024px) 400px, (min-width: 640px) 300px, 100vw",
  },
};

const SELECTION = "selection";

const arrow =
  "grid size-13 place-items-center border border-navy transition-colors duration-200 hover:bg-navy hover:text-white aria-disabled:border-navy/25 aria-disabled:text-navy/35 aria-disabled:hover:bg-transparent aria-disabled:cursor-default";

export function ImageCarousel({ slides, filters, labels }: Props) {
  const [filter, setFilter] = useState(SELECTION);
  const [index, setIndex] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; scroll: number } | null>(null);

  const isShown = (s: Slide) => (filter === SELECTION ? s.featured : s.category === filter);
  const total = slides.filter(isShown).length;

  /** Distance of each slide from the snap line, positive towards the reading direction. */
  const offsets = useCallback(() => {
    const el = track.current;
    if (!el) return [];
    const style = getComputedStyle(el);
    const rtl = style.direction === "rtl";
    const pad = parseFloat(style.paddingInlineStart);
    const box = el.getBoundingClientRect();
    return Array.from(el.querySelectorAll(":scope > :not([hidden])"), (child) => {
      const r = child.getBoundingClientRect();
      return rtl ? box.right - pad - r.right : r.left - box.left - pad;
    });
  }, []);

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const distances = offsets().map(Math.abs);
    const end = Math.abs(el.scrollLeft) + el.clientWidth >= el.scrollWidth - 4;
    setAtEnd(end);
    setIndex(end ? distances.length - 1 : distances.indexOf(Math.min(...distances)));
  }, [offsets]);

  // Before paint, so the counter never shows the previous category's position.
  useLayoutEffect(sync, [filter, sync]);

  useEffect(() => {
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  // A category can be linked to directly, for example /fr#desserts.
  useEffect(() => {
    const openFromUrl = () => {
      const id = window.location.hash.slice(1);
      if (!slides.some((s) => s.category === id)) return;
      setFilter(id);
      root.current?.closest("section")?.scrollIntoView();
    };
    openFromUrl();
    window.addEventListener("hashchange", openFromUrl);
    return () => window.removeEventListener("hashchange", openFromUrl);
  }, [slides]);

  const choose = (id: string) => {
    setFilter(id);
    window.history.replaceState(window.history.state, "", id === SELECTION ? "#gallery" : `#${id}`);
  };

  /** `slack` is how far a slide may sit past the snap line and still be the target. */
  const move = (step: 1 | -1, slack = -8) => {
    const el = track.current;
    if (!el) return;
    const all = offsets();
    const target = step === 1 ? all.find((d) => d > -slack) : all.findLast((d) => d < slack);
    if (target === undefined) return;
    const rtl = getComputedStyle(el).direction === "rtl";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: rtl ? -target : target, behavior: reduce ? "instant" : "smooth" });
  };

  // Mouse only: touch and trackpad already scroll the track natively.
  const startDrag = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, scroll: e.currentTarget.scrollLeft };
  };

  const onDrag = (e: PointerEvent<HTMLUListElement>) => {
    if (!drag.current) return;
    e.currentTarget.style.scrollSnapType = "none";
    e.currentTarget.scrollLeft = drag.current.scroll - (e.clientX - drag.current.x);
  };

  const endDrag = (e: PointerEvent<HTMLUListElement>) => {
    if (!drag.current) return;
    const el = e.currentTarget;
    const travelled = Math.abs(el.scrollLeft) - Math.abs(drag.current.scroll);
    drag.current = null;
    if (travelled !== 0) move(travelled > 0 ? 1 : -1, 48);
    // Snapping returns once the glide is over; doing it sooner would cut the glide short.
    const restore = () => {
      clearTimeout(timer);
      el.removeEventListener("scrollend", restore);
      if (!drag.current) el.style.scrollSnapType = "";
    };
    const timer = setTimeout(restore, 900);
    el.addEventListener("scrollend", restore);
  };

  const position = labels.position
    .replace("{current}", String(index + 1))
    .replace("{total}", String(total));

  return (
    <div ref={root}>
      <div className="mx-auto flex max-w-[85rem] flex-wrap items-end justify-between gap-x-8 gap-y-6 px-gutter">
        <div role="group" aria-label={labels.filter} className="flex flex-wrap gap-x-7 gap-y-1">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => choose(f.id)}
              className="min-h-11 min-w-11 border-b-2 border-transparent text-navy/75 transition-colors duration-200 hover:text-navy aria-pressed:border-sky aria-pressed:text-navy"
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <p aria-live="polite" className="me-3">
            <span className="sr-only">{position}</span>
            <bdi aria-hidden="true" dir="ltr" className="numerals text-2xl">
              {index + 1} / {total}
            </bdi>
          </p>
          <button
            type="button"
            className={arrow}
            aria-label={labels.previous}
            aria-disabled={index === 0}
            onClick={() => move(-1)}
          >
            <ArrowLeft aria-hidden="true" strokeWidth={1.5} className="rtl:rotate-180" />
          </button>
          <button
            type="button"
            className={arrow}
            aria-label={labels.next}
            aria-disabled={atEnd}
            onClick={() => move(1)}
          >
            <ArrowRight aria-hidden="true" strokeWidth={1.5} className="rtl:rotate-180" />
          </button>
        </div>
      </div>

      <ul
        key={filter}
        ref={track}
        tabIndex={0}
        aria-label={labels.carousel}
        onScroll={sync}
        onPointerDown={startDrag}
        onPointerMove={onDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="gallery-track no-scrollbar cursor-grab select-none active:cursor-grabbing mt-8 flex snap-x snap-mandatory scroll-ps-edge items-end gap-4 overflow-x-auto overscroll-x-contain ps-edge pe-gutter focus-visible:-outline-offset-2 lg:gap-6"
      >
        {/* Every dish stays in the HTML for search engines. Hidden photos are not downloaded. */}
        {slides.map((s) => {
          const frame = frames[s.shape];
          return (
            <li key={s.src} hidden={!isShown(s)} className={`shrink-0 snap-start ${frame.box}`}>
              <figure>
                <div className={`gallery-photo relative overflow-hidden bg-mist ${frame.photo}`}>
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    sizes={frame.sizes}
                    draggable={false}
                    className="object-cover"
                    style={{ objectPosition: s.focus }}
                  />
                </div>
                <figcaption className="pt-4 font-display text-2xl leading-snug">{s.title}</figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
