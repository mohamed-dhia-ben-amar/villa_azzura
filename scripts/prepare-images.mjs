/**
 * Derives clean, web-ready crops from the original restaurant photographs.
 *
 * The originals are social-media posts: most carry a logo, a title or a frame.
 * Each crop (fractions of width/height) keeps the dish and leaves those out.
 * Originals are never modified. Re-run after adding a photo:
 *
 *   npm run images
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SOURCE = "public/images/gallery/food";
const OUTPUT = "public/images/gallery/web";

/** file: [left, top, right, bottom] */
const crops = {
  "beouf_wellington.webp": [0, 0.13, 1, 1],
  "breakfast.webp": [0, 0.17, 1, 0.88],
  "burger.webp": [0, 0.22, 1, 1],
  "ceaser_salad.jpg": [0.04, 0.4, 0.96, 0.965],
  "cheescake.webp": [0, 0.155, 1, 1],
  "chocolat_chaud.png": [0, 0.16, 1, 1],
  "cordon_bleu.jpg": [0.045, 0.24, 0.955, 0.945],
  "creme_brulee.webp": [0, 0.16, 1, 1],
  "crepe.webp": [0, 0.22, 1, 1],
  "crepe_sale.jpg": [0.05, 0.43, 0.95, 0.91],
  "crevettes_pannes.webp": [0, 0.14, 1, 1],
  "emince_de_boeuf.webp": [0, 0.17, 1, 1],
  "emince_de_pouletwebp.webp": [0, 0.155, 1, 1],
  "farfalle_saumon_crevettes.webp": [0, 0.2, 1, 1],
  "gnochi.heic": [0, 0.225, 1, 1],
  "gratin_poulet_creme.jpg": [0, 0.375, 1, 1],
  "lasagna.png": [0, 0.135, 1, 1],
  "milkshake_fraise.jpg": [0, 0.338, 1, 1],
  "milkshake_pistache.jpg": [0, 0.322, 1, 1],
  "mojito_blue.jpg": [0, 0.29, 1, 1],
  "pain_perdu.jpg": [0.035, 0.185, 0.965, 0.965],
  "pancake.jpg": [0, 0.22, 1, 1],
  "saint_sebastian.png": [0, 0.15, 1, 1],
  "sandwich.webp": [0, 0.14, 1, 0.87],
  "spaghetti_fruits_mer.heic": [0, 0, 1, 1],
  "sushi.webp": [0, 0.12, 1, 0.815],
  "tarte_amandes.jpg": [0.045, 0.452, 0.955, 0.92],
  "the.jpg": [0, 0.325, 1, 1],
  "tiramisu.webp": [0, 0.16, 1, 1],
};

await mkdir(OUTPUT, { recursive: true });

await Promise.all(
  Object.entries(crops).map(async ([file, [l, t, r, b]]) => {
    const image = sharp(path.join(SOURCE, file));
    const { width, height } = await image.metadata();
    const left = Math.round(l * width);
    const top = Math.round(t * height);
    const out = path.join(OUTPUT, `${path.parse(file).name}.webp`);
    const info = await image
      .extract({
        left,
        top,
        width: Math.round(r * width) - left,
        height: Math.round(b * height) - top,
      })
      .webp({ quality: 86 })
      .toFile(out);
    console.log(`${out}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
  }),
);
