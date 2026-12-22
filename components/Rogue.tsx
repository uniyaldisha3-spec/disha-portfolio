"use client";
/* "Leave them alone with my portfolio": the characters redesign the home page.
   Everything is put back with Escape, the Undo button, or by leaving the page. */
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { asset } from "./proto/asset";
import { PEOPLE, Face, Arrow } from "./People";

type Job = { who: number; sel: string; tag: string; run: (e: HTMLElement, h: Tools) => Promise<void> };
type Tools = { type: (e: HTMLElement, t: string) => Promise<void>; undo: (f: () => void) => void; sleep: (ms: number) => Promise<void>; dupe: (e: HTMLElement, n: number) => Promise<void>; add: (after: HTMLElement, t: string) => void };
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const JOBS: Job[] = [
  { who: 0, sel: ".intro-say", tag: "Headline", run: (e, h) => h.type(e, pick(["I design for the 3 am moment first.", "I design for whoever is awake.", "I design. Then I nap. Then I design."])) },
  { who: 2, sel: ".intro-name h1", tag: "Name", run: (e, h) => h.type(e, pick(["Disha Uniyall", "Disha Uniyal_final_v2", "Dishaa!!"])) },
  { who: 1, sel: ".fo-bonsai", tag: "⌘D", run: (e, h) => h.dupe(e, 3) },
  { who: 3, sel: ".intro-p", tag: "Paragraph", run: async (e, h) => { const f = e.style.fontSize; h.undo(() => { e.style.fontSize = f; }); e.style.fontSize = "26px"; await h.sleep(500); await h.type(e, "Now I can read it."); } },
  { who: 2, sel: ".intro-cta .btn", tag: "Button", run: async (e, h) => { h.add(e, "Call Papa"); await h.sleep(600); } },
  { who: 0, sel: ".fo-lamp", tag: "Rotate", run: async (e, h) => { const s = e.style.rotate; h.undo(() => { e.style.rotate = s; }); e.style.transition = "rotate .8s"; e.style.rotate = "190deg"; await h.sleep(900); } },
  { who: 1, sel: ".intro-cta .btn", tag: "Button", run: async (e, h) => { h.add(e, pick(["I’ve got it", "Add both ₹529"])); await h.sleep(600); } },
  { who: 3, sel: ".fo-quest", tag: "⌘D", run: (e, h) => h.dupe(e, 3) },
  { who: 0, sel: ".intro-now .now-chip", tag: "Status", run: (e, h) => h.type(e, pick(["open to new naps", "please feed the baby"])) },
  { who: 1, sel: ".intro-face", tag: "Replace image", run: async (e, h) => { const i = e as HTMLImageElement, s = i.src; h.undo(() => { i.src = s; }); i.src = asset("shelf/bird.webp"); await h.sleep(600); } },
  { who: 2, sel: ".fo-bird", tag: "⌘D", run: (e, h) => h.dupe(e, 5) },
];

export default function Rogue() {
  const path = usePathname();
  const [on, setOn] = useState(false), [ended, setEnded] = useState(false);
  const layer = useRef<HTMLDivElement>(null);
  useEffect(() => { const f = () => setOn(true); window.addEventListener("rogue", f); return () => window.removeEventListener("rogue", f); }, []);
  useEffect(() => { if (path !== "/") setOn(false); }, [path]);
  useEffect(() => {
    if (!on) return;
    setEnded(false); window.dispatchEvent(new CustomEvent("stage", { detail: "hero" })); document.body.classList.add("rogue");
    const L = layer.current!, undo: (() => void)[] = []; let live = true;
    const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
    const h: Tools = {
      sleep, undo: (f) => undo.push(f),
      type: async (e, t) => { const n = [...e.childNodes], c = document.createElement("span"); undo.push(() => { c.remove(); n.forEach((x) => { if (x instanceof HTMLElement || x instanceof SVGElement) x.style.display = ""; else x.textContent = keep.get(x) ?? ""; }); });
        const keep = new Map(n.map((x) => [x, x.textContent] as const)); n.forEach((x) => { if (x instanceof HTMLElement || x instanceof SVGElement) x.style.display = "none"; else x.textContent = ""; }); e.append(c);
        for (let i = 1; i <= t.length && live; i++) { c.textContent = t.slice(0, i); await sleep(45); } },
      dupe: async (e, n) => { const r = e.getBoundingClientRect(); for (let i = 0; i < n && live; i++) { const c = e.cloneNode(true) as HTMLElement; c.className = "rogue-copy"; c.removeAttribute("role"); c.removeAttribute("tabindex");
        c.style.cssText = `left:${Math.min(innerWidth - 90, Math.max(-20, r.left + (Math.random() - 0.5) * innerWidth * 0.8))}px;top:${Math.random() * (innerHeight - 220) + 20}px;width:${r.width * (0.5 + Math.random() * 0.7)}px;rotate:${Math.random() * 120 - 60}deg;filter:hue-rotate(${Math.random() * 320}deg)`; L.prepend(c); undo.push(() => c.remove()); await sleep(420); } },
      add: (e, t) => { const b = document.createElement("span"); b.className = "btn"; b.textContent = t; e.parentElement!.append(b); undo.push(() => b.remove()); },
    };
    const work = async (who: number) => {
      const n = L.querySelectorAll<HTMLElement>(".cur")[who], box = L.querySelectorAll<HTMLElement>(".cur-box")[who];
      await sleep(700 + who * 600); n.style.opacity = "1";
      for (const j of JOBS.filter((x) => x.who === who)) {
        if (!live) return;
        const e = document.querySelector<HTMLElement>(`main ${j.sel}`); if (!e || !e.getBoundingClientRect().width) continue;
        const at = () => { const r = e.getBoundingClientRect(); n.style.transform = `translate(${Math.min(innerWidth - 130, r.right - 6)}px,${r.bottom - 6}px)`; box.style.cssText = `left:${r.left - 6}px;top:${r.top - 5}px;width:${r.width + 12}px;height:${r.height + 10}px;--accent:${PEOPLE[who].c};opacity:1`; };
        const r = e.getBoundingClientRect(); n.style.transform = `translate(${Math.min(innerWidth - 130, r.right - 6)}px,${r.bottom - 6}px)`; await sleep(1300); if (!live) return;
        box.querySelector(".cur-tag")!.textContent = j.tag; at(); const t = setInterval(at, 90); await j.run(e, h); await sleep(700); clearInterval(t); box.style.opacity = "0"; await sleep(500);
      }
    };
    Promise.all(PEOPLE.map((_, i) => work(i))).then(() => { if (live) setEnded(true); });
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOn(false); };
    window.addEventListener("keydown", k);
    return () => { live = false; window.removeEventListener("keydown", k); undo.reverse().forEach((f) => f()); document.body.classList.remove("rogue"); };
  }, [on]);
  if (!on) return null;
  return (
    <>
      <div className="rogue-layer" ref={layer} aria-hidden>
        {PEOPLE.map((p) => <div key={p.name} className="cur-box sel"><i /><i /><i /><i /><span className="cur-tag" /></div>)}
        {PEOPLE.map((p, i) => <div className="cur" key={p.name} style={{ color: p.c, transform: `translate(${i * 300 + 60}px, 105vh)` }}><Arrow /><span className="cur-name"><Face p={p} />{p.name}</span></div>)}
      </div>
      <div className="rogue-bar" role="status">{ended ? "They’re very proud of it." : "They mean well…"}<button onClick={() => setOn(false)}>Undo everything<kbd>Esc</kbd></button></div>
    </>
  );
}
