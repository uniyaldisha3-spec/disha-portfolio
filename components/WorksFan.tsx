"use client";
/* Home has two stages, like slides: the intro, and the works.
   One scroll down slides the intro away, then plays a short timed sequence: cards are dealt into a
   fan, a cursor selects each one, frames them, presses Shift A, and they snap into the grid.
   Scrolling up at the top brings the intro back. The card sequence plays once per visit; after it, home is an ordinary scrolling page. Anyone can start it with
   window.dispatchEvent(new CustomEvent("stage", { detail: "works" | "hero" })).
   With reduced motion, or on very short screens, it is just a normal page. */
import { Children, useEffect, useLayoutEffect, useRef } from "react";
import { Arrow } from "./People";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const inOut = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2), out = (x: number) => 1 - (1 - x) ** 4;
const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* the script, in seconds */
const DEAL = 0.5, DEAL_EACH = 0.17, DEAL_LEN = 0.42, SWEEP = 1.2, SWEEP_EACH = 0.21, FRAME = 2.1, KEYS = 2.38, PRESS = 2.78, LAYOUT = 2.88, LAYOUT_LEN = 0.75, GAP = 3.8, FADE = 4.9, END = 5.25;

export default function WorksFan({ children }: { children: React.ReactNode }) {
  const sec = useRef<HTMLElement>(null);
  useIso(() => {
    const S = sec.current!, R = document.documentElement, hero = document.querySelector<HTMLElement>("#main > .intro");
    if (!hero || innerHeight < 560 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const $ = (s: string) => S.querySelector<HTMLElement>(s)!;
    const cards = [...S.querySelectorAll<HTMLElement>(".fan-card")], box = $(".fan-box"), tag = $(".fan-box .cur-tag"), gap = $(".fan-gap"), cur = $(".fan-cur"), keys = $(".fan-keys");
    S.querySelectorAll("img").forEach((i) => { i.loading = "eager"; }); // ready before the cards are dealt
    let stage: "hero" | "works" = "hero", raf = 0, slide: Animation[] = [], t = 0, prev = 0, rate = 1, until = 0;
    type Box = { x: number; y: number; w: number; h: number };
    let c: Box[] = [], vw = 0, vh = 0;
    const measure = () => { vw = S.clientWidth; vh = innerHeight; c = cards.map((e) => ({ x: e.offsetLeft + e.offsetWidth / 2, y: e.offsetTop + e.offsetHeight / 2, w: e.offsetWidth, h: e.offsetHeight })); };

    const clean = () => { cards.forEach((e) => { e.style.cssText = ""; }); [box, gap, cur, keys].forEach((e) => { e.style.opacity = "0"; }); document.body.classList.remove("dealing"); };
    const paint = () => {
      const n = c.length, FW = Math.min(vw - 72, Math.max(600, vw * 0.66), vh * 1.12, 1080), cw = FW * (vw < 760 ? 0.58 : 0.42), cy = vh * 0.44, r = { l: 1e9, t: 1e9, r: -1e9, b: -1e9 };
      const spots: { x: number; y: number }[] = [];
      cards.forEach((el, i) => {
        const k = i - (n - 1) / 2, d = out(seg(t, DEAL + i * DEAL_EACH, DEAL + i * DEAL_EACH + DEAL_LEN)), e = inOut(seg(t, LAYOUT + i * 0.05, LAYOUT + i * 0.05 + LAYOUT_LEN));
        const fx = vw / 2 + k * ((FW - cw) / (n - 1)), fy = cy + k * k * FW * 0.0135; spots.push({ x: fx, y: fy });
        const X = fx + (c[i].x - fx) * e + 46 * (1 - d), Y = fy + (c[i].y - fy) * e - 44 * (1 - d), s = (cw / c[i].w) * (1 - e) + e, rot = k * 6 * (1 - e) + 7 * (1 - d);
        const o = seg(t, SWEEP + i * SWEEP_EACH, SWEEP + i * SWEEP_EACH + 0.08);
        el.style.cssText = `transform:translate(${X - c[i].x}px,${Y - c[i].y}px) rotate(${rot}deg) scale(${s});opacity:${clamp(d * 1.5)};z-index:${i + 1};--fan:${1 - e};--o:${o}`;
        const a = (Math.abs(rot) * Math.PI) / 180, hw = ((c[i].w * Math.cos(a) + c[i].h * Math.sin(a)) * s) / 2, hh = ((c[i].h * Math.cos(a) + c[i].w * Math.sin(a)) * s) / 2;
        r.l = Math.min(r.l, X - hw); r.r = Math.max(r.r, X + hw); r.t = Math.min(r.t, Y - hh); r.b = Math.max(r.b, Y + hh);
      });
      const pad = 14, fade = 1 - seg(t, FADE, END);
      box.style.cssText = `left:${r.l - pad}px;top:${r.t - pad}px;width:${r.r - r.l + pad * 2}px;height:${r.b - r.t + pad * 2}px;opacity:${seg(t, FRAME, FRAME + 0.12) * fade}`;
      tag.textContent = t < LAYOUT ? `${n} projects` : "Auto layout";
      // the cursor: in from the lower right, across the cards, then out to the corner of the grid
      const from = { x: vw * 0.86, y: vh * 0.82 }, a = spots[0], z = spots[n - 1], w = SWEEP + (n - 1) * SWEEP_EACH;
      const q = inOut(seg(t, 0.75, SWEEP)), m = seg(t, SWEEP, w), g = inOut(seg(t, LAYOUT + 0.1, LAYOUT + LAYOUT_LEN + 0.1));
      let x = from.x + (a.x - from.x) * q, y = from.y + (a.y + 20 - from.y) * q;
      if (t > SWEEP) { x = a.x + (z.x + 30 - a.x) * m; y = a.y + 20 + Math.sin(m * Math.PI) * -14; }
      const right = Math.min(Math.max(...c.map((b) => b.x + b.w / 2)) + 4, vw - 84), low = Math.min(c[0].y + c[0].h / 2 + 6, vh - 120);
      x += (right - x) * g; y += (low - y) * g;
      cur.style.cssText = `transform:translate(${x}px,${y}px);opacity:${seg(t, 0.75, 0.95) * fade}`;
      const press = seg(t, PRESS, PRESS + 0.07) - seg(t, PRESS + 0.1, PRESS + 0.2);
      keys.style.cssText = `transform:translate(${Math.min(x + 16, vw - 78)}px,${y + 52}px) scale(${1 - press * 0.12});opacity:${seg(t, KEYS, KEYS + 0.12) * (1 - seg(t, LAYOUT + 0.25, LAYOUT + 0.5))}`;
      const two = n > 1 && c[1].x > c[0].x + 10, gw = two ? c[1].x - c[1].w / 2 - (c[0].x + c[0].w / 2) : 0;
      gap.style.cssText = two ? `left:${c[0].x + c[0].w / 2}px;width:${gw}px;top:${c[0].y - c[0].h / 2}px;height:${c[0].h * out(seg(t, GAP, GAP + 0.25))}px;opacity:${seg(t, GAP, GAP + 0.1) * fade}` : "opacity:0";
      gap.firstElementChild!.textContent = String(Math.round(gw));
    };
    const frame = (now: number) => {
      t += Math.min(0.05, (now - prev) / 1000) * rate; prev = now;
      if (t > LAYOUT + LAYOUT_LEN + 0.2) R.classList.remove("stage-lock");
      if (t >= END) { clean(); free(); return; }
      paint(); raf = requestAnimationFrame(frame);
    };
    // after the sequence, home is an ordinary page: intro, works, footer, free scrolling both ways
    let freed = false;
    const free = () => {
      if (freed) return; freed = true;
      const a = cards[0]?.getBoundingClientRect().top ?? 0;
      delete R.dataset.stage; R.classList.remove("stage-lock", "stage-sliding"); window.dispatchEvent(new Event("stagechange"));
      if (cards[0]) scrollTo(0, cards[0].getBoundingClientRect().top + scrollY - a);
    };
    const set = (s: "hero" | "works") => { stage = s; R.dataset.stage = s; window.dispatchEvent(new Event("stagechange")); };
    const stop = () => { cancelAnimationFrame(raf); slide.forEach((a) => a.cancel()); slide = []; clean(); };
    const played = () => { try { return sessionStorage.getItem("du-fan") === "1"; } catch { return false; } };
    const ease = { duration: 620, easing: "cubic-bezier(.65,0,.35,1)" };
    // both stages move together, like turning a page; the footer stays hidden while they move
    const sliding = () => { R.classList.add("stage-sliding"); setTimeout(() => R.classList.remove("stage-sliding"), ease.duration + 40); };

    const works = (play = true) => {
      if (stage === "works") return;
      stop(); set("works"); scrollTo(0, 0); until = performance.now() + ease.duration; measure();
      if (!play) return;
      sliding();
      slide = [hero.animate([{ transform: "none", visibility: "visible" }, { transform: "translateY(-100%)", visibility: "visible" }], ease)];
      if (played()) slide.push(S.animate([{ transform: "translateY(100vh)" }, { transform: "none" }], ease));
      // the card sequence plays once per visit; after that the intro just slides away
      if (played()) return;
      try { sessionStorage.setItem("du-fan", "1"); } catch { /* private window */ }
      R.classList.add("stage-lock"); document.body.classList.add("dealing");
      t = 0; rate = 1; prev = performance.now(); paint(); raf = requestAnimationFrame(frame);
    };
    const back = () => {
      if (stage === "hero") return;
      stop(); R.classList.remove("stage-lock"); scrollTo(0, 0); until = performance.now() + ease.duration; sliding();
      slide = [S.animate([{ transform: "none", visibility: "visible" }, { transform: "translateY(100vh)", visibility: "visible" }], ease),
        hero.animate([{ transform: "translateY(-100%)" }, { transform: "none" }], ease)];
      set("hero");
    };

    /* one gesture = one move. A second flick while the cards are being dealt speeds things up. */
    let lastWheel = 0, sum = 0, moved = 0, lastY = 0, atTop = 0; // lastY: where the page was before the current gesture moved it
    const scrolled = () => { lastY = scrollY; };
    const down = () => { if (stage === "hero") works(); else if (R.classList.contains("stage-lock") && performance.now() > until) rate = 2.6; };
    const up = () => { if (stage === "works" && scrollY <= 1 && !R.classList.contains("stage-lock")) back(); };
    const busy = (e: Event) => !!(e.target as Element).closest?.(".note-pop,.notes,.dock-menu") || document.body.classList.contains("rogue") || !!document.querySelector(".cv");
    const wheel = (e: WheelEvent) => {
      if (freed || busy(e) || e.ctrlKey) return;
      const now = performance.now(), fresh = now - lastWheel > 180; lastWheel = now; if (fresh) { sum = 0; moved = lastY; } sum += e.deltaY;
      if (now < until) return;
      if (scrollY > 1) atTop = 0; else if (e.deltaY < 0) atTop += e.deltaY;
      // back to the intro: an upward flick that starts at the top, or keeps pushing up once the top is reached
      if (stage === "hero") { if (sum > 8) down(); } else if (sum > 8 && fresh) down(); else if (sum < -8 && (moved <= 1 || atTop < -60)) up();
    };
    let ty = 0, top = false;
    const ts = (e: TouchEvent) => { ty = e.touches[0].clientY; top = scrollY <= 1; };
    const tm = (e: TouchEvent) => { if (freed || busy(e) || (e.target as Element).closest?.(".fo") || performance.now() < until) return; if (!top && scrollY <= 1) { top = true; ty = e.touches[0].clientY; } const d = ty - e.touches[0].clientY; if (d > 36) { if (stage === "hero") down(); } else if (d < -60 && top) up(); };
    const key = (e: KeyboardEvent) => {
      if (freed || busy(e) || (e.target as Element).closest?.("input,textarea,button,a,[role=button]") && e.key === " " || e.metaKey || e.ctrlKey || e.altKey) return;
      if (["ArrowDown", "PageDown", "End", " "].includes(e.key) && stage === "hero") { e.preventDefault(); works(); }
      if (["ArrowUp", "PageUp", "Home"].includes(e.key) && scrollY <= 1) up();
    };
    const ask = (e: Event) => {
      const w = (e as CustomEvent).detail === "works";
      if (freed) { scrollTo({ top: w ? S.offsetTop : 0, behavior: "smooth" }); return; }
      if (w) works(); else back();
    };
    const cta = (e: MouseEvent) => { if (e.metaKey || e.ctrlKey || e.defaultPrevented) return; if ((e.target as Element).closest?.('.intro-cta a[href="#works"]')) { e.preventDefault(); if (freed) scrollTo({ top: S.offsetTop, behavior: "smooth" }); else works(); } };
    const size = () => { measure(); if (document.body.classList.contains("dealing")) paint(); };
    const W = window;
    W.addEventListener("wheel", wheel, { passive: true }); W.addEventListener("touchstart", ts, { passive: true }); W.addEventListener("touchmove", tm, { passive: true }); W.addEventListener("keydown", key); W.addEventListener("scroll", scrolled, { passive: true }); W.addEventListener("stage", ask); W.addEventListener("resize", size); document.addEventListener("click", cta);

    // coming back from a case study lands on the works; everything else starts at the intro
    const fromCase = R.dataset.from === "case" && !document.querySelector(".cv");
    delete R.dataset.from;
    if (played()) { freed = true; if (fromCase) requestAnimationFrame(() => scrollTo(0, S.offsetTop)); }
    else { set("hero"); if (fromCase) works(false); }
    return () => {
      stop(); delete R.dataset.stage; R.classList.remove("stage-lock"); W.dispatchEvent(new Event("stagechange"));
      W.removeEventListener("wheel", wheel); W.removeEventListener("touchstart", ts); W.removeEventListener("touchmove", tm); W.removeEventListener("keydown", key); W.removeEventListener("scroll", scrolled); W.removeEventListener("stage", ask); W.removeEventListener("resize", size); document.removeEventListener("click", cta);
    };
  }, []);
  return (
    <section ref={sec} className="works" id="works" aria-label="Selected work">
      <div className="fan-box sel" aria-hidden><i /><i /><i /><i /><span className="cur-tag" /></div>
      <div className="fan-gap" aria-hidden><span /></div>
      <div className="container grid">{Children.map(children, (c) => <div className="fan-card">{c}</div>)}</div>
      <div className="fan-keys" aria-hidden><kbd>⇧</kbd><kbd>A</kbd></div>
      <div className="fan-cur" aria-hidden><Arrow /><b>Disha</b></div>
    </section>
  );
}
