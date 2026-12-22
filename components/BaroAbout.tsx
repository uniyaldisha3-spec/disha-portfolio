"use client";
/* "About the project" button and the panel that slides in from the right (Baro Masa page). */
import { useEffect, useRef, useState } from "react";

export default function BaroAbout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [past, setPast] = useState(false);
  const top = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 0));
    if (top.current) io.observe(top.current);
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => { io.disconnect(); removeEventListener("keydown", k); };
  }, []);
  const btn = (pin?: boolean) => (
    <button ref={pin ? undefined : top} type="button" className={`bm-about${pin ? " pin" : ""}${pin && past ? " on" : ""}`} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
      About the project <i aria-hidden>+</i>
    </button>
  );
  return (
    <>
      {btn()}
      {btn(true)}
      <div className={`bm-veil${open ? " on" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`bm-panel${open ? " on" : ""}`} aria-hidden={!open}>
        <div className="bar"><span>About the project</span><button type="button" onClick={() => setOpen(false)}>Close ×</button></div>
        {children}
      </aside>
    </>
  );
}
