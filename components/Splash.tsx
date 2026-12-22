"use client";
/* First-visit intro: four tiles (one per product) appear while the name writes in,
   the tiles merge into Disha's photo, and the photo glides into its place on the page.
   Plays once per browser session; any click or key skips it. */
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { asset } from "./proto/asset";

const TILES = [
  { c: "#cfe5fa", mark: "blu" }, { c: "#efe4d2", mark: "saath" },
  { c: "#ececf1", mark: "kh" }, { c: "#ffdcc4", mark: "lu" },
];

function Mark({ k }: { k: string }) {
  if (k === "blu") return <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden><g fill="#3f6fa3">{Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return <circle key={i} cx={12 + Math.cos(a) * 9} cy={12 + Math.sin(a) * 9} r="1" />; })}<circle cx="9" cy="10" r="1.1" /><circle cx="15" cy="10" r="1.1" /><circle cx="9.5" cy="14.5" r=".9" /><circle cx="12" cy="15.6" r=".9" /><circle cx="14.5" cy="14.5" r=".9" /></g></svg>;
  if (k === "saath") return <span className="sp-mk" style={{ color: "#8a6a35" }}>₹</span>;
  if (k === "kh") return <span className="sp-mk" style={{ color: "#e8423a", fontSize: 30 }}>*</span>;
  return <i className="sp-dot" />;
}

export default function Splash() {
  const [on, setOn] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const done = useRef(false);

  useEffect(() => { if (document.documentElement.classList.contains("intro")) setOn(true); }, []);

  useEffect(() => {
    if (!on || !root.current) return;
    const el = root.current, html = document.documentElement;
    const q = <T extends Element>(s: string) => [...el.querySelectorAll<T>(s)];
    const E = "cubic-bezier(0.25, 1, 0.5, 1)";
    const anims: Animation[] = [];
    const A = (n: Element, k: Keyframe[], o: KeyframeAnimationOptions) => { const a = n.animate(k, { fill: "both", easing: E, ...o }); anims.push(a); return a; };
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, f: () => void) => timers.push(setTimeout(f, ms));

    const finish = () => {
      if (done.current) return; done.current = true;
      try { sessionStorage.setItem("intro", "1"); } catch {}
      html.classList.remove("intro", "intro-release"); html.classList.add("intro-ran");
      setOn(false);
    };

    const tiles = q<HTMLElement>(".sp-tile"), letters = q<HTMLElement>(".sp-name i"), role = el.querySelector(".sp-role")!, photo = el.querySelector<HTMLElement>(".sp-photo")!, name = el.querySelector(".sp-words")!;
    // 1. the four products arrive
    tiles.forEach((t, i) => A(t, [{ opacity: 0, transform: "translateY(-8px) scale(.85)", filter: "blur(6px)" }, { opacity: 1, transform: "none", filter: "blur(0px)" }], { duration: 800, delay: 80 + i * 110 }));
    // 2. the name writes in, letter by letter
    letters.forEach((l, i) => A(l, [{ opacity: 0, transform: "translateY(-6px)", filter: "blur(8px)" }, { opacity: 1, transform: "none", filter: "blur(0px)" }], { duration: 900, delay: 420 + i * 38 }));
    A(role, [{ opacity: 0, transform: "translateY(-4px)", filter: "blur(4px)" }, { opacity: 1, transform: "none", filter: "blur(0px)" }], { duration: 700, delay: 1000 });
    // 3. tiles gather into one, and the photo appears
    at(1550, () => {
      const mid = el.querySelector(".sp-tiles")!.getBoundingClientRect();
      tiles.forEach((t) => { const r = t.getBoundingClientRect(); A(t, [{ transform: "none" }, { transform: `translate(${mid.left + mid.width / 2 - (r.left + r.width / 2)}px, 0) scale(1.15)` }], { duration: 520 }); });
      A(photo, [{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "scale(1.15)" }], { duration: 520, delay: 260 });
      A(name, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-8px)" }], { duration: 420, delay: 120 });
    });
    // 4. the photo glides into its place on the page and the site fades in
    at(2250, () => {
      html.classList.add("intro-release");
      const target = document.querySelector(".hero .avatar")?.getBoundingClientRect();
      const r = photo.getBoundingClientRect();
      tiles.forEach((t) => A(t, [{ opacity: 1 }, { opacity: 0 }], { duration: 200 }));
      if (target && target.width) {
        const dx = target.left + target.width / 2 - (r.left + r.width / 2), dy = target.top + target.height / 2 - (r.top + r.height / 2), s = target.width / (r.width / 1.15);
        A(photo, [{ transform: "scale(1.15)" }, { transform: `translate(${dx}px, ${dy}px) scale(${s})` }], { duration: 800 });
      } else {
        A(photo, [{ opacity: 1, transform: "scale(1.15)" }, { opacity: 0, transform: "scale(.9)" }], { duration: 500 });
      }
      A(el.querySelector(".sp-bg")!, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, delay: 120, easing: "ease" });
    });
    at(3080, finish);

    const skip = () => { anims.forEach((a) => a.cancel()); timers.forEach(clearTimeout); finish(); };
    window.addEventListener("keydown", skip, { once: true });
    el.addEventListener("pointerdown", skip, { once: true });
    return () => { timers.forEach(clearTimeout); window.removeEventListener("keydown", skip); };
  }, [on]);

  if (!on) return null;
  return (
    <div className="splash" ref={root} aria-hidden>
      <div className="sp-bg" />
      <div className="sp-stage">
        <div className="sp-tiles">
          {TILES.map((t) => <span key={t.mark} className="sp-tile" style={{ background: t.c }}><Mark k={t.mark} /></span>)}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="sp-photo" src={asset(site.photo.replace(/^\//, ""))} alt="" />
        </div>
        <div className="sp-words">
          <p className="sp-name serif">{[...site.name].map((ch, i) => <span key={i}><i>{ch === " " ? "\u00a0" : ch}</i></span>)}</p>
          <p className="sp-role">{site.role}</p>
        </div>
      </div>
    </div>
  );
}
