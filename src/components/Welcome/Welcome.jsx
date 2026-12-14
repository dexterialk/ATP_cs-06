import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import "./welcome.css";

// Two separate things, home page only:
// 1. Opening sequence, once per visit (sessionStorage): the logo fades in on a cream screen, then zooms toward the viewer
//    and the page appears behind it. Static mode (data-calm="on") skips it.
// 2. The waitlist card. It does not appear straight away, so it is not stacked on top of the other "Join the waitlist" buttons.
//    After the visitor has scrolled down a little it opens in the middle of the screen (a dialog with a dimmed backdrop).
//    Closing it (X, Escape or a click on the backdrop) shrinks it into a small round button in the bottom-right corner,
//    which stays there while scrolling and opens the card again when pressed. The button goes away just before the
//    waitlist section comes into view (the section has its own form), and stays gone for the rest of the page.
// The card only links to the waitlist section, so the sign-up form and its Brevo hookup stay in one place (Waitlist.jsx).
const INTRO_KEY = "dexteria-welcome";
const CARD_KEY = "dexteria-waitlist-card"; // "min" once the visitor has closed the card: from then on only the small button shows
const HOLD = 1500;       // ms the logo is shown before it zooms
const ZOOM = 900;        // ms the zoom lasts
const SHOW_AFTER = 0.8;  // the card opens after scrolling this many screen heights
const HIDE_BEFORE = 240; // px before the waitlist section reaches the bottom of the screen, the small button goes away
const CLOSE_MS = 280;    // ms the card takes to shrink into the button

const calmOn = () => document.documentElement.dataset.calm === "on";

export default function Welcome() {
  // Opening sequence: "intro" -> "zoom" -> "done". Starts at "done" in Static mode or if this visit already saw it.
  const [step, setStep] = useState(() => {
    try { return sessionStorage.getItem(INTRO_KEY) || calmOn() ? "done" : "intro"; } catch (e) { return calmOn() ? "done" : "intro"; }
  });
  // Waitlist card: "idle" (not shown yet) -> "modal" (open in the middle) <-> "bubble" (small round button).
  const [card, setCard] = useState(() => {
    try { return sessionStorage.getItem(CARD_KEY) === "min" ? "bubble" : "idle"; } catch (e) { return "idle"; }
  });
  const [closing, setClosing] = useState(false);
  const [nearWaitlist, setNearWaitlist] = useState(false);
  const closeRef = useRef(null);
  const bubbleRef = useRef(null);
  const dialogRef = useRef(null);
  const focusBubble = useRef(false);

  // ---- Opening sequence ----
  useEffect(() => {
    try { sessionStorage.setItem(INTRO_KEY, "1"); } catch (e) { /* private mode: the intro just plays again next time */ }
    if (step === "done") return;
    const timers = [];
    document.documentElement.style.overflow = "hidden"; // no scrolling behind the logo
    timers.push(setTimeout(() => setStep("zoom"), HOLD));
    timers.push(setTimeout(() => { document.documentElement.style.overflow = ""; setStep("done"); }, HOLD + ZOOM));
    return () => { timers.forEach(clearTimeout); document.documentElement.style.overflow = ""; };
  }, []);

  // While the logo screen is up, the hero and the nav hold their entrance (hero.css and nav.css read data-welcome). It is released
  // as the logo starts to zoom, so the page rises in just as it opens.
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (step === "intro") root.dataset.welcome = "playing";
    else delete root.dataset.welcome;
    return () => { delete root.dataset.welcome; };
  }, [step === "intro"]);

  // ---- Scrolling: open the card after a little scrolling, hide the button near the waitlist section ----
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const wl = document.getElementById("waitlist");
      // "near" stays true once the visitor has reached the waitlist and scrolled on past it
      const near = Boolean(wl) && wl.getBoundingClientRect().top < window.innerHeight + HIDE_BEFORE;
      setNearWaitlist((prev) => (prev === near ? prev : near));
      if (!near && document.documentElement.dataset.welcome !== "playing" && (window.scrollY || window.pageYOffset || document.scrollingElement?.scrollTop || 0) > window.innerHeight * SHOW_AFTER) {
        setCard((c) => (c === "idle" ? "modal" : c));
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(check); };
    check();
    // Phones: also check while a finger is moving and when it lifts (some mobile browsers report scrolling late), and when the visual viewport moves.
    const events = ["scroll", "resize", "touchmove", "touchend", "wheel"];
    events.forEach((name) => window.addEventListener(name, onScroll, { passive: true }));
    window.visualViewport?.addEventListener("scroll", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      events.forEach((name) => window.removeEventListener(name, onScroll));
      window.visualViewport?.removeEventListener("scroll", onScroll);
    };
  }, []);

  // ---- Closing: shrink into the small button ----
  const close = useCallback((toBubble = true) => {
    const finish = () => {
      try { sessionStorage.setItem(CARD_KEY, "min"); } catch (e) { /* ignore */ }
      focusBubble.current = toBubble;
      setClosing(false);
      setCard("bubble");
    };
    if (calmOn() || !toBubble) { finish(); return; } // Static mode: no animation, so no waiting
    setClosing(true);
    setTimeout(finish, CLOSE_MS);
  }, []);

  // ---- While the card is open: no page scrolling behind it, Escape closes it, Tab stays inside it ----
  useEffect(() => {
    if (card !== "modal") return;
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") { close(); return; }
      if (e.key !== "Tab") return;
      const items = [...(dialogRef.current?.querySelectorAll("button, a[href]") || [])];
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); root.style.overflow = before; };
  }, [card, close]);

  // After the card shrinks into the button, keyboard focus moves to the button (it came from the card's X).
  useEffect(() => {
    if (card === "bubble" && focusBubble.current) { focusBubble.current = false; bubbleRef.current?.focus(); }
  }, [card, nearWaitlist]);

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

      {card === "modal" && (
        <div className={"welcome__overlay" + (closing ? " is-closing" : "")} onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
          <aside className="welcome__popup" role="dialog" aria-modal="true" aria-labelledby="welcome-title" ref={dialogRef}>
            <button type="button" className="welcome__close" aria-label="Close" onClick={() => close()} ref={closeRef}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18"></path>
              </svg>
            </button>
            <p className="welcome__label">Get early updates</p>
            <h2 id="welcome-title" className="welcome__title">Join the waitlist.</h2>
            <p className="welcome__text">Be among the first to hear about Dexteria.</p>
            <a className="button" href="/#waitlist" onClick={() => close(false)}>Join the waitlist</a>
          </aside>
        </div>
      )}

      {card === "bubble" && !nearWaitlist && (
        <button type="button" className="welcome__bubble" aria-label="Join the waitlist" onClick={() => setCard("modal")} ref={bubbleRef}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
          </svg>
        </button>
      )}
    </>
  );
}
