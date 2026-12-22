"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { STOPS } from "@/lib/travel";
import { pageHtml } from "@/lib/pageHtml";
import { PEOPLE, Face, Arrow } from "./People";
const LINES = ["It was here before the 2 am feed.", "I’ve got it! …I haven’t got it.", "Papa, did you delete something?", "Which way is the exit, please?"];
function Frame({ href, label }: { href: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let on = true; const box = ref.current!;
    const fit = () => box.style.setProperty("--s", String(box.clientWidth / 1280)); fit(); const ro = new ResizeObserver(fit); ro.observe(box);
    pageHtml(href).then((t) => { if (on) box.firstElementChild!.innerHTML = t; });
    return () => { on = false; ro.disconnect(); };
  }, [href]);
  return <Link className="lost-f" href={href}><span>{label}</span><div className="lost-box" ref={ref}><div className="cv-inner" inert /></div></Link>;
}
export default function Lost() {
  const path = usePathname(), [n, setN] = useState(0), [at, setAt] = useState("/somewhere-else"); // the address is only known in the browser
  useEffect(() => { if (path.length <= 26) setAt(path); }, [path]);
  useEffect(() => { const t = setInterval(() => setN((x) => x + 1), 3200); return () => clearInterval(t); }, []);
  return (
    <section className="lost">
      <div className="lost-row">{STOPS.map((s) => <Frame key={s.href} {...s} />)}</div>
      <div className="lost-404 sel"><i /><i /><i /><i /><span className="sel-tag">{at}</span><b>404</b><h1>Frame not found</h1><p>Nobody has designed this one yet. Pick a frame above to get back.</p><em>404 × 404</em>
        {PEOPLE.map((p, i) => <div className={`cur lost-c${i}`} key={p.name} style={{ color: p.c }} aria-hidden><Arrow /><span className="cur-name"><Face p={p} />{p.name}</span>{n % 4 === i && <span className="cur-say" style={{ display: "block" }}>{LINES[i]}</span>}</div>)}
      </div>
    </section>
  );
}
