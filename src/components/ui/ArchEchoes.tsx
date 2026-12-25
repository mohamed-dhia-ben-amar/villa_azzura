import type { CSSProperties } from "react";

/** Larger arches behind an arch, like doorways seen one through the other. Decorative. */
export function ArchEchoes({ tones, className = "" }: { tones: string[]; className?: string }) {
  return tones.map((tone, i) => (
    <div
      key={tone}
      aria-hidden="true"
      className={`arch-echo arch absolute ${className}`}
      style={
        {
          backgroundColor: tone,
          "--reach": `calc(var(--echo-step) * ${tones.length - i})`,
          "--order": tones.length - i,
        } as CSSProperties
      }
    />
  ));
}
