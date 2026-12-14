# Hero

## What it shows
The page h1 on two centred lines: **Small movements.** (dark green) and **Meaningful progress.** (sage), the supporting paragraph, one **Join now** button (links to `#waitlist`) and the draggable 3D Smart Ball below. Background: flat cream, no gradient, brand colours only.

## Ball
`DexteriaBall` (`src/components/DexteriaBall/`) with `dragRotate`, `floatAmp`, `maxPixelRatio={1.5}` and its own shadow switched off. Drag turns it (with inertia, then it settles back), the pointer leans it, it floats slowly. Rendering pauses off screen. The 3D code loads lazily; until then (and on low-end devices or without WebGL) a still image, `public/assets/ball/smart-ball-still.webp`, is shown with the alt text "Dexteria Smart Ball".

The small round **Spin the ball** icon button sits at the ball's lower right (faint until hover or focus). Hidden in Static mode.

## Ground shadow
`.hero__shadow` is a separate element inside the hero only. `Hero.jsx` writes `--p` (scroll progress, one write per frame) and `--bob` (ball height); the shadow fades out by about half a hero height of scrolling. Nothing else on the page draws a shadow.

## Motion mode
The nav's **Static | Motion** control sets `data-calm` on `<html>`. Static stops the ball's float and sway and the entrance animation, and hides the spin button; dragging still works. Default follows `prefers-reduced-motion`.

## What to edit
- Copy: `Hero.jsx`.
- Ball size: `--ball-d` in `hero.css` (70% of the width on phones, about a third of the screen height on laptops).
- Headline size: `.hero__title` in `hero.css` (Archivo 700, `clamp(1.8rem, 0.9rem + 3.4vw, 4rem)`).
- The entrance waits for the opening logo screen (`src/components/Welcome`), which sets `data-welcome` on `<html>`.
