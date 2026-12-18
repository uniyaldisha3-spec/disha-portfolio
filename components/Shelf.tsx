"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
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

function Lamp({ on, setOn }: { on: boolean; setOn: (v: boolean) => void }) {
  return (
    <button className={`so so-lamp${on ? " on" : ""}`} aria-pressed={on} aria-label={on ? "Turn the lamp off" : "Turn the lamp on"} onClick={() => setOn(!on)} style={{ left: 132, top: 330, width: 96, height: 190 }}>
      <span className="tip">{on ? "Lights off" : "Turn on the lamp"}</span>
      <span className="glow" aria-hidden />
      <img src={img("lamp")} alt="" />
    </button>
  );
}

function Books() {
  // positions inside the 260 × 148 group, measured from the photo; How Design sits behind Eames
  const books = [
    { n: "book-design", l: 0, t: 39, w: 80, h: 103, tilt: -5 },
    { n: "book-how", l: 86, t: 26, w: 96, h: 120, tilt: -2 },
    { n: "book-eames", l: 180, t: 20, w: 82, h: 127, tilt: 4 },
  ];
  return (
    <div className="so so-books" style={{ left: 330, top: 372, width: 260, height: 148 }}>
      {about.shelf.books.slice(0, 3).map((b, i) => (
        <a key={b.title} href={b.href} target="_blank" rel="noopener noreferrer" className="book"
          style={{ left: books[i].l, top: books[i].t, width: books[i].w, height: books[i].h, ["--tilt" as string]: `${books[i].tilt}deg`, zIndex: i + 1 }}
          aria-label={`A book I love: ${b.title}`}>
          <span className="tip">{b.title} ↗</span>
          <img src={img(books[i].n)} alt="" />
        </a>
      ))}
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Shelf({ hasPhoto }: { hasPhoto?: boolean }) {
  // Turning the lamp on turns the shelf into a warm, lamp-lit night scene
  const [night, setNight] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("night", night);
    return () => document.documentElement.classList.remove("night");
  }, [night]);
  return (
    <section className={`shelf-wrap${night ? " night" : ""}`} aria-label="My shelf — things I like">
      <div className="scene">
        <div className="gs" aria-hidden>
          {[40, 320, 600, 880].map((x) => <i key={x} className="post" style={{ left: x }} />)}
          {[300, 520, 740].map((y) => [44, 324, 604].map((x) => <b key={`${x}-${y}`} className="glass" style={{ left: x, top: y, width: 272 }} />))}
        </div>
        <Clock />
        <Lamp on={night} setOn={setNight} />
        <span className="lamplight" aria-hidden />
        <Books />
        <div className="so so-plant" tabIndex={0} aria-label="A juniper bonsai" style={{ left: 650, top: 320, width: 181, height: 200 }}>
          <img src={img("bonsai")} alt="" />
        </div>
        <Link href="/work/lumen" className="so so-vm" aria-label="VR headset — open the Lumen case study" style={{ left: 95, top: 639, width: 170, height: 101 }}>
          <span className="tip">Lumen · mixed reality →</span>
          <img src={img("quest")} alt="" />
        </Link>
        <div className="so so-record" tabIndex={0} aria-label="Record player" style={{ left: 340, top: 582, width: 240, height: 158 }}>
          <span className="tip">Now playing</span>
          <img src={img("turntable")} alt="" />
        </div>
        <div className="so so-bird" tabIndex={0} aria-label="An Eames House Bird" style={{ left: 705, top: 656, width: 71, height: 84 }}>
          <img src={img("bird")} alt="" />
        </div>
      </div>
    </section>
  );
}
