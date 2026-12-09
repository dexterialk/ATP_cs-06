import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./welcome.css";

// Opening sequence, home page only and once per visit (sessionStorage):
// 1. the logo fades in on a cream screen, then zooms toward the viewer and the page appears behind it;
// 2. a moment later a small, closable "Join the waitlist" card slides in at the bottom of the screen.
// Static mode (data-calm="on") skips the logo animation and the card appears straight away without moving.
// The card only links to the waitlist section, so the sign-up form and its Brevo hookup stay in one place (Waitlist.jsx).
const KEY = "dexteria-welcome";
const HOLD = 1500;   // ms the logo is shown before it zooms
const ZOOM = 900;    // ms the zoom lasts
const POPUP_DELAY = 1800; // ms after the intro before the card appears

export default function Welcome() {
  // "intro" -> "zoom" -> "wait" -> "popup" -> "done" (Static mode starts at "wait"). Starts at "done" if this visit already saw it.
  const [step, setStep] = useState(() => {
    const calm = document.documentElement.dataset.calm === "on";
    try { return sessionStorage.getItem(KEY) ? "done" : calm ? "wait" : "intro"; } catch (e) { return calm ? "wait" : "intro"; }
  });
  const closeRef = useRef(null);

  useEffect(() => {
    if (step === "done") return;
    try { sessionStorage.setItem(KEY, "1"); } catch (e) { /* private mode: the intro just plays again next time */ }
    const calm = document.documentElement.dataset.calm === "on";
    const timers = [];
    if (calm) {
      timers.push(setTimeout(() => setStep("popup"), POPUP_DELAY / 2));
    } else {
      document.documentElement.style.overflow = "hidden"; // no scrolling behind the logo
      timers.push(setTimeout(() => setStep("zoom"), HOLD));
      timers.push(setTimeout(() => { document.documentElement.style.overflow = ""; setStep("wait"); }, HOLD + ZOOM));
      timers.push(setTimeout(() => setStep("popup"), HOLD + ZOOM + POPUP_DELAY));
    }
    return () => { timers.forEach(clearTimeout); document.documentElement.style.overflow = ""; };
  }, []);

  // While the logo screen is up, the hero holds its entrance animation (hero.css reads data-welcome). It is released
  // as the logo starts to zoom, so the hero text and ball rise in just as the page opens.
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (step === "intro") root.dataset.welcome = "playing";
    else delete root.dataset.welcome;
    return () => { delete root.dataset.welcome; };
  }, [step === "intro"]);

  // Escape closes the card.
  useEffect(() => {
    if (step !== "popup") return;
    const onKey = (e) => { if (e.key === "Escape") setStep("done"); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [step]);

  return (
    <>
      {(step === "intro" || step === "zoom") && (
        <div className={"welcome__intro" + (step === "zoom" ? " is-zoom" : "")} aria-hidden="true">
          <div className="welcome__logo">
            <img src="/assets/images/logo/logo-mark.png" alt="" width={96} height={91} />
            <img src="/assets/images/logo/logo-text.png" alt="" width={336} height={50} />
          </div>
        </div>
      )}
      {step === "popup" && (
        <aside className="welcome__popup" role="dialog" aria-labelledby="welcome-title">
          <button type="button" className="welcome__close" aria-label="Close" onClick={() => setStep("done")} ref={closeRef}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18"></path>
            </svg>
          </button>
          <p className="welcome__label">Get early updates</p>
          <h2 id="welcome-title" className="welcome__title">Join the waitlist.</h2>
          <p className="welcome__text">Be among the first to hear about Dexteria.</p>
          <a className="button" href="/#waitlist" onClick={() => setStep("done")}>Join the waitlist</a>
        </aside>
      )}
    </>
  );
}
