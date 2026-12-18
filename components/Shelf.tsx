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

/** Memory game: six pairs of illustrated tiles */
const FACES = ["gumball", "moon", "cat", "mushroom", "fishbowl", "teapot", "dog", "sun"];
const LEVELS = [
  { name: "Easy", pairs: 3, cols: 3, peek: 3 },
  { name: "Medium", pairs: 6, cols: 4, peek: 3 },
  { name: "Hard", pairs: 8, cols: 4, peek: 4 },
];
const deal = (n: number) => {
  const pick = [...FACES].sort(() => Math.random() - 0.5).slice(0, n);
  return [...pick, ...pick].map((f, i) => ({ f, k: i, r: Math.random() })).sort((x, y) => x.r - y.r);
};
function MemoryGame() {
  const [lv, setLv] = useState(0);
  const L = LEVELS[lv];
  const [cards, setCards] = useState(() => deal(LEVELS[0].pairs));
  const [up, setUp] = useState<number[]>([]);
  const [won, setWon] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [peek, setPeek] = useState(LEVELS[0].peek);
  useEffect(() => {
    if (peek <= 0) return;
    const t = setTimeout(() => setPeek((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [peek]);
  const begin = (n: number) => { setLv(n); setCards(deal(LEVELS[n].pairs)); setUp([]); setWon([]); setMoves(0); setPeek(LEVELS[n].peek); };
  const flip = (i: number) => {
    if (peek > 0 || up.length === 2 || up.includes(i) || won.includes(cards[i].f)) return;
    const next = [...up, i];
    setUp(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = next;
      if (cards[a].f === cards[b].f) setTimeout(() => { setWon((w) => [...w, cards[a].f]); setUp([]); }, 450);
      else setTimeout(() => setUp([]), 900);
    }
  };
  const done = won.length === L.pairs;
  const par = L.pairs + Math.ceil(L.pairs / 2);
  return (
    <div className="mg">
      <div className="mg-levels" role="tablist" aria-label="Level">
        {LEVELS.map((x, i) => (
          <button key={x.name} type="button" role="tab" aria-selected={i === lv} className={i === lv ? "on" : ""} onClick={() => begin(i)}>{x.name}</button>
        ))}
      </div>
      <div className="mg-bar"><span className="cap">{won.length} of {L.pairs} pairs</span><span className="cap">{peek > 0 ? `Memorise… ${peek}` : `${moves} moves`}</span></div>
      <div className="mg-grid" style={{ gridTemplateColumns: `repeat(${L.cols}, 1fr)` }}>
        {cards.map((c, i) => {
          const shown = peek > 0 || up.includes(i) || won.includes(c.f);
          return (
            <button key={`${lv}-${c.k}`} type="button" className={`mg-t${shown ? " up" : ""}${won.includes(c.f) ? " won" : ""}`} onClick={() => flip(i)} aria-label={shown ? c.f : "Hidden tile"}>
              <span className="mg-in">
                <span className="mg-back" />
                <span className="mg-face"><img src={asset(`memory/${c.f}.webp`)} alt="" /></span>
              </span>
            </button>
          );
        })}
        {done && (
          <div className="mg-done">
            <b>{L.name} cleared in {moves} moves</b>
            <span>{moves <= par ? "Sharp memory." : "Nicely done."}</span>
            <div className="mg-done-btns">
              <button type="button" className="glass-btn" onClick={() => begin(lv)}>Play again</button>
              {lv < LEVELS.length - 1 && <button type="button" className="glass-btn hi" onClick={() => begin(lv + 1)}>Next level</button>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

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
        <Clock />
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
              <p>Glass windows in your own room, like the ones I design for Meta Quest. Fancy a quick round of memory?</p>
              <MemoryGame />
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
