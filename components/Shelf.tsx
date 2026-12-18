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

type Act = { active: string | null; toggle: (id: string) => void };

/** A small glass note that pops up next to an object */
function Note({ x, y, w = 240, children, onClose }: { x: number; y: number; w?: number; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="so-note" style={{ left: x, top: y, width: w }} role="dialog" onClick={(e) => e.stopPropagation()}>
      <button type="button" className="so-note-x" onClick={onClose} aria-label="Close">×</button>
      {children}
    </div>
  );
}

const DAY = [
  ["9:00", "Sketching on paper, coffee first"],
  ["11:00", "Research calls and notes"],
  ["14:00", "Prototyping in Figma"],
  ["18:00", "Testing with real people"],
  ["23:00", "One more iteration…"],
];
const PROCESS = ["Listen first", "Find the hardest moment", "Sketch many, keep one", "Prototype early", "Test with real people", "Keep it calm"];
const TAKEAWAYS = [
  "Good design outlives its trend. I try to make things that still make sense in ten years.",
  "Design shapes how people feel before it shapes what they decide, so I design for the feeling first.",
  "“The details are not the details. They make the design.” — Charles Eames",
];
const FACTS = [
  "The first computer mouse, built by Douglas Engelbart’s team in 1964, was a wooden box with one button.",
  "Helvetica launched in 1957 under a different name: Neue Haas Grotesk.",
  "The hamburger menu icon was drawn by Norm Cox for the Xerox Star in 1981.",
  "Susan Kare designed the original Macintosh icons on graph paper.",
  "The Nike swoosh was designed by a student, Carolyn Davidson, for $35.",
  "Coca-Cola’s script logo was handwritten by the company’s bookkeeper, Frank Mason Robinson.",
  "Comic Sans was made in 1994 for a cartoon dog in Microsoft Bob.",
  "The first emoji set, 176 tiny icons, was designed by Shigetaka Kurita in 1999.",
  "Post-it Notes came from a glue that was meant to be super strong, and wasn’t.",
  "Harry Beck’s London Underground map ignores real distances, and that’s why it works.",
  "The Bauhaus school only existed for 14 years, from 1919 to 1933.",
  "The Eiffel Tower was meant to stand for just 20 years.",
  "Fitts’s law: bigger, closer targets are faster to hit, which is why screen corners are prime real estate.",
  "Hick’s law: the more choices you show, the longer people take to decide.",
  "The aesthetic-usability effect: people find good-looking things easier to use, even when they aren’t.",
  "The “save” icon is still a floppy disk, a thing many people have never held.",
  "Ray Tomlinson picked the @ sign for email in 1971 because it wasn’t in anyone’s name.",
  "The Eames House Bird on this shelf is based on a folk-art blackbird Charles and Ray Eames kept at home.",
  "Fun fact about me: I can’t design without Paramore on loop.",
];

const SONG = { title: "Hard Times", artist: "Paramore", href: "https://music.apple.com/search?term=Paramore%20Hard%20Times" };

/** Tiny mixed-reality game: pop the glass bubbles before time runs out */
function BubbleGame() {
  const [state, setState] = useState<"idle" | "play" | "done">("idle");
  const [score, setScore] = useState(0);
  const [left, setLeft] = useState(15);
  const [bubbles, setBubbles] = useState<{ id: number; x: number; s: number; d: number; hue: number; pop?: boolean }[]>([]);
  const nid = useRef(0);
  useEffect(() => {
    if (state !== "play") return;
    const spawn = setInterval(() => {
      const id = ++nid.current;
      setBubbles((b) => [...b.slice(-14), { id, x: 6 + Math.random() * 80, s: 26 + Math.random() * 26, d: 2.6 + Math.random() * 1.8, hue: [200, 140, 320, 40][id % 4] }]);
    }, 420);
    const t = setInterval(() => setLeft((l) => { if (l <= 1) { setState("done"); return 0; } return l - 1; }), 1000);
    return () => { clearInterval(spawn); clearInterval(t); };
  }, [state]);
  const start = () => { setScore(0); setLeft(15); setBubbles([]); setState("play"); };
  return (
    <div className="bg">
      <div className="bg-bar"><span className="cap">{score} popped</span>{state === "play" && <span className="cap">{left}s</span>}</div>
      <div className="bg-field">
        {state === "play" && bubbles.map((b) => (
          <button key={b.id} type="button" className="bg-b" aria-label="Pop" style={{ left: `${b.x}%`, width: b.s, height: b.s, animationDuration: `${b.d}s`, ["--h" as string]: b.hue }}
            data-pop={b.pop ? "" : undefined} disabled={b.pop}
            onClick={() => { setScore((x) => x + 1); setBubbles((arr) => arr.map((z) => (z.id === b.id ? { ...z, pop: true } : z))); setTimeout(() => setBubbles((arr) => arr.filter((z) => z.id !== b.id)), 260); }}
            onAnimationEnd={(e) => e.animationName === "rise" && setBubbles((arr) => arr.filter((z) => z.id !== b.id))} />
        ))}
        {state !== "play" && (
          <div className="bg-msg">
            {state === "idle" && <><b>Pop the bubbles</b><span>As many as you can in 15 seconds</span></>}
            {state === "done" && <><b>{score} popped</b><span>{score >= 15 ? "Spatial pro." : score >= 8 ? "Nice reflexes." : "Warm-up round. Try again?"}</span></>}
            <button type="button" className="glass-btn" onClick={start}>{state === "idle" ? "Start" : "Play again"}</button>
          </div>
        )}
      </div>
    </div>
  );
}

function Clock({ active, toggle }: Act) {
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
    <div className={`so so-clock${active === "clock" ? " spin" : ""}`} role="button" tabIndex={0} aria-label={label ? `My local time is ${label} in ${site.cityLabel}. Open a day in my life` : "Clock"} style={{ left: 375, top: 6 }} onClick={() => toggle("clock")}>
      <span className="tip">A day in my life</span>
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
      {active === "clock" && (
        <Note x={190} y={10} w={250} onClose={() => toggle("clock")}>
          <b className="so-note-t">A day in my life</b>
          <ul className="so-day">{DAY.map(([t, d]) => <li key={t}><span>{t}</span>{d}</li>)}</ul>
        </Note>
      )}
    </div>
  );
}

function Lamp() {
  const [on, setOn] = useState(true);
  return (
    <button className={`so so-lamp${on ? " on" : ""}`} aria-pressed={on} aria-label={on ? "Turn the lamp off" : "Turn the lamp on"} onClick={() => setOn(!on)} style={{ left: 132, top: 330, width: 96, height: 190 }}>
      <span className="tip">{on ? "Lights off" : "Lights on"}</span>
      <span className="glow" aria-hidden />
      <img src={img("lamp")} alt="" />
    </button>
  );
}

function Books({ active, toggle }: Act) {
  // positions inside the 260 × 148 group, measured from the photo; How Design sits behind Eames
  const books = [
    { n: "book-design", l: 0, t: 39, w: 80, h: 103, tilt: -5 },
    { n: "book-how", l: 86, t: 26, w: 96, h: 120, tilt: -2 },
    { n: "book-eames", l: 180, t: 20, w: 82, h: 127, tilt: 4 },
  ];
  return (
    <div className="so so-books" style={{ left: 330, top: 372, width: 260, height: 148 }}>
      {about.shelf.books.slice(0, 3).map((b, i) => (
        <button type="button" key={b.title} className={`book${active === `book${i}` ? " open" : ""}`}
          style={{ left: books[i].l, top: books[i].t, width: books[i].w, height: books[i].h, ["--tilt" as string]: `${books[i].tilt}deg`, zIndex: i + 1 }}
          aria-label={`A book I love: ${b.title}. Read what I took from it`} onClick={() => toggle(`book${i}`)}>
          <span className="tip">{b.title}</span>
          <img src={img(books[i].n)} alt="" />
        </button>
      ))}
      {about.shelf.books.slice(0, 3).map((b, i) => active === `book${i}` && (
        <Note key={b.title} x={-10 + i * 20} y={-150} w={280} onClose={() => toggle(`book${i}`)}>
          <span className="so-note-k">What I took from it</span>
          <b className="so-note-t">{b.title}</b>
          <p>{TAKEAWAYS[i]}</p>
        </Note>
      ))}
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Shelf({ hasPhoto }: { hasPhoto?: boolean }) {
  const [active, setActive] = useState<string | null>(null);
  const [steps, setSteps] = useState(0);
  const [chirps, setChirps] = useState(0);
  const [hop, setHop] = useState(0);
  const toggle = (id: string) => setActive((a) => (a === id ? null : id));
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  const act = { active, toggle };
  return (
    <section className="shelf-wrap" aria-label="My shelf — things I like">
      <div className={`scene${active === "mr" ? " mr" : ""}`} onClick={(e) => { if (e.target === e.currentTarget) setActive(null); }}>
        <div className="gs" aria-hidden>
          {[40, 320, 600, 880].map((x) => <i key={x} className="post" style={{ left: x }} />)}
          {[300, 520, 740].map((y) => [44, 324, 604].map((x) => <b key={`${x}-${y}`} className="glass" style={{ left: x, top: y, width: 272 }} />))}
        </div>
        <Clock {...act} />
        <Lamp />
        <Books {...act} />
        <div className={`so so-plant${active === "plant" ? " grow" : ""}`} role="button" tabIndex={0} aria-label="A juniper bonsai. Click to see how I work" style={{ left: 650, top: 320, width: 181, height: 200 }}
          onClick={() => { setActive("plant"); setSteps((n) => Math.min(PROCESS.length, n + 1)); }} key={`plant-${steps}`}>
          <span className="tip">How I work</span>
          <img src={img("bonsai")} alt="" />
        </div>
        {active === "plant" && (
          <Note x={560} y={140} w={250} onClose={() => setActive(null)}>
            <span className="so-note-k">How I work · {steps} of {PROCESS.length}</span>
            <ol className="so-steps">{PROCESS.slice(0, steps).map((t, i) => <li key={t} className={i === steps - 1 ? "new" : ""}>{t}</li>)}</ol>
            {steps < PROCESS.length ? <span className="so-note-hint">Click the bonsai again to grow the next step</span> : <span className="so-note-hint">That’s the whole tree.</span>}
          </Note>
        )}
        <div className="so so-vm" role="button" tabIndex={0} aria-label="A Meta Quest 2 headset. Click to step into mixed reality" style={{ left: 95, top: 639, width: 170, height: 101 }} onClick={() => toggle("mr")}>
          <span className="tip">Put it on</span>
          <img src={img("quest")} alt="" />
        </div>
        {active === "mr" && (
          <div className="so-mr-wrap" onClick={(e) => e.stopPropagation()}>
            <div className="so-mr">
              <span className="so-mr-k">Mixed reality</span>
              <b>Hi, I’m Disha</b>
              <p>Glass windows in your own room, like the ones I design for Meta Quest. A quick game while you’re here?</p>
              <BubbleGame />
            </div>
            <button type="button" className="so-mr-orn" onClick={() => setActive(null)}>Take it off</button>
          </div>
        )}
        <div className={`so so-record${active === "record" ? " playing" : ""}`} role="button" tabIndex={0} aria-label="Record player. Click to play my design song" style={{ left: 340, top: 582, width: 240, height: 158 }} onClick={() => toggle("record")}>
          <span className="tip">{active === "record" ? "Stop" : "Play my design song"}</span>
          <img src={img("turntable")} alt="" />
          <i className="vinyl" aria-hidden />
        </div>
        {active === "record" && (
          <Note x={350} y={470} w={220} onClose={() => setActive(null)}>
            <span className="so-note-k">Now playing <span className="eq" aria-hidden><i /><i /><i /><i /></span></span>
            <b className="so-note-t">{SONG.title}</b>
            <p className="so-note-sub">{SONG.artist} · on loop while I design</p>
            <a href={SONG.href} target="_blank" rel="noopener noreferrer">Listen on Apple Music ↗</a>
          </Note>
        )}
        <div className="so so-bird" role="button" tabIndex={0} aria-label="An Eames House Bird. Click for a fun fact" style={{ left: 705, top: 656, width: 71, height: 84 }}
          onClick={() => { setHop((h) => h + 1); setChirps((c) => c + 1); setActive("bird"); }}>
          <span className="tip">Tweet a fun fact</span>
          <img key={hop} className={hop ? "hop" : ""} src={img("bird")} alt="" />
        </div>
        {active === "bird" && (
          <Note x={590} y={500} w={260} onClose={() => setActive(null)}>
            <span className="so-note-k">Fun fact #{chirps}</span>
            <p key={chirps} className="so-fact">{FACTS[(chirps - 1) % FACTS.length]}</p>
            <button type="button" className="so-more" onClick={() => { setChirps((c) => c + 1); setHop((h) => h + 1); }}>Another one →</button>
          </Note>
        )}
      </div>
    </section>
  );
}
