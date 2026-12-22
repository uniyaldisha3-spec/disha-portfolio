"use client";
/* A small switch that shows the site the way a designer sees it:
   Final (as built), Wireframe (the lo-fi skeleton under it) and Specs (redlines on whatever you point at). */
import { useEffect, useRef, useState } from "react";

type Mode = "final" | "wire" | "specs";
const MODES: { k: Mode; label: string; key: string }[] = [
  { k: "final", label: "Final", key: "1" },
  { k: "wire", label: "Wireframe", key: "2" },
  { k: "specs", label: "Specs", key: "3" },
];

type Box = { x: number; y: number; w: number; h: number; pad: number[]; gaps: number[]; type?: string };

export default function ViewModes() {
  const [mode, setMode] = useState<Mode>("final");
  const [box, setBox] = useState<Box | null>(null);
  const raf = useRef(0);
  const applyRef = useRef<(m: Mode) => void>(() => {});

  // switch with a soft cross-fade where the browser supports it
  const apply = (m: Mode) => {
    const run = () => { document.documentElement.dataset.view = m; };
    const d = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (d.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) d.startViewTransition(run); else run();
    setMode(m);
    if (m !== "specs") setBox(null);
  };

  useEffect(() => { applyRef.current = apply; });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || t.closest("input, textarea, [contenteditable]")) return;
      const m = MODES.find((x) => x.key === e.key);
      if (m) applyRef.current(m.k);
      if (e.key === "Escape") applyRef.current("final");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (mode !== "specs") return;
    const measure = (x: number, y: number) => {
      const el = document.elementFromPoint(x, y) as HTMLElement | null;
      if (!el || el.closest(".vm, .vm-spec") || el === document.body || el === document.documentElement) { setBox(null); return; }
      const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      const p = el.parentElement?.getBoundingClientRect();
      const pad = [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].map((v) => parseFloat(v) || 0);
      const gaps = p ? [r.top - p.top, p.right - r.right, p.bottom - r.bottom, r.left - p.left].map((v) => Math.max(0, Math.round(v))) : [0, 0, 0, 0];
      const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim());
      const wt = ({ 300: "Light", 400: "Regular", 500: "Medium", 600: "Semibold", 700: "Bold" } as Record<string, string>)[cs.fontWeight] ?? cs.fontWeight;
      const first = cs.fontFamily.split(",")[0];
      const serif = /serif|georgia/i.test(first) && !/sans/i.test(first) ? "Serif " : "";
      const type = hasText ? `${serif}${wt} ${Math.round(parseFloat(cs.fontSize))} / ${cs.lineHeight === "normal" ? "auto" : Math.round(parseFloat(cs.lineHeight))}` : undefined;
      setBox({ x: r.left, y: r.top, w: r.width, h: r.height, pad, gaps, type });
    };
    let last = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => { last = { x: e.clientX, y: e.clientY }; cancelAnimationFrame(raf.current); raf.current = requestAnimationFrame(() => measure(last.x, last.y)); };
    const onScroll = () => { cancelAnimationFrame(raf.current); raf.current = requestAnimationFrame(() => measure(last.x, last.y)); };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf.current); };
  }, [mode]);

  return (
    <>
      <div className="vm" role="radiogroup" aria-label="How to view this site">
        {MODES.map((m) => (
          <button key={m.k} type="button" role="radio" aria-checked={mode === m.k} className={mode === m.k ? "on" : ""} onClick={() => apply(m.k)} title={`${m.label} (${m.key})`}>
            {m.label}<kbd>{m.key}</kbd>
          </button>
        ))}
        <span className="vm-pill" style={{ ["--i" as string]: MODES.findIndex((m) => m.k === mode) }} aria-hidden />
      </div>
      {mode === "specs" && box && (
        <div className="vm-spec" aria-hidden>
          <div className="vm-box" style={{ left: box.x, top: box.y, width: box.w, height: box.h }}>
            {box.pad[0] > 0 && <i className="vm-pad" style={{ left: 0, right: 0, top: 0, height: box.pad[0] }} />}
            {box.pad[2] > 0 && <i className="vm-pad" style={{ left: 0, right: 0, bottom: 0, height: box.pad[2] }} />}
            {box.pad[3] > 0 && <i className="vm-pad" style={{ top: 0, bottom: 0, left: 0, width: box.pad[3] }} />}
            {box.pad[1] > 0 && <i className="vm-pad" style={{ top: 0, bottom: 0, right: 0, width: box.pad[1] }} />}
            <span className="vm-tags"><span className="vm-size">{Math.round(box.w)} × {Math.round(box.h)}</span>{box.type && <span className="vm-type">{box.type}</span>}</span>
          </div>
          {box.gaps[0] > 0 && <div className="vm-gap v" style={{ left: box.x + box.w / 2, top: box.y - box.gaps[0], height: box.gaps[0] }}><b>{box.gaps[0]}</b></div>}
          {box.gaps[2] > 0 && <div className="vm-gap v" style={{ left: box.x + box.w / 2, top: box.y + box.h, height: box.gaps[2] }}><b>{box.gaps[2]}</b></div>}
          {box.gaps[3] > 0 && <div className="vm-gap h" style={{ top: box.y + box.h / 2, left: box.x - box.gaps[3], width: box.gaps[3] }}><b>{box.gaps[3]}</b></div>}
          {box.gaps[1] > 0 && <div className="vm-gap h" style={{ top: box.y + box.h / 2, left: box.x + box.w, width: box.gaps[1] }}><b>{box.gaps[1]}</b></div>}
        </div>
      )}
    </>
  );
}
