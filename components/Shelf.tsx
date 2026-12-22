"use client";
import { useEffect, useRef, useState } from "react";
import { site, about } from "@/content/site";
import { asset } from "./proto/asset";
import { useMusic } from "@/lib/music";

/* Real objects (cut-outs from product photos) on one long glass shelf that scrolls sideways.
   Positions are in a 1840 × 350 scene; the shelf itself is at y = 300. */
const img = (n: string) => asset(`shelf/${n}.webp`);

// tiny synthesized sounds (no audio files); browsers only allow them after the visitor's first click
let ctx: AudioContext | null = null;
function sfx(kind: "click" | "chirp") {
  try {
    ctx = ctx || new AudioContext();
    if (ctx.state === "suspended") ctx.resume();
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    if (kind === "click") {
      o.type = "square"; o.frequency.setValueAtTime(1800, t); o.frequency.exponentialRampToValueAtTime(600, t + 0.03);
      g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05); o.start(t); o.stop(t + 0.06);
    } else {
      o.type = "sine";
      [0, 0.13].forEach((d) => {
        o.frequency.setValueAtTime(2600, t + d); o.frequency.exponentialRampToValueAtTime(4200, t + d + 0.06); o.frequency.exponentialRampToValueAtTime(3000, t + d + 0.1);
        g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.2, t + d + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.1);
      });
      o.start(t); o.stop(t + 0.26);
    }
  } catch { /* no sound available */ }
}

function Lamp() {
  const [on, setOn] = useState(true);
  const [pull, setPull] = useState(0);
  return (
    <button className={`so so-lamp${on ? " on" : ""}`} aria-pressed={on} aria-label={on ? "Turn the lamp off" : "Turn the lamp on"} onClick={() => { setOn(!on); setPull((p) => p + 1); sfx("click"); }} style={{ left: 120, top: 110, width: 96, height: 190 }}>
      <span className="tip">{on ? "Lights off" : "Lights on"}</span>
      <span className="glow" aria-hidden />
      <img src={img("lamp")} alt="" />
      <img key={pull} className={`chain${pull ? " swing" : ""}`} src={img("lamp-chain")} alt="" />
    </button>
  );
}

function Books() {
  // positions inside the 260 × 148 group, measured from the photo; How Design sits behind Eames
  const books = [
    { n: "book-design", by: "Charlotte & Peter Fiell", txt: "An A to Z of the designers, movements and objects that shaped the last century of design.", l: 0, t: 39, w: 80, h: 103, tilt: -5 },
    { n: "book-how", by: "Sean Adams", txt: "How colour, shape, type and packaging quietly change what we feel and choose.", l: 86, t: 26, w: 96, h: 120, tilt: -2 },
    { n: "book-eames", by: "Gloria Koenig", txt: "The work of Charles and Ray Eames, from moulded plywood chairs to films and their own house.", l: 180, t: 20, w: 82, h: 127, tilt: 4 },
  ];
  return (
    <div className="so so-books" style={{ left: 330, top: 152, width: 260, height: 148 }}>
      {about.shelf.books.slice(0, 3).map((b, i) => (
        <div key={b.title} tabIndex={0} className="book"
          style={{ left: books[i].l, top: books[i].t, width: books[i].w, height: books[i].h, ["--tilt" as string]: `${books[i].tilt}deg`, zIndex: i + 1 }}
          aria-label={`A book I love: ${b.title} by ${books[i].by}. ${books[i].txt}`}>
          <span className="tip tip-book"><b>{b.title}</b><em>{books[i].by}</em>{books[i].txt}</span>
          <img src={img(books[i].n)} alt="" />
        </div>
      ))}
    </div>
  );
}

const POSTS = [40, 646, 960, 1140, 1500, 1820];

/* Trackpads, touch and the arrow keys scroll the shelf natively; this adds dragging with a mouse and two buttons. */
function useShelfScroll() {
  const el = useRef<HTMLDivElement>(null);
  const [end, setEnd] = useState({ l: true, r: false });
  useEffect(() => {
    const n = el.current!; let down = false, moved = false, x = 0, from = 0;
    const edge = () => setEnd((p) => { const l = n.scrollLeft < 4, r = n.scrollLeft > n.scrollWidth - n.clientWidth - 4; return p.l === l && p.r === r ? p : { l, r }; });
    const pd = (e: PointerEvent) => { if (e.pointerType !== "mouse" || e.button) return; down = true; moved = false; x = e.clientX; from = n.scrollLeft; };
    const pm = (e: PointerEvent) => { if (!down) return; const d = e.clientX - x; if (!moved && Math.abs(d) < 6) return; if (!moved) { moved = true; n.classList.add("dragging"); } n.scrollLeft = from - d; };
    const pu = () => { down = false; n.classList.remove("dragging"); };
    const click = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }; // a drag that ends on the lamp should not switch it
    const nodrag = (e: Event) => e.preventDefault();
    edge(); const ro = new ResizeObserver(edge); ro.observe(n);
    n.addEventListener("scroll", edge, { passive: true }); n.addEventListener("pointerdown", pd); n.addEventListener("click", click, true); n.addEventListener("dragstart", nodrag);
    window.addEventListener("pointermove", pm); window.addEventListener("pointerup", pu); window.addEventListener("pointercancel", pu);
    return () => { ro.disconnect(); n.removeEventListener("scroll", edge); n.removeEventListener("pointerdown", pd); n.removeEventListener("click", click, true); n.removeEventListener("dragstart", nodrag); window.removeEventListener("pointermove", pm); window.removeEventListener("pointerup", pu); window.removeEventListener("pointercancel", pu); };
  }, []);
  const go = (d: number) => el.current?.scrollBy({ left: d * el.current.clientWidth * 0.6, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return { el, end, go };
}

export default function Shelf({ hasPhoto }: { hasPhoto?: boolean }) {
  const { el, end, go } = useShelfScroll();
  const music = useMusic();
  const [leaf, setLeaf] = useState(0);
  return (
    <section className="shelf-wrap" aria-label="My shelf — things I like">
      <div ref={el} className={`shelf-scroll${end.l ? " at-l" : ""}${end.r ? " at-r" : ""}`} tabIndex={0} role="group" aria-label="Shelf, scrolls sideways"><div className="scene">
        <div className="gs" aria-hidden>
          {POSTS.map((x) => <i key={x} className="post" style={{ left: x }} />)}
          {POSTS.slice(1).map((x, i) => <b key={x} className="glass" style={{ left: POSTS[i] + 4, top: 300, width: x - POSTS[i] - 8 }} />)}
        </div>
        <Lamp />
        <Books />
        <div className="so so-plant" tabIndex={0} aria-label="A juniper bonsai" onMouseEnter={() => setLeaf((n) => n + 1)} style={{ left: 712, top: 100, width: 181, height: 200 }}>
          <img src={img("bonsai")} alt="" />
          {leaf > 0 && <i key={leaf} className="leaf" aria-hidden style={{ left: 40 + ((leaf * 37) % 80) }} />}
        </div>
        <div className="so so-vm" tabIndex={0} aria-label="A Meta Quest 2 headset" style={{ left: 1575, top: 199, width: 170, height: 101 }}>
          <span className="tip">Meta Quest 2</span>
          <img src={img("quest")} alt="" />
          <i className="wake" aria-hidden />
        </div>
        <div className={`so so-record${music.playing ? " playing" : ""}`} tabIndex={0} role="button" aria-pressed={music.playing} aria-label="Record player, plays a preview of Hotel California by the Eagles" onMouseEnter={music.peek} onMouseLeave={music.unpeek} onClick={music.toggle} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); music.toggle(); } }} style={{ left: 1200, top: 142, width: 240, height: 158 }}>
          <span className="tip tip-np">{music.playing ? <><span className="eq" aria-hidden><i /><i /><i /><i /></span>{music.title}</> : music.failed ? <>{site.songBlocked}</> : <>Click to play · {music.title}</>}</span>
          <img className="in-light" src={img("turntable")} alt="" /><img className="in-dark" src={img("turntable-dark")} alt="" />
          <span className="spin" aria-hidden><span className="disc"><span className="lab" style={{ backgroundImage: `url(${img("label")})` }} /></span></span>
        </div>
        <div className="so so-bird" tabIndex={0} aria-label="An Eames House Bird" onMouseEnter={() => sfx("chirp")} style={{ left: 1015, top: 216, width: 71, height: 84 }}>
          <img src={img("bird")} alt="" />
        </div>
      </div></div>
      {!(end.l && end.r) && <div className="shelf-nav">
        {[-1, 1].map((d) => <button key={d} type="button" aria-label={d < 0 ? "Scroll the shelf left" : "Scroll the shelf right"} disabled={d < 0 ? end.l : end.r} onClick={() => go(d)}><svg viewBox="0 0 16 16" fill="none" aria-hidden><path d={d < 0 ? "M10 3.500 5.500 8l4.500 4.500" : "M6 3.500 10.500 8 6 12.500"} stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round" /></svg></button>)}
      </div>}
    </section>
  );
}
