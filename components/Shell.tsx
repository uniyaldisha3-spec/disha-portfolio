"use client";
/* Everything that floats over the pages: dock, light/dark switch, comments, cursors. */
import { useEffect, useState } from "react";
import Dock from "./Dock";
import Company from "./Company";
import Rogue from "./Rogue";
import Comments from "./Comments";

export function flipMode() {
  const r = document.documentElement, m = r.dataset.mode === "dark" ? "light" : "dark";
  r.dataset.mode = m;
  try { localStorage.setItem("du-mode", m); } catch { /* private window */ }
}
export default function Shell() {
  const [commenting, setCommenting] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key.toLowerCase() === "d" && !e.metaKey && !e.ctrlKey && !e.altKey && !(e.target as Element).closest?.("input,textarea")) flipMode(); };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, []);
  return (
    <>
      <Company />
      <Rogue />
      <button className="mode-btn" title="Light or dark, D" onClick={flipMode} aria-label="Switch between light and dark">
        <svg viewBox="0 0 18 18" aria-hidden><circle cx="9" cy="9" r="7" fill="none" stroke="currentColor" strokeWidth="1.800" /><path d="M9 2a7 7 0 010 14z" fill="currentColor" /></svg>
      </button>
      <Comments on={commenting} setOn={setCommenting} />
      <Dock commenting={commenting} setCommenting={setCommenting} />
    </>
  );
}
