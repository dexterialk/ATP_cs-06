# Changes still to be made

Notes for later. Nothing here is started. Tick items off as they are done.

## Things to work on

- [x] **404 page button is empty.** On a page like `dexteria.lk/abc` the dark button under "Page not found" shows no text.
  - The text ("Go to the Dexteria home page") is there in `src/pages/NotFound.jsx`, but it is almost certainly dark text on the dark green button.
  - Probably a link colour rule for `.prose a` winning over `.button` (see `.button` in `src/css/base.css`).
  - Check the same button on the Privacy and Accessibility pages, and in Static mode.
- [ ] **Redesign the hero.** Layout, headline, ball position, spacing. Files: `src/sections/01-hero/Hero.jsx` and `hero.css`.
  - Keep the Static ball behaviour (no dragging or leaning in Static) and the logo-screen entrance (`data-welcome`).
- [x] **Make the waitlist popup bigger.** It was made smaller earlier, now it should be larger again. Files: `src/components/Welcome/welcome.css` (`.welcome__popup` width and padding; the corner button `.welcome__bubble` is a separate size).
  - Check it still fits on a 320px phone.

## Smaller items

- [x] Add a real `public/sitemap.xml` (home, privacy, accessibility). `robots.txt` already points to `https://dexteria.lk/sitemap.xml`, which does not exist yet.
- [ ] Add a "Deploying" note to the README. Cloudflare Pages needs: build command `npm run build`, output directory `dist`, production branch `main`.
- [ ] Old tagline "Move. Mend. Master." is still in the hidden folder `src/sections/_hidden-team-version/` (not shown on the site).
- [ ] Old Safiya email is still in the reference file `landing-page-components/components/team.html`.
- [ ] Re-scrape the link preview (Facebook Sharing Debugger, LinkedIn Post Inspector) so the new social image shows.
- [ ] Check the phone nav, waitlist popup and Static | Motion button on a real phone.
- [ ] Send a test sign-up through the waitlist and confirm it appears in Brevo under Contacts.
- [ ] Add dexteria.lk in Google Search Console and submit `https://dexteria.lk/sitemap.xml`.

## Cleanup (delete all together, nothing removed yet)

Should not change how the site looks or works. Build and check every page after.

- [ ] Floating ball layer, never visible: `src/motion/choreography/` (all files), the `BallLayer` lines in `src/components/Layout.jsx`, and the `--ball-damping`, `--ball-layer-fade`, `--z-ball`, `--z-ball-front` tokens (check nothing else uses them).
- [ ] Unused effects: `src/motion/effects/` (marquee, reveal, pinned-steps, pinned-features, hover-lift) and `effects.css`. Keep the nav logo tilt on hover by moving its two CSS rules into `nav.css`. Remove `startEffects()` from `src/js/main.js`.
- [ ] `animejs` package (only used by the unused reveal effect): `npm uninstall animejs`.
- [ ] Unused styles, mostly in `src/sections/dx-shared/dx-shared.css` (about 50 of its 75 class names match nothing).
- [ ] `src/sections/_hidden-team-version/` and `public/assets/images/team/avatar-placeholder.svg`
- [ ] `public/assets/images/app/*.svg`, `public/assets/images/features/*.svg`, `public/assets/ball/smart-ball.png`
- [ ] `landing-page-components/` (old plain-HTML version, 28 MB). Ask the team first.
- [ ] Update the READMEs that describe removed parts.
- [ ] Keep: `public/assets/images/logo/logo-removebg-preview.png` (source of the ball logo).
