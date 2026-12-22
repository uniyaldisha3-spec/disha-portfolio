"use client";
/* Figma-style presence: a small avatar stack in the corner, and two "teammates" whose cursors
   drift over the page now and then. (Dee and Arjun are characters from the Blu case study.) */
import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { asset } from "../proto/asset";

const MATES = [{ name: "Dee", c: "#9747FF" }, { name: "Arjun", c: "#F24822" }];
const TARGETS = "h1, h2, .avatar, .card-media, .nav a, .cb-h2, .cs-title, .xp, .so, .sel, .board-intro h1";

export default function Presence() {
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const move = (i: number) => {
      const el = refs.current[i]; if (!el) return;
      const ts = [...document.querySelectorAll<HTMLElement>(TARGETS)].filter((t) => { const r = t.getBoundingClientRect(); return r.width > 20 && r.top > 70 && r.bottom < innerHeight - 70; });
      if (ts.length) {
        const r = ts[Math.floor(Math.random() * ts.length)].getBoundingClientRect();
        const x = r.left + r.width * (0.2 + Math.random() * 0.6), y = r.top + r.height * (0.3 + Math.random() * 0.5);
        if (!el.dataset.placed) { el.style.transition = "none"; el.style.transform = `translate(${Math.round(x)}px, ${Math.round(y + 40)}px)`; el.dataset.placed = "1"; void el.offsetWidth; el.style.transition = ""; }
        el.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`; el.style.opacity = "1";
      } else el.style.opacity = "0";
      timers[i] = setTimeout(() => move(i), 3800 + Math.random() * 4200);
    };
    MATES.forEach((_, i) => { timers[i] = setTimeout(() => move(i), 1500 + i * 2200); });
    const hide = () => refs.current.forEach((el) => el && (el.style.opacity = "0"));
    window.addEventListener("scroll", hide, { passive: true });
    return () => { timers.forEach(clearTimeout); window.removeEventListener("scroll", hide); };
  }, []);
  return (
    <>
      <div className="pr-avatars" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(site.photo.replace(/^\//, ""))} alt="" />
        {MATES.map((m) => <span key={m.name} style={{ background: m.c }}>{m.name[0]}</span>)}
      </div>
      {MATES.map((m, i) => (
        <div key={m.name} ref={(n) => { refs.current[i] = n; }} className="mate" style={{ ["--c" as string]: m.c }} aria-hidden>
          <svg viewBox="0 0 16 16" width="16" height="16"><path d="M2 1.5l11 5.2-4.7 1.3L6 12.6z" fill="var(--c)" stroke="#fff" strokeWidth="1.1" strokeLinejoin="round" /></svg>
          <span>{m.name}</span>
        </div>
      ))}
    </>
  );
}
