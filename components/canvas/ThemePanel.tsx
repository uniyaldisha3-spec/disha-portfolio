"use client";
/* Dark / light: the switch opens a small Figma-style "Variables" panel listing the site's real
   colour tokens; picking the Light or Dark column switches the whole site. */
import { useEffect, useState } from "react";

const TOKENS: [string, string, string][] = [
  ["color/bg", "FFFFFF", "111113"],
  ["color/text", "131313", "ECECF0"],
  ["color/text-2", "8F8F8F", "8C8C92"],
  ["color/text-3", "B8B8B8", "5C5C62"],
  ["color/surface", "F5F5F5", "1B1B1F"],
  ["color/line", "EDEDED", "26262B"],
  ["nav/glass", "18181A", "2A2A2E"],
  ["accent/blu", "B5D8F7", "B5D8F7"],
  ["accent/saath", "E7B75F", "E7B75F"],
  ["accent/khwaaish", "E8423A", "E8423A"],
  ["accent/lumen", "FF731A", "FF731A"],
  ["select/frame", "9747FF", "B088FF"],
];

export default function ThemePanel() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"light" | "dark">("light");
  useEffect(() => { setMode(document.documentElement.dataset.theme === "dark" ? "dark" : "light"); }, []);
  const pick = (m: "light" | "dark") => {
    setMode(m);
    document.documentElement.dataset.theme = m;
    try { localStorage.setItem("theme", m); } catch {}
  };
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  return (
    <>
      <button type="button" className="tp-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Colour theme">
        <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M10 3a7 7 0 0 1 0 14z" fill="currentColor" /></svg>
      </button>
      {open && (
        <div className="tp" role="dialog" aria-label="Variables">
          <div className="tp-head"><b>Variables</b><button type="button" onClick={() => setOpen(false)} aria-label="Close">✕</button></div>
          <div className="tp-body">
            <aside className="tp-side"><p>Collections</p><span className="on">▦ Theme <em>2 modes</em></span></aside>
            <div className="tp-table" role="table">
              <div className="tp-row tp-th" role="row">
                <span role="columnheader">Name</span>
                <button type="button" role="columnheader" className={mode === "light" ? "on" : ""} onClick={() => pick("light")}>Light</button>
                <button type="button" role="columnheader" className={mode === "dark" ? "on" : ""} onClick={() => pick("dark")}>Dark</button>
              </div>
              {TOKENS.map(([n, l, d]) => (
                <div key={n} className="tp-row" role="row">
                  <span role="cell">{n}</span>
                  <span role="cell" className={mode === "light" ? "on" : ""}><i style={{ background: `#${l}` }} />{l}</span>
                  <span role="cell" className={mode === "dark" ? "on" : ""}><i style={{ background: `#${d}` }} />{d}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="tp-foot">Click <b>Light</b> or <b>Dark</b> to switch mode</p>
        </div>
      )}
    </>
  );
}
