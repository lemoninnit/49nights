# DESIGN: Vintage clothbound novel
Overrides REQUIREMENTS.md wherever the visual design conflicts.

## Idea
It should feel like a well-loved novel with real photos tucked inside,
not like an app, a landing page or a wedding invitation.

## Colors (flat only, no gradients)
| Use | Color |
|-----|-------|
| Cover cloth | #D98C9A peony |
| Ink and dark text | #16203A navy |
| Paper and light text | #F8EFEC |
| Stems and small details | #4F6B52 leaf |
| City lights and tent only | #F2C14E lamp yellow |

**Sky, in order:** #16203A > #2F4470 > #92A8D1 > #F7CAC9 > #F9DDB1
- Change the sky between sections with a short fade.
- Use light text on the first two colors and navy text on the last three.

## Type
- Titles: Goudy Bookletter 1911. Regular weight only, no fake bold.
- Everything else: Literata, with its italic for captions and dates.
- Body: 18px, line-height 1.6, max width 34em, left-aligned.
- Chapter titles: 36 to 44px on mobile. Sentence case.
- Only the cover, "And then you liked me back." and the epilogue are centered.

## Real materials
- **Cat button:** `assets/images/cat-cutout.webp`, a transparent cutout of our
  real cat. It tilts slightly while music plays. No drawn cat.
- **Peony:** `assets/images/peony.webp`, a vintage botanical print. It starts
  in grayscale and gains color after each chapter by fading the color version
  over it. This replaces the 6-stage SVG.
- **Signature:** `assets/images/signature.webp`, my real handwriting.
- Keep other illustrations to simple flat silhouettes: skyline, tent,
  waterfall, book spines. If one looks clumsy, remove it.

## Layout: each section looks different
- Prologue: photos and dates along one trail line
- Ch. 1: full-width photo, text below
- Ch. 2: two overlapping photos on the darkest page
- Ch. 3: one large photo with only a short caption
- Ch. 4: small photo for part one, large soft-launch photo for part two
- Ch. 5: ticket stub, no photo
- Shelf: spines with different heights, widths and colors
- Admire: text only, with lots of empty space
- Letter: plain paper, no border or decoration

## Motion
- Only four moments: cover opening, peony gaining color, constellation
  drawing, sunrise. Everything else simply appears.
- Do not fade or slide up every section.

## Never use
- Gradients, glassmorphism, glows, blurred blobs or floating particles
- Rounded cards with shadows, pill badges or grids of identical cards
- Emoji or icon-library icons, except the play/pause symbol
- Playfair Display, Cormorant, Inter, Poppins or script fonts
- Tiny uppercase labels above headings
- Floating hearts, sparkles, confetti or typewriter text
- Extra copy I did not write