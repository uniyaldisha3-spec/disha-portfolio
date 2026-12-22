"use client";
/* Live cursors, About page only. One visitor at a time comes in from the side, selects something
   marked data-by / data-note, says a line about it and leaves. They say hello if you come close. */
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { PEOPLE, Face, Arrow, useGaze } from "./People";

const PANELS: Record<string, [string, React.ReactNode]> = {
  ease: ["Animation", <><b>Ease out</b><svg viewBox="0 0 120 60"><path d="M4 8h112M4 54h112" stroke="#555" strokeDasharray="3 3" /><path className="pn-curve" d="M4 54C30 54 40 8 116 8" fill="none" stroke="#5aa2ff" strokeWidth="2.500" pathLength="1" /></svg></>],
  space: ["Auto layout", <><b>Vertical, gap 24</b><span className="pn-bars"><i /><i /><i /></span></>],
  color: ["Fill", <><b>Link blue</b><span className="pn-sw"><i style={{ background: "#1d7ff0" }} /><i style={{ background: "#4d9dff" }} /><i style={{ background: "#c23b88" }} /><i style={{ background: "#23834a" }} /></span></>],
  type: ["Text", <><b>Geist, Medium</b><span className="pn-type">Aa</span></>],
};

export default function Company() {
  const path = usePathname();
  const [panel, setPanel] = useState("");
  const layer = useRef<HTMLDivElement>(null);
  const quiet = path !== "/about";
  useGaze();

  useEffect(() => {
    const L = layer.current;
    if (!L || quiet || matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 900px)").matches) return;
    let live = true, busy = -1;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms)), rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const curs = [...L.querySelectorAll<HTMLElement>(".cur")], box = L.querySelector<HTMLElement>(".cur-box")!, tag = box.querySelector<HTMLElement>(".cur-tag")!;
    const go = (i: number, x: number, y: number) => { curs[i].style.transform = `translate(${x}px,${y}px)`; };
    const edge = (i: number) => { const m = (innerWidth - 1000) / 2; go(i, Math.random() < 0.5 ? rnd(14, Math.max(24, m - 130)) : innerWidth - rnd(130, Math.max(150, m - 14)), rnd(90, innerHeight - 170)); };
    const say = (i: number, t: string) => { const s = curs[i].querySelector<HTMLElement>(".cur-say")!; s.textContent = t; s.style.display = t ? "block" : "none"; };
    const done = new Set<Element>();
    const inView = (e: Element) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.top > 70 && r.top + Math.min(r.height, 260) < innerHeight - 110; };
    const rogue = () => document.body.classList.contains("rogue");

    const point = async (i: number, e: HTMLElement) => {
      busy = i; done.add(e);
      const own = e.closest<HTMLElement>(".sel"), host = own ?? e, col = e.closest<HTMLElement>(".ab-col, .ab-row > div"); // text that is already selected keeps one box, recoloured
      let r = host.getBoundingClientRect();
      const side = () => Math.max(r.right, col?.getBoundingClientRect().right ?? 0), right = () => Math.min(side() + 16, innerWidth - 250); // stay beside the column, not on the words
      go(i, right(), r.top - 30); await sleep(1500);
      const y0 = scrollY, ok = () => live && !rogue() && Math.abs(scrollY - y0) < 8;
      if (ok()) {
        r = host.getBoundingClientRect(); go(i, right(), r.top - 30);
        const px = own ? 0 : 8, py = own ? 0 : 6;
        box.style.cssText = `left:${r.left - px}px;top:${r.top - py}px;width:${r.width + px * 2}px;height:${r.height + py * 2}px;--accent:${PEOPLE[i].c};opacity:1`;
        tag.textContent = e.dataset.tag ?? "Text";
        const p = e.dataset.panel ?? "", el = L.querySelector<HTMLElement>(".cur-panel")!;
        if (p && side() + 230 < innerWidth) { el.style.left = `${side() + 28}px`; el.style.top = `${r.top + 62}px`; setPanel(p); }
        const t = Number(e.dataset.by) === i ? e.dataset.note ?? "" : "";
        for (let k = 1; k <= t.length && ok(); k++) { say(i, t.slice(0, k)); await sleep(32); }
        for (let k = 0; k < (t ? 24 : 12) && ok(); k++) await sleep(100);
      }
      say(i, ""); box.style.opacity = "0"; setPanel(""); busy = -1;
    };
    const visits = async () => {
      await sleep(3500);
      let last = -1;
      while (live) {
        const all = [...document.querySelectorAll<HTMLElement>("main [data-note]")].filter((x) => !done.has(x) && inView(x));
        const e = all.find((x) => Number(x.dataset.by) !== last) ?? all[0];
        if (!e || rogue()) { await sleep(900); continue; }
        const i = last = Number(e.dataset.by);
        edge(i); await sleep(60); curs[i].style.opacity = "1"; await sleep(500);
        await point(i, e);
        edge(i); await sleep(1500);
        if (!curs[i].classList.contains("boo")) curs[i].style.opacity = "0";
        await sleep(rnd(5000, 8000));
      }
    };
    visits();

    /* come close and they notice */
    const last = PEOPLE.map(() => 0); let chk = 0;
    const near = (ev: PointerEvent) => {
      const now = performance.now(); if (now - chk < 120 || rogue()) return; chk = now;
      curs.forEach((n, i) => {
        if (i === busy || now - last[i] < 9000 || n.style.opacity !== "1") return;
        const r = n.getBoundingClientRect(); if (Math.hypot(ev.clientX - r.left - 40, ev.clientY - r.top - 25) > 62) return;
        last[i] = now; const h = PEOPLE[i].hi; say(i, h[Math.floor(Math.random() * h.length)]); n.classList.add("boo");
        setTimeout(() => { n.classList.remove("boo"); if (busy !== i) { say(i, ""); if (live) edge(i); } }, 1900);
      });
    };
    window.addEventListener("pointermove", near, { passive: true });
    return () => { live = false; window.removeEventListener("pointermove", near); box.style.opacity = "0"; setPanel(""); curs.forEach((n, i) => { n.style.opacity = "0"; say(i, ""); }); };
  }, [quiet, path]);

  return (
    <>
      <div className="cur-layer" ref={layer} aria-hidden>
        <div className="cur-box sel"><i /><i /><i /><i /><span className="cur-tag" /></div>
        <div className={`cur-panel${panel ? " open" : ""}`}>{panel && PANELS[panel] && <><small>{PANELS[panel][0]}</small>{PANELS[panel][1]}</>}</div>
        {PEOPLE.map((p, i) => (
          <div className="cur" key={p.name} style={{ color: p.c, transform: `translate(${i % 2 ? 1400 : -160}px, ${180 + i * 130}px)` }}>
            <Arrow /><span className="cur-name"><Face p={p} />{p.name}</span><span className="cur-say" />
          </div>
        ))}
      </div>
    </>
  );
}
