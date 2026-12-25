# Villa Azzura: design system

## Concept: the blue doorway

*Villa Azzura* means "azure villa", and its logo carries an arch. The site is built on that image: a white Mediterranean wall with a blue arched opening.

- The **hero** is an arched window onto a dish, standing on the pale page below.
- The **review section** is a navy arch cut into a pale wall. It opens directly into the navy footer.
- Both are framed by **echoes**: larger arches behind the arch, in steps between two brand colours, like doorways seen one through the other (`ArchEchoes`).
- The **arcade** in the introduction tells the headline, "from morning to midnight": four arches on a wall that darkens from white through mist and sky to navy, growing taller as the day goes on. Each opens its gallery category.
- The arch is always a doorway or a window. Buttons, gallery photos and panels stay square-cornered, so it keeps its meaning.

The kitchen's cobalt plates already match the palette, so the photographs supply the colour and the interface stays quiet.

## Palette

Defined once in `src/app/globals.css` (`@theme`). No other brand colours.

| Token | Hex | Use |
|---|---|---|
| `navy` | `#0A2F52` | Text, hero, contact, footer, primary buttons |
| `sky` | `#5B8DB8` | Underlines, active marks, focus ring on light surfaces, arcade wall and review echo. Only large navy text may sit on it |
| `mist` | `#CFE0EE` | Location and review surfaces, secondary text on navy |
| `gold` | `#D9A566` | Hairlines, hover details, focus ring on navy |
| `white` | `#F8F7F3` | Page surface, text on navy |

Contrast: sky and gold are too light for text on pale surfaces, so they are used there for lines only. Gold text is allowed on navy.

Section rhythm: navy (hero), white (introduction), mist (location), white (gallery), navy (contact), mist (reviews), navy (footer).

## Typography

- **Cormorant Garamond**: headings, statements, large numerals (lining figures).
- **DM Sans**: body, navigation, buttons.
- **Noto Sans Arabic**: all Arabic text. Headings are slightly smaller with looser leading, with no letter-spacing, because spacing breaks Arabic joins.

| Role | Size |
|---|---|
| Hero | `clamp(2.6rem, 5.5vw, 5rem)` |
| Section heading | `clamp(2.4rem, 4.6vw, 4.5rem)` |
| Statement | `clamp(1.7rem, 2.6vw, 2.5rem)` |
| Body | 1.0625rem, line-height 1.65, 34rem maximum |

Sentence case everywhere. No uppercase micro-labels above headings.

## Layout and spacing

- Container: 1360px maximum, with a gutter of `clamp(1.25rem, 4vw, 4rem)`.
- Vertical section padding: `clamp(5rem, 10vw, 9rem)`.
- Compositions are asymmetric and mirror each other: the map bleeds off the end edge, the contact photo off the start edge.
- Sections are separated by surface changes and hairlines, never by cards or shadows.

## Components

- **Buttons**: rectangular, 52px high, solid. On navy: white fill, gold on hover. On light: navy fill, with a gold base line on hover.
- **Text links**: navy or white with a visible underline.
- **Header**: transparent over the hero, white with a hairline once scrolled. Below 1024px, a full-screen navy dialog. On phones, the languages open from a globe button. With very large text, the call button keeps its icon and drops its label.
- **Back to top**: a square white button at the bottom end corner, shown while scrolling up and at the page end, so it does not cover what is being read. The footer has extra bottom padding so the button never covers its links.
- **Gallery**: native horizontal scroll-snap track, so swipe, trackpad and keyboard work without a library. Mouse dragging is added on top. Three frame shapes (`wide`, `tall`, `small`) are set per image in `src/data/gallery.ts`.

## Images

Originals in `public/images/gallery/food/` are social posts with logos, titles and frames printed on them. `npm run images` writes clean crops to `public/images/gallery/web/`; the originals are never changed. No filters, no rounded corners.

`public/images/branding/logo.svg` is a vector trace of the official logo, taken from its sharpest printed occurrence. Replace it when the owner supplies the source file, keeping the ids `mark` and `full`.

## Motion

The arch is the subject of the motion, as it is of the layout.

- **Opening**, once, about 1.2s: the arch rises out of the page below, the gold line and the headline settle.
- **Hero echoes** open outwards behind the arch, once.
- **Arcade** arches rise out of the ground one after the other, morning first.
- **Contact photo** is uncovered when it comes into view. The text beside it never moves.
- **Review doorway** stands still while its thin outline rises into place, as in the opening. **Opening hours** slide in from the reading side.
- **Gallery** photos lean in slightly under the cursor, and fade when the category changes.
- Effects play once on their own timing, never tied to scroll position.
- Only `transform` and `opacity` are animated. Clip-paths and masks repaint large photos and cause visible lag.
- No looping, no parallax, no section fade-ins.
- All of it is disabled under `prefers-reduced-motion`.

## Responsive

- **Phone**: the hero runs headline, arch, copy, actions. The arch height follows the screen so the actions stay on the first screen. The gallery shows one photo with the next one peeking in. The map sits full-width under the address.
- **Tablet**: two-column compositions begin at 768px.
- **Desktop**: the full asymmetric grid begins at 1024px.

## Arabic

- `lang="ar"` and `dir="rtl"` on the document; logical CSS properties throughout.
- The grid, bleeds, menu and carousel direction all mirror. Directional icons flip.
- Phone number, hours and street address stay left-to-right inside `<bdi>`.
- The brand name and logo stay in Latin script, as the restaurant uses them.
