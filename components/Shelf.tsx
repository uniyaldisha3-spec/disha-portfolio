"use client";
import { useEffect, useRef, useState } from "react";
import { site, about } from "@/content/site";
import { asset } from "./proto/asset";

function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

/* Real objects (cut-outs from product photos) on a glass-and-steel wall shelf.
   Positions are in a 900 × 900 scene. */
const img = (n: string) => asset(`shelf/${n}.webp`);

function Clock() {
  const now = useNow();
  let h = 0, m = 0, s = 0, label = "";
  if (now) {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: site.timeZone, hour: "numeric", minute: "numeric", second: "numeric", hour12: false,
    }).formatToParts(now);
    const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
    h = get("hour"); m = get("minute"); s = get("second");
    label = new Intl.DateTimeFormat("en-US", { timeZone: site.timeZone, hour: "numeric", minute: "2-digit" }).format(now);
  }
  return (
    <div className="so so-clock" role="img" aria-label={label ? `My local time is ${label} in ${site.cityLabel}` : "Clock"} style={{ left: 375, top: 6 }}>
      <div className="face">
        <img src={img("clock")} alt="" />
        <svg viewBox="0 0 100 100" aria-hidden>
          <line x1="50" y1="53" x2="50" y2="29" stroke="#f4efe9" strokeWidth="1.7" strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m * 0.5} 50 50)`} />
          <line x1="50" y1="55" x2="50" y2="15" stroke="#f4efe9" strokeWidth="1.2" strokeLinecap="round" transform={`rotate(${m * 6 + s * 0.1} 50 50)`} />
          <line className="sec" x1="50" y1="57" x2="50" y2="13" stroke="#f4efe9" strokeWidth=".6" strokeLinecap="round" transform={`rotate(${s * 6} 50 50)`} />
          <circle cx="50" cy="50" r="1.9" fill="#f4efe9" />
        </svg>
      </div>
      <span className="clock-label"><span aria-hidden>{site.flag}</span> {label || "—"}</span>
    </div>
  );
}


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
    <button className={`so so-lamp${on ? " on" : ""}`} aria-pressed={on} aria-label={on ? "Turn the lamp off" : "Turn the lamp on"} onClick={() => { setOn(!on); setPull((p) => p + 1); sfx("click"); }} style={{ left: 132, top: 330, width: 96, height: 190 }}>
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
    { n: "book-how", by: "Sarah Hyndman", txt: "How colour, shape, type and packaging quietly change what we feel and choose.", l: 86, t: 26, w: 96, h: 120, tilt: -2 },
    { n: "book-eames", by: "Gloria Koenig", txt: "The work of Charles and Ray Eames, from moulded plywood chairs to films and their own house.", l: 180, t: 20, w: 82, h: 127, tilt: 4 },
  ];
  return (
    <div className="so so-books" style={{ left: 330, top: 372, width: 260, height: 148 }}>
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

// eslint-disable-next-line @typescript-eslint/no-unused-vars

// Eagles "Hotel California": Apple's official 30-second preview, looked up in the visitor's browser
function usePreview() {
  const a = useRef<HTMLAudioElement | null>(null);
  const fade = useRef<number>(0);
  const [playing, setPlaying] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  useEffect(() => {
    const u = () => setUnlocked(true);
    window.addEventListener("pointerdown", u, { once: true });
    window.addEventListener("keydown", u, { once: true });
    return () => { window.removeEventListener("pointerdown", u); window.removeEventListener("keydown", u); };
  }, []);
  useEffect(() => {
    const w = window as unknown as Record<string, unknown>;
    w.__pmPreview = (d: { results?: { previewUrl?: string }[] }) => {
      const url = d.results?.[0]?.previewUrl;
      if (!url) return;
      const el = new Audio(url); el.loop = true; el.volume = 0; el.preload = "auto"; a.current = el;
      el.onplay = () => setPlaying(true); el.onpause = () => setPlaying(false);
    };
    const sc = document.createElement("script");
    sc.src = "https://itunes.apple.com/search?term=eagles+hotel+california&entity=song&limit=1&callback=__pmPreview";
    document.body.appendChild(sc);
    return () => { sc.remove(); a.current?.pause(); };
  }, []);
  const to = (target: number) => {
    const el = a.current; if (!el) return;
    cancelAnimationFrame(fade.current);
    if (target > 0 && el.paused) el.play().catch(() => {});
    const step = () => {
      el.volume = Math.max(0, Math.min(1, el.volume + (target > el.volume ? 0.015 : -0.015)));
      if (Math.abs(el.volume - target) > 0.015) fade.current = requestAnimationFrame(step);
      else { el.volume = target; if (target === 0) el.pause(); }
    };
    step();
  };
  return {
    playing, unlocked,
    play: () => { if (unlocked) to(0.22); },
    stop: () => to(0),
    toggle: () => { const el = a.current; if (!el) return; if (el.paused || el.volume < 0.1) to(0.22); else to(0); },
  };
}

export default function Shelf({ hasPhoto }: { hasPhoto?: boolean }) {
  const music = usePreview();
  const [leaf, setLeaf] = useState(0);
  return (
    <section className="shelf-wrap" aria-label="My shelf — things I like">
      <div className="scene">
        <div className="gs" aria-hidden>
          {[40, 320, 600, 880].map((x) => <i key={x} className="post" style={{ left: x }} />)}
          {[300, 520, 740].map((y) => [44, 324, 604].map((x) => <b key={`${x}-${y}`} className="glass" style={{ left: x, top: y, width: 272 }} />))}
        </div>
        <Clock />
        <Lamp />
        <Books />
        <div className="so so-plant" tabIndex={0} aria-label="A juniper bonsai" onMouseEnter={() => setLeaf((n) => n + 1)} style={{ left: 650, top: 320, width: 181, height: 200 }}>
          <img src={img("bonsai")} alt="" />
          {leaf > 0 && <i key={leaf} className="leaf" aria-hidden style={{ left: 40 + ((leaf * 37) % 80) }} />}
        </div>
        <div className="so so-vm" tabIndex={0} aria-label="A Meta Quest 2 headset" style={{ left: 95, top: 639, width: 170, height: 101 }}>
          <span className="tip">Meta Quest 2</span>
          <img src={img("quest")} alt="" />
          <i className="wake" aria-hidden />
        </div>
        <div className="so so-record" tabIndex={0} aria-label="Record player, plays Hotel California by the Eagles" onMouseEnter={music.play} onMouseLeave={music.stop} onFocus={music.play} onBlur={music.stop} onClick={music.toggle} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); music.toggle(); } }} style={{ left: 340, top: 582, width: 240, height: 158 }}>
          <span className="tip tip-np">{music.playing ? <><span className="eq" aria-hidden><i /><i /><i /><i /></span>Hotel California · Eagles</> : <>Click to play · Hotel California</>}</span>
          <img src={img("turntable")} alt="" />
          <span className="spin" aria-hidden><span className="disc"><span className="lab" style={{ backgroundImage: `url(${img("label")})` }} /></span></span>
        </div>
        <div className="so so-bird" tabIndex={0} aria-label="An Eames House Bird" onMouseEnter={() => sfx("chirp")} style={{ left: 705, top: 656, width: 71, height: 84 }}>
          <img src={img("bird")} alt="" />
        </div>
      </div>
    </section>
  );
}
