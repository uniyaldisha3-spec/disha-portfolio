"use client";
/* First visit: a ring loader with Disha's name running around it counts to 100 over the halo.
   Her photo settles into the ring with one line and an Enter button (it also enters on its own).
   Once per session; any key or click skips. */
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { asset } from "./proto/asset";
import Silk from "./Silk";

export default function Splash() {
  const [on, setOn] = useState(false);
  const [ready, setReady] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => { if (document.documentElement.classList.contains("intro")) setOn(true); }, []);

  const finish = () => {
    if (done.current || !root.current) return; done.current = true;
    const html = document.documentElement;
    html.classList.add("intro-release");
    const a = root.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700, easing: "cubic-bezier(.25,1,.5,1)", fill: "both" });
    root.current.querySelector(".spx-core")?.animate([{ transform: "scale(1)", filter: "blur(0px)" }, { transform: "scale(1.6)", filter: "blur(12px)" }], { duration: 700, easing: "cubic-bezier(.6,0,.2,1)", fill: "both" });
    a.onfinish = () => {
      try { sessionStorage.setItem("intro", "1"); } catch {}
      html.classList.remove("intro", "intro-release"); html.classList.add("intro-ran");
      setOn(false);
    };
  };

  useEffect(() => {
    if (!on) return;
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1800);
      if (num.current) num.current.textContent = `${Math.round(100 * (1 - Math.pow(1 - p, 3)))}%`;
      if (p < 1) raf = requestAnimationFrame(tick); else setReady(true);
    };
    raf = requestAnimationFrame(tick);
    const key = (e: KeyboardEvent) => { if (e.key === "Enter" || e.key === "Escape" || e.key === " ") finish(); };
    window.addEventListener("keydown", key);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("keydown", key); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on]);

  useEffect(() => { if (!ready) return; const t = setTimeout(finish, 2600); return () => clearTimeout(t); }, [ready]);

  if (!on) return null;
  const ring = `${site.name.toUpperCase()} · PRODUCT DESIGNER · PORTFOLIO ’26 · `;
  return (
    <div className={`splash${ready ? " ready" : ""}`} ref={root} aria-hidden onClick={finish}>
      <Silk />
      <div className="spx-top mono"><span className="spx-dot" />Index ’26<span className="spx-code" />Delhi, IN</div>
      <div className="spx-core">
        <svg viewBox="0 0 200 200" className="spx-ring">
          <defs><path id="spx-c" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" /></defs>
          <circle cx="100" cy="100" r="92" />
          <text><textPath href="#spx-c">{ring}{ring}</textPath></text>
        </svg>
        <span className="spx-pct mono" ref={num}>0%</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="spx-face" src={asset(site.photo.replace(/^\//, ""))} alt="" />
      </div>
      <div className="spx-copy">
        <p className="spx-line">{site.name}. Product designer<br />for the hardest moments.</p>
        <button type="button" className="spx-enter mono" onClick={(e) => { e.stopPropagation(); finish(); }}>Enter <span aria-hidden>→</span></button>
      </div>
    </div>
  );
}
