"use client";
/* Things from the shelf, floating around the intro. All can be dragged; the lamp and the record player work. */
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { useMusic } from "@/lib/music";
import { asset } from "./proto/asset";

const img = (n: string) => asset(`shelf/${n}.webp`);
export function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => { setNow(new Date()); const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);
  if (!now) return { h: 10, m: 10, s: 0, label: "" };
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: site.timeZone, hour: "numeric", minute: "numeric", second: "numeric", hour12: false }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return { h: get("hour"), m: get("minute"), s: get("second"), label: new Intl.DateTimeFormat("en-US", { timeZone: site.timeZone, hour: "numeric", minute: "2-digit" }).format(now) };
}
function Obj({ name, tip, k, onTap, label, on, children }: { name: string; tip: string; k: number; onTap?: () => void; label: string; on?: boolean; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const d = useRef({ down: false, moved: false, x: 0, y: 0, ox: 0, oy: 0 });
  const tap = () => { if (!d.current.moved) onTap?.(); };
  return (
    <div ref={ref} className={`fo fo-${name}${on ? " on" : ""}`} style={{ ["--k" as string]: k }}
      {...(onTap ? { role: "button", tabIndex: 0, "aria-pressed": !!on, "aria-label": label, onKeyDown: (e: React.KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onTap(); } } } : { "aria-hidden": true })}
      onPointerDown={(e) => { if (e.button) return; const s = d.current; Object.assign(s, { down: true, moved: false, x: e.clientX - s.ox, y: e.clientY - s.oy }); e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={(e) => { const s = d.current; if (!s.down) return; const x = e.clientX - s.x, y = e.clientY - s.y; if (!s.moved && Math.hypot(x - s.ox, y - s.oy) < 5) return; s.moved = true; s.ox = x; s.oy = y; ref.current!.style.translate = `${x}px ${y}px`; }}
      onPointerUp={() => { d.current.down = false; }} onPointerCancel={() => { d.current.down = false; }} onClick={tap}>
      <span className="fo-in">{children}</span><em className="fo-tip">{tip}</em>
    </div>
  );
}

export default function HeroObjects() {
  const root = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);
  const [pull, setPull] = useState(0);
  const music = useMusic();
  useEffect(() => {
    const mv = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; const s = root.current?.style; s?.setProperty("--px", String((e.clientX / innerWidth - 0.5) * -2)); s?.setProperty("--py", String((e.clientY / innerHeight - 0.5) * -2)); };
    window.addEventListener("pointermove", mv);
    return () => window.removeEventListener("pointermove", mv);
  }, []);
  /* eslint-disable @next/next/no-img-element */
  return (
    <div ref={root} className="fos">
      <Obj name="quest" k={12} tip="Meta Quest 2" label=""><img src={img("quest")} alt="" draggable={false} /></Obj>
      <Obj name="bird" k={14} tip="House bird" label=""><img src={img("bird")} alt="" draggable={false} /></Obj>
      <Obj name="bonsai" k={8} tip="Bonsai" label=""><img src={img("bonsai")} alt="" draggable={false} /></Obj>
      <Obj name="lamp" k={8} on={lit} tip={lit ? "Lamp off" : "Lamp on"} label="Lamp" onTap={() => { setLit(!lit); setPull(pull + 1); }}>
        <i className="fo-glow" /><img src={img("lamp")} alt="" draggable={false} /><img key={pull} className={`fo-chain${pull ? " swing" : ""}`} src={img("lamp-chain")} alt="" draggable={false} />
      </Obj>
      <Obj name="record" k={10} on={music.playing} tip={music.playing ? music.title : music.failed ? site.songBlocked : "Play Hotel California"} label="Record player" onTap={music.toggle}>
        <img className="in-light" src={img("turntable")} alt="" draggable={false} /><img className="in-dark" src={img("turntable-dark")} alt="" draggable={false} /><span className="fo-spin"><b /></span>
      </Obj>
    </div>
  );
}
