"use client";
/* Home, like Quentin's: the page doesn't scroll at first. Each scroll step plays one move:
   intro → the works gathered as a fanned stack in a selection → the stack lays itself out
   into the grid (an "Auto layout" frame flashes), and then the page scrolls normally. */
import { useCallback, useEffect, useRef, useState } from "react";

const FAN = [-12, -5, 3, 10, 16];

export default function HomeStage({ hero, children }: { hero: React.ReactNode; children: React.ReactNode }) {
  const [on, setOn] = useState(false);
  const [s, setS] = useState(0);
  const grid = useRef<HTMLElement>(null);
  const busy = useRef(0);
  const sRef = useRef(0);

  const go = useCallback((n: number, instant = false) => {
    const now = performance.now();
    if (!instant && now - busy.current < 950) return;
    busy.current = now;
    n = Math.max(0, Math.min(2, n));
    sRef.current = n; setS(n);
    if (n < 2) window.scrollTo(0, 0);
  }, []);

  // decide once whether the staged intro runs (desktop with a mouse, motion allowed)
  useEffect(() => {
    const ok = matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    setOn(ok);
    if (location.hash === "#works") { sRef.current = 2; setS(2); }
  }, []);

  // lock scrolling until the grid is laid out
  useEffect(() => {
    if (!on) return;
    const html = document.documentElement;
    html.style.overflow = s < 2 ? "hidden" : "";
    return () => { html.style.overflow = ""; };
  }, [on, s]);

  // scroll intent moves between steps
  useEffect(() => {
    if (!on) return;
    const wheel = (e: WheelEvent) => {
      const st = sRef.current;
      if (st < 2) { e.preventDefault(); if (e.deltaY > 6) go(st + 1); else if (e.deltaY < -6) go(st - 1); }
      else if (e.deltaY < -6 && window.scrollY <= 0) { e.preventDefault(); go(1); }
    };
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea")) return;
      const st = sRef.current;
      if (["ArrowDown", "PageDown", " "].includes(e.key) && st < 2) { e.preventDefault(); go(st + 1); }
      if (["ArrowUp", "PageUp"].includes(e.key) && (st < 2 || window.scrollY <= 0) && st > 0) { e.preventDefault(); go(st - 1); }
    };
    // "Works" links on the home page jump straight to the laid-out grid
    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href="/#works"], a[href="#works"]');
      if (!a) return;
      e.preventDefault();
      if (sRef.current < 2) go(2, true); else window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("keydown", key);
    window.addEventListener("click", click, true);
    return () => { window.removeEventListener("wheel", wheel); window.removeEventListener("keydown", key); window.removeEventListener("click", click, true); };
  }, [on, go]);

  // place the cards: fanned stack in the middle of the screen, or their own place in the grid
  useEffect(() => {
    const el = grid.current;
    if (!el) return;
    const place = () => {
      const cards = [...el.querySelectorAll<HTMLElement>(".card")];
      cards.forEach((c, i) => {
        if (!on || s === 2) { c.style.transform = ""; c.style.opacity = ""; return; }
        const W = innerWidth, H = innerHeight, k = Math.min(300, W * 0.24) / c.offsetWidth;
        const off = i - (cards.length - 1) / 2;
        const x = W / 2 + off * 62 - (el.offsetLeft + c.offsetLeft + c.offsetWidth / 2);
        const y = H / 2 + Math.abs(off) * 14 - (el.offsetTop + c.offsetTop + c.offsetHeight / 2);
        c.style.transform = `translate(${x}px, ${y + (s === 0 ? 80 : 0)}px) rotate(${FAN[i % FAN.length]}deg) scale(${k})`;
        c.style.opacity = s === 0 ? "0" : "1";
        c.style.zIndex = String(10 + i);
      });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [on, s]);

  return (
    <div className={`hs${on ? " on" : ""} s${s}`}>
      <section className="hs-hero" aria-hidden={on && s > 0}>{hero}</section>
      {on && (
        <div className="hs-pick" aria-hidden>
          <span className="hs-tag">Works · 4 frames</span><i /><i /><i /><i />
          <span className="hs-mate"><svg viewBox="0 0 16 16" width="16" height="16"><path d="M2 1.5l11 5.2-4.7 1.3L6 12.6z" fill="#14AE5C" stroke="#fff" strokeWidth="1.1" strokeLinejoin="round" /></svg><b>Riya</b></span>
        </div>
      )}
      <section id="works" ref={grid} className="qw" aria-label="Selected work">
        {on && <span className="hs-auto" aria-hidden><b>Auto layout</b></span>}
        {children}
      </section>
    </div>
  );
}
