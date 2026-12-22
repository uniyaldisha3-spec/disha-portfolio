"use client";
/* First visit: the screen fills with living silk and Disha's name, huge, blurring into focus
   while a counter runs. Then the whole splash shrinks into the home stage underneath it
   (same silk, same frame), and the page comes up around it. Once per session; any key or click skips. */
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import Silk from "./Silk";

export default function Splash() {
  const [on, setOn] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => { if (document.documentElement.classList.contains("intro")) setOn(true); }, []);

  useEffect(() => {
    if (!on || !root.current) return;
    const el = root.current, html = document.documentElement;
    const E = "cubic-bezier(0.25, 1, 0.5, 1)";
    const anims: Animation[] = [];
    const A = (n: Element, k: Keyframe[], o: KeyframeAnimationOptions) => { const a = n.animate(k, { fill: "both", easing: E, ...o }); anims.push(a); return a; };
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, f: () => void) => timers.push(setTimeout(f, ms));
    let raf = 0;

    const finish = () => {
      if (done.current) return; done.current = true;
      cancelAnimationFrame(raf);
      try { sessionStorage.setItem("intro", "1"); } catch {}
      html.classList.remove("intro", "intro-release"); html.classList.add("intro-ran");
      setOn(false);
    };

    // name blurs in, letter by letter
    el.querySelectorAll(".spl-name i").forEach((l, i) => A(l, [{ opacity: 0, transform: "translateY(-0.08em)", filter: "blur(18px)" }, { opacity: 1, transform: "none", filter: "blur(0px)" }], { duration: 1100, delay: 250 + i * 55 }));
    el.querySelectorAll(".spl-meta").forEach((m, i) => A(m, [{ opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)" }], { duration: 700, delay: 500 + i * 120 }));
    // counter 0 → 100
    const t0 = performance.now();
    const tick = (t: number) => { const p = Math.min(1, (t - t0) / 1900); if (num.current) num.current.textContent = String(Math.round(100 * (1 - Math.pow(1 - p, 3)))).padStart(3, "0"); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);

    // the splash shrinks into the home stage
    at(2150, () => {
      A(el.querySelector(".spl-words")!, [{ opacity: 1, filter: "blur(0px)", transform: "none" }, { opacity: 0, filter: "blur(14px)", transform: "scale(.96)" }], { duration: 520 });
      el.querySelectorAll(".spl-meta").forEach((m) => A(m, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 }));
      const stage = document.querySelector<HTMLElement>(".stage")?.getBoundingClientRect();
      const W = innerWidth, H = innerHeight;
      const to = stage && stage.height ? `inset(${stage.top}px ${W - stage.right}px ${H - stage.bottom}px ${stage.left}px round 24px)` : `inset(0px 0px ${H}px 0px round 0px)`;
      A(el, [{ clipPath: "inset(0px 0px 0px 0px round 0px)" }, { clipPath: to }], { duration: 950, delay: 220, easing: "cubic-bezier(0.7, 0, 0.2, 1)" });
    });
    at(2650, () => html.classList.add("intro-release"));
    at(3250, finish);

    const skip = () => { anims.forEach((a) => a.cancel()); timers.forEach(clearTimeout); finish(); };
    window.addEventListener("keydown", skip, { once: true });
    el.addEventListener("pointerdown", skip, { once: true });
    return () => { timers.forEach(clearTimeout); cancelAnimationFrame(raf); window.removeEventListener("keydown", skip); };
  }, [on]);

  if (!on) return null;
  return (
    <div className="splash" ref={root} aria-hidden>
      <Silk />
      <div className="spl-dots" />
      <div className="spl-words">
        <p className="spl-name serif">{[...site.name].map((ch, i) => <i key={i}>{ch === " " ? "\u00a0" : ch}</i>)}</p>
      </div>
      <span className="spl-meta spl-l"><span ref={num}>000</span></span>
      <span className="spl-meta spl-c">{site.role}</span>
      <span className="spl-meta spl-r">Portfolio ’26</span>
    </div>
  );
}
