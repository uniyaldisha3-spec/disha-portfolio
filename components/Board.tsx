"use client";
import { useEffect, useRef, useState } from "react";
import { asset } from "./proto/asset";

type Item = { id: string; x: number; y: number; tilt: number; w?: number; node: React.ReactNode };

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

/* Desktop: one wide wall, one screen tall. Pieces sit in three loose lanes
   (tall pieces span two or three), so people move sideways instead of scrolling down. */
const LANE = 250, LANES = 3, WALL_H = LANE * LANES;
function wallLayout() {
  const cur = [40, 70, 20];
  const out: { p: Piece; x: number; y: number; w: number }[] = [];
  PIECES.forEach((p, i) => {
    let w = p.w * 1.05;
    let h = w * (AR[p.src] ?? 1);
    const span = h <= LANE - 30 ? 1 : h <= LANE * 2 - 30 ? 2 : 3;
    if (h > WALL_H - 40) { w = w * (WALL_H - 40) / h; h = WALL_H - 40; }
    let best = 0, bx = Infinity;
    for (let l = 0; l + span <= LANES; l++) {
      const x = Math.max(...cur.slice(l, l + span));
      if (x < bx) { bx = x; best = l; }
    }
    const slack = span * LANE - h;
    const y = best * LANE + Math.max(10, Math.min(slack - 10, slack * jit(i + 11, 0.2, 0.8)));
    const x = bx + jit(i + 5, 0, 26);
    for (let l = best; l < best + span; l++) cur[l] = x + w + jit(i + l, 40, 76);
    out.push({ p, x, y, w });
  });
  return { items: out, width: Math.max(...cur) + 40 };
}
const WALL = wallLayout();

function initialItems(): Item[] {
  return WALL.items.map(({ p, x, y, w }) => ({
    id: p.src, x, y, tilt: 0, w,
    node:
      p.kind === "video" ? (
        <video className="sk sk-video" src={asset(`sketches/${p.src}`)} width={w} autoPlay muted loop playsInline preload="metadata" aria-label={p.alt} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={`sk sk-${p.kind}`} style={p.r ? { borderRadius: p.r } : undefined} src={asset(`sketches/${p.src}`)} alt={p.alt} width={w} loading="lazy" draggable={false} />
      ),
  }));
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
/* Honeycomb (like the Apple Watch app grid): pieces sit in an offset grid; the ones
   near the middle are big, the ones near the edges shrink and pull in. Drag or
   scroll in any direction to bring others into focus. */
const COLS = 6;
const CELLS = PIECES.map((p, i) => {
  const r = Math.floor(i / COLS), c = i % COLS;
  return { p, col: c + (r % 2 ? 0.5 : 0), row: r };
});
const ROWS = Math.ceil(PIECES.length / COLS);

export default function Board({ images, children }: { images?: string[]; children: React.ReactNode }) {
  const [open, setOpen] = useState<Piece | null>(null);
  const [held, setHeld] = useState<string | null>(null);
  const [grab, setGrab] = useState(false);
  const wallRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLCanvasElement>(null);
  const cells = useRef<Record<string, HTMLDivElement | null>>({});
  // Motion lives in refs and a requestAnimationFrame loop, so nothing re-renders while moving
  const m = useRef({ x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, W: 1440, H: 600, down: false, moved: false, hold: false, id: "", px: 0, py: 0, lx: 0, ly: 0, lt: 0, ox: 0, oy: 0, off: {} as Record<string, { x: number; y: number }>, idleAt: 0 });
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const geo = () => {
    const B = Math.min(m.current.W, m.current.H) * 0.24, gx = B * 1.2, gy = B * 1.12;
    return { B, gx, gy, lx: Math.max(0, ((COLS - 0.5) * gx) / 2 - m.current.W * 0.15), ly: Math.max(0, ((ROWS - 1) * gy) / 2 - m.current.H * 0.1) };
  };
  const clampT = () => {
    const g = geo(), s = m.current;
    s.tx = Math.max(-g.lx, Math.min(g.lx, s.tx));
    s.ty = Math.max(-g.ly, Math.min(g.ly, s.ty));
  };
  useEffect(() => {
    const el = wallRef.current;
    if (!el) return;
    const s = m.current;
    const fit = () => { s.W = el.clientWidth; s.H = el.clientHeight; };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    let raf = 0;
    const tick = () => {
      if (!s.down) {
        // momentum after a flick, then settle
        if (Math.abs(s.vx) + Math.abs(s.vy) > 0.05) { s.tx += s.vx; s.ty += s.vy; s.vx *= 0.88; s.vy *= 0.88; clampT(); s.idleAt = performance.now(); }
        
      }
      s.x += (s.tx - s.x) * 0.16; s.y += (s.ty - s.y) * 0.16;
      const R0 = Math.hypot(s.W / 2, s.H / 2) * 0.62, HX = Math.min(330, s.W * 0.3), HY = 125;
      // fisheye: smooth, continuous compression towards the edges (no jumps)
      const lens = (vx: number, vy: number) => {
        const r = Math.hypot(vx, vy), d = r / R0, f = 1 / (1 + 0.34 * d);
        const x = vx * f, y = vy * f;
        return { x, y, d, n: Math.hypot(x / HX, y / HY) };
      };
      const cv = gridRef.current, ctx = cv?.getContext("2d");
      if (cv && ctx) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        if (cv.width !== Math.round(s.W * dpr)) { cv.width = Math.round(s.W * dpr); cv.height = Math.round(s.H * dpr); }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, s.W, s.H);
        ctx.strokeStyle = "rgba(19,19,19,.05)"; ctx.lineWidth = 1; ctx.beginPath();
        const S = 48, ext = Math.max(s.W, s.H) * 1.6, ox = ((s.x % S) + S) % S, oy = ((s.y % S) + S) % S;
        for (let a = -ext - ox; a <= ext; a += S) {
          for (let b = -ext; b <= ext; b += 24) { const p = lens(a, b); if (b === -ext) ctx.moveTo(s.W / 2 + p.x, s.H / 2 + p.y); else ctx.lineTo(s.W / 2 + p.x, s.H / 2 + p.y); }
        }
        for (let b = -ext - oy; b <= ext; b += S) {
          for (let a = -ext; a <= ext; a += 24) { const p = lens(a, b); if (a === -ext) ctx.moveTo(s.W / 2 + p.x, s.H / 2 + p.y); else ctx.lineTo(s.W / 2 + p.x, s.H / 2 + p.y); }
        }
        ctx.stroke();
      }
      const g = geo(), cx = s.W / 2, cy = s.H / 2;
      for (const c of CELLS) {
        const node = cells.current[c.p.src];
        if (!node) continue;
        const vx = (c.col - (COLS - 0.5) / 2) * g.gx - g.gx * 0.25 - s.x, vy = (c.row - (ROWS - 1) / 2) * g.gy - s.y;
        const L = lens(vx, vy), d = Math.min(2.2, L.d);
        const k = Math.max(0.32, 1 / (1 + 0.5 * d * d));
        // pieces slip quietly under the heading instead of covering it
        const t = Math.min(1, Math.max(0, (L.n - 0.55) / 0.75)), under = t * t * (3 - 2 * t);
        const ar = AR[c.p.src] ?? 1, w = ar > 1 ? g.B / ar : g.B, h = w * ar;
        const o = s.off[c.p.src] ?? { x: 0, y: 0 };
        const lifted = s.hold && s.id === c.p.src;
        node.style.width = `${w}px`;
        node.style.transform = `translate3d(${cx + L.x - w / 2 + o.x}px, ${cy + L.y - h / 2 + o.y}px, 0) scale(${lifted ? Math.max(k, 0.9) * 1.06 : k})`;
        node.style.opacity = String(Math.min(1, Math.max(0, (2.1 - d) * 1.6)) * (0.08 + 0.92 * under));
        node.style.zIndex = lifted ? "999" : String(Math.round(k * 100));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      s.tx += e.deltaX; s.ty += e.deltaY; s.vx = s.vy = 0; clampT(); s.idleAt = performance.now();
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => { cancelAnimationFrame(raf); ro.disconnect(); el.removeEventListener("wheel", onWheel); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Tap a piece to open it, press and hold to pick it up, drag anywhere else to move the grid
  const onDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const s = m.current;
    const id = (e.target as HTMLElement).closest<HTMLElement>("[data-id]")?.dataset.id ?? "";
    Object.assign(s, { down: true, moved: false, hold: false, id, px: e.clientX, py: e.clientY, lx: e.clientX, ly: e.clientY, lt: performance.now(), ox: s.tx, oy: s.ty, vx: 0, vy: 0, idleAt: 0 });
    setGrab(true);
    if (id) timer.current = setTimeout(() => {
      const o = s.off[id] ?? { x: 0, y: 0 };
      s.hold = true; s.ox = o.x; s.oy = o.y; setHeld(id);
    }, 260);
  };
  const onMove = (e: React.PointerEvent) => {
    const s = m.current;
    if (!s.down) return;
    const dx = e.clientX - s.px, dy = e.clientY - s.py;
    if (!s.moved && Math.abs(dx) + Math.abs(dy) > 4) { s.moved = true; if (!s.hold && timer.current) clearTimeout(timer.current); }
    if (s.hold) { s.off[s.id] = { x: s.ox + dx, y: s.oy + dy }; return; }
    if (!s.moved) return;
    const now = performance.now(), dt = Math.max(1, now - s.lt);
    s.vx = (-(e.clientX - s.lx) / dt) * 9; s.vy = (-(e.clientY - s.ly) / dt) * 9;
    s.lx = e.clientX; s.ly = e.clientY; s.lt = now;
    s.tx = s.ox - dx; s.ty = s.oy - dy; clampT();
  };
  const onUp = () => {
    const s = m.current;
    if (timer.current) clearTimeout(timer.current);
    if (s.id && !s.moved && !s.hold) setOpen(PIECES.find((p) => p.src === s.id) ?? null);
    if (performance.now() - s.lt > 80) { s.vx = s.vy = 0; s.idleAt = performance.now(); }
    s.down = false; s.hold = false;
    setGrab(false); setHeld(null);
  };

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <>
      <div className="board">
        <div ref={wallRef} className={`wall hive${grab ? " panning" : ""}`} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
          <canvas ref={gridRef} className="hive-grid" aria-hidden />
          <div className="hive-title">{children}</div>
          {CELLS.map(({ p }) => (
            <div key={p.src} data-id={p.src} ref={(n) => { cells.current[p.src] = n; }} className={`hive-cell${held === p.src ? " held" : ""}`}>
              {pieceNode(p, "100%")}
            </div>
          ))}
          <span className="hive-hint" aria-hidden>Drag to explore · tap to open · hold to move a piece</span>
        </div>
      </div>
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.alt} onClick={() => setOpen(null)}>
          <div className="hive-open" onClick={(e) => e.stopPropagation()}>{pieceNode(open, "100%")}</div>
          <button type="button" className="lightbox-x" onClick={() => setOpen(null)} aria-label="Close">
            <svg viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
          </button>
        </div>
      )}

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
