/** Points next/image at the files made by scripts/finish-export.mjs. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  // The resized files exist only in the build, so development uses the full crop.
  if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  return src.replace(/\.webp$/, `-${width}.avif`);
}
