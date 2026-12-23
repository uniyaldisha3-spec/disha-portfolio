"use client";
/* "About the project" button and the panel that slides in from the right (Baro Masa page). */
import { useEffect, useState } from "react";

export default function BaroAbout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);
  return (
    <>
      <button type="button" className="bm-about" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        About the project <i aria-hidden>+</i>
      </button>
      <div className={`bm-veil${open ? " on" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`bm-panel${open ? " on" : ""}`} aria-hidden={!open}>
        <div className="bar"><span>About the project</span><button type="button" onClick={() => setOpen(false)}>Close ×</button></div>
        {children}
      </aside>
    </>
  );
}
