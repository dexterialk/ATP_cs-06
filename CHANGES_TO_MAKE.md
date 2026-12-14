# Changes still to be made

Notes for later. Nothing here is started. Tick items off as they are done.

## Things to work on

- [ ] **404 page button is empty.** On a page like `dexteria.lk/abc` the dark button under "Page not found" shows no text.
  - The text ("Go to the Dexteria home page") is there in `src/pages/NotFound.jsx`, but it is almost certainly dark text on the dark green button.
  - Probably a link colour rule for `.prose a` winning over `.button` (see `.button` in `src/css/base.css`).
  - Check the same button on the Privacy and Accessibility pages, and in Static mode.
- [ ] **Redesign the hero.** Layout, headline, ball position, spacing. Files: `src/sections/01-hero/Hero.jsx` and `hero.css`.
  - Keep the Static ball behaviour (no dragging or leaning in Static) and the logo-screen entrance (`data-welcome`).
- [ ] **Make the waitlist popup bigger.** It was made smaller earlier, now it should be larger again. Files: `src/components/Welcome/welcome.css` (`.welcome__popup` width and padding; the corner button `.welcome__bubble` is a separate size).
  - Check it still fits on a 320px phone.

## Smaller items

- [ ] Add a real `public/sitemap.xml` (home, privacy, accessibility). `robots.txt` already points to `https://dexteria.lk/sitemap.xml`, which does not exist yet.
- [ ] Add a "Deploying" note to the README. Cloudflare Pages needs: build command `npm run build`, output directory `dist`, production branch `main`.
- [ ] Old tagline "Move. Mend. Master." is still in the hidden folder `src/sections/_hidden-team-version/` (not shown on the site).
- [ ] Old Safiya email is still in the reference file `landing-page-components/components/team.html`.
- [ ] Re-scrape the link preview (Facebook Sharing Debugger, LinkedIn Post Inspector) so the new social image shows.
- [ ] Check the phone nav, waitlist popup and Static | Motion button on a real phone.
- [ ] Send a test sign-up through the waitlist and confirm it appears in Brevo under Contacts.
