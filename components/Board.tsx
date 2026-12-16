"use client";
import { useEffect, useRef, useState } from "react";
import { asset } from "./proto/asset";

type Item = { id: string; x: number; y: number; tilt: number; node: React.ReactNode };

const DESIGN_W = 1440;

/* Pieces of real UI from the case studies, cut out at roughly their designed size and
   scattered like Helin's board: no frames, some bleed off the edges. Board is 1440 wide.
   kind: ui = component with a soft native shadow · obj = object / device · dark = dark panel
   (r = corner radius) · icon = app icon · video = looping clip. */
type Piece = { src: string; x: number; y: number; w: number; kind: "ui" | "obj" | "dark" | "icon" | "video"; r?: number; alt: string };
const PIECES: Piece[] = [
  { src: "blu-icons.webp", x: -202, y: 60, w: 585, kind: "ui", alt: "Blu — icon set" },
  { src: "icon-blu.webp", x: 1118, y: 113, w: 165, kind: "icon", alt: "Blu app icon" },
  { src: "blu-cloud.webp", x: 1284, y: 296, w: 142, kind: "obj", alt: "Blu — cloud" },
  { src: "lumen-session.webp", x: 10, y: 467, w: 300, kind: "obj", alt: "Lumen — your session" },
  { src: "saath-offer-help.webp", x: 505, y: 454, w: 210, kind: "obj", alt: "Saath — how would you like to help?" },
  { src: "blu-previsit.webp", x: 872, y: 456, w: 315, kind: "obj", alt: "Blu — pre-visit summary" },
  { src: "lumen-rail.webp", x: 1362, y: 538, w: 72, kind: "obj", alt: "Lumen — support rail" },
  { src: "calendar.webp", x: 848, y: 748, w: 345, kind: "obj", alt: "Calendar" },
  { src: "blu-week.webp", x: 29, y: 930, w: 292, kind: "ui", alt: "Blu — your week" },
  { src: "motion.mp4", x: 512, y: 1212, w: 555, kind: "video", alt: "Motion sketch" },
  { src: "blu-watch.webp", x: 1228, y: 1207, w: 225, kind: "obj", alt: "Blu — sleep on the watch" },
  { src: "saath-timeline.webp", x: 59, y: 1361, w: 292, kind: "dark", r: 22, alt: "Saath — what happened" },
  { src: "lumen-status.webp", x: 588, y: 1620, w: 525, kind: "obj", alt: "Lumen — step bar" },
  { src: "saath-savings.webp", x: 529, y: 1746, w: 172, kind: "obj", alt: "Saath — savings card" },
  { src: "saath-fd.webp", x: 774, y: 1763, w: 172, kind: "obj", alt: "Saath — fixed deposits card" },
  { src: "blu-how-are-you.webp", x: 1075, y: 1749, w: 330, kind: "ui", alt: "Blu — how are you?" },
  { src: "blu-face.webp", x: 101, y: 1927, w: 248, kind: "ui", alt: "Blu — how are you, really?" },
  { src: "blu-tabbar.webp", x: 528, y: 1977, w: 345, kind: "obj", alt: "Blu — tab bar" },
  { src: "saath-alert.webp", x: 1050, y: 1900, w: 360, kind: "dark", r: 22, alt: "Saath — live scam alert" },
  { src: "blu-breathe.webp", x: 546, y: 2101, w: 158, kind: "obj", alt: "Blu — breathe in" },
  { src: "files.webp", x: 875, y: 2164, w: 450, kind: "obj", alt: "Work files" },
  { src: "blu-ask.webp", x: -2, y: 2196, w: 345, kind: "ui", alt: "Blu — Dee asked you" },
  { src: "lumen-toolbar.webp", x: 482, y: 2350, w: 255, kind: "obj", alt: "Lumen — toolbar" },
  { src: "blu-noticed.webp", x: 1058, y: 2409, w: 345, kind: "ui", alt: "Blu noticed" },
];

/* height ÷ width of each piece, used to lay out the phone version */
const AR: Record<string, number> = {"blu-ask.webp": 0.4911, "blu-breathe.webp": 1.0, "blu-cloud.webp": 0.7127, "blu-face.webp": 0.8735, "blu-how-are-you.webp": 0.288, "blu-icons.webp": 0.2268, "blu-noticed.webp": 0.5027, "blu-previsit.webp": 0.6732, "blu-tabbar.webp": 0.2123, "blu-watch.webp": 1.145, "blu-week.webp": 1.0613, "calendar.webp": 1.1265, "files.webp": 0.4511, "icon-blu.webp": 1.0, "lumen-rail.webp": 5.8, "lumen-session.webp": 1.2727, "lumen-status.webp": 0.1376, "lumen-toolbar.webp": 0.2251, "saath-alert.webp": 0.5622, "saath-fd.webp": 1.0583, "saath-offer-help.webp": 2.0865, "saath-savings.webp": 1.0583, "saath-timeline.webp": 0.9257, "motion.mp4": 0.5917};

/* Phone layout: the same pieces, smaller, scattered in two loose staggered columns
   (some bleed off the edges), on a 390-wide design scaled to the screen width. */
const MW = 390;
function jit(i: number, a: number, b: number) {
  const t = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
  return a + (b - a) * t;
}
function mobileLayout() {
  const cols = [0, 0];
  const out: { p: Piece; x: number; y: number; w: number }[] = [];
  PIECES.forEach((p, i) => {
    const big = p.kind === "video" || p.src === "blu-icons.webp";
    let w = big ? 330 : Math.max(64, Math.min(210, p.w * 0.5));
    if (p.src === "lumen-status.webp") w = 300;
    const h = w * (AR[p.src] ?? 1);
    if (big || w > 230) {
      const y = Math.max(...cols) + 26 + jit(i, 0, 10);
      const x = (MW - w) / 2 + jit(i + 3, -30, 30);
      cols[0] = cols[1] = y + h;
      out.push({ p, x, y, w });
      return;
    }
    const c = cols[0] <= cols[1] ? 0 : 1;
    const y = cols[c] + 22 + jit(i, 0, 26);
    const x = c === 0 ? 14 + jit(i + 7, -34, 8) : MW - w - 14 + jit(i + 7, -8, 34);
    cols[c] = y + h;
    out.push({ p, x, y, w });
  });
  return { items: out, height: Math.max(...cols) + 60 };
}
const MOBILE = mobileLayout();

function pieceNode(p: Piece, w: number | string) {
  return p.kind === "video" ? (
    <video className="sk sk-video" src={asset(`sketches/${p.src}`)} style={{ width: w }} autoPlay muted loop playsInline preload="metadata" aria-label={p.alt} />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={`sk sk-${p.kind}`} style={{ width: w, ...(p.r ? { borderRadius: p.r } : {}) }} src={asset(`sketches/${p.src}`)} alt={p.alt} loading="lazy" draggable={false} />
  );
}

function initialItems(): Item[] {
  return PIECES.map((p) => ({
    id: p.src, x: p.x, y: p.y, tilt: 0,
    node:
      p.kind === "video" ? (
        <video className="sk sk-video" src={asset(`sketches/${p.src}`)} width={p.w} autoPlay muted loop playsInline preload="metadata" aria-label={p.alt} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={`sk sk-${p.kind}`} style={p.r ? { borderRadius: p.r } : undefined} src={asset(`sketches/${p.src}`)} alt={p.alt} width={p.w} loading="lazy" draggable={false} />
      ),
  }));
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Board({ images, children }: { images?: string[]; children: React.ReactNode }) {
  const [items, setItems] = useState(() => initialItems());
  const [z, setZ] = useState<Record<string, number>>({});
  const [offset, setOffset] = useState(0);
  const [dragId, setDragId] = useState<string | null>(null);
  const top = useRef(1);
  const start = useRef({ px: 0, py: 0, ox: 0, oy: 0 });
  const boardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fit = () => setOffset(((boardRef.current?.clientWidth ?? DESIGN_W) - DESIGN_W) / 2);
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const isControl = (t: EventTarget | null) => !!(t as HTMLElement)?.closest?.("button, a, input");

  const onItemDown = (e: React.PointerEvent, it: Item) => {
    if (isControl(e.target)) return;
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    start.current = { px: e.clientX, py: e.clientY, ox: it.x, oy: it.y };
    setDragId(it.id);
    setZ((m) => ({ ...m, [it.id]: ++top.current }));
  };
  const onItemMove = (e: React.PointerEvent, id: string) => {
    if (dragId !== id) return;
    const dx = e.clientX - start.current.px, dy = e.clientY - start.current.py;
    setItems((arr) => arr.map((i) => (i.id === id ? { ...i, x: start.current.ox + dx, y: start.current.oy + dy } : i)));
  };
  const endItem = () => setDragId(null);


  return (
    <>
      <div
        ref={boardRef}
        className="board"
      >
        <div className="board-layer">
          {children}
          {items.map((it) => (
            <div
              key={it.id}
              className={`sketch${dragId === it.id ? " dragging" : ""}`}
              style={{ left: offset + it.x, top: it.y, zIndex: z[it.id] ?? 1, ["--tilt" as string]: `${it.tilt}deg` }}
              onPointerDown={(e) => onItemDown(e, it)}
              onPointerMove={(e) => onItemMove(e, it.id)}
              onPointerUp={endItem}
              onPointerCancel={endItem}
            >
              {it.node}
            </div>
          ))}
        </div>
      </div>

      {/* Phones: a scattered (not draggable) version of the board */}
      <div className="sketch-scatter" style={{ height: `calc(var(--u) * ${Math.round(MOBILE.height)})` }}>
        {MOBILE.items.map(({ p, x, y, w }) => (
          <div key={p.src} className="sketch" style={{ left: `calc(var(--u) * ${Math.round(x)})`, top: `calc(var(--u) * ${Math.round(y)})` }}>
            {pieceNode(p, `calc(var(--u) * ${Math.round(w)})`)}
          </div>
        ))}
      </div>
    </>
  );
}
