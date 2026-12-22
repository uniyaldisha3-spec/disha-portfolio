"use client";
/* Home hero: a few objects from Disha's shelf drift around the intro.
   Grab one and throw it; it glides, bounces off the edges and settles. */
import { useEffect, useRef } from "react";
import { asset } from "./proto/asset";

const OBJ = [
  { n: "bird", w: 74, x: 0.16, y: 0.3, r: -8 },
  { n: "bonsai", w: 104, x: 0.84, y: 0.22, r: 6 },
  { n: "clock", w: 78, x: 0.1, y: 0.78, r: 10 },
  { n: "quest", w: 112, x: 0.88, y: 0.74, r: -10 },
];

export default function Floaties() {
  const box = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const root = box.current;
    if (!root) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const S = OBJ.map((o) => ({ x: 0, y: 0, vx: 0, vy: 0, a: o.r, va: 0, hx: 0, hy: 0, drag: false, ox: 0, oy: 0, lx: 0, ly: 0, lt: 0, w: o.w, h: o.w }));
    const place = () => {
      const W = root.clientWidth, H = root.clientHeight;
      S.forEach((s, i) => { const el = els.current[i]; if (el) s.h = el.offsetHeight || s.w; s.hx = OBJ[i].x * W - s.w / 2; s.hy = OBJ[i].y * H - s.h / 2; if (!s.x && !s.y) { s.x = s.hx; s.y = s.hy; } });
    };
    place();
    const ro = new ResizeObserver(place); ro.observe(root);
    let id = 0, t0 = performance.now();
    const tick = (now: number) => {
      const W = root.clientWidth, H = root.clientHeight, t = (now - t0) / 1000;
      S.forEach((s, i) => {
        const el = els.current[i]; if (!el) return;
        if (!s.drag) {
          s.x += s.vx; s.y += s.vy; s.a += s.va;
          s.va += (OBJ[i].r - s.a) * 0.004;
          s.vx *= 0.95; s.vy *= 0.95; s.va *= 0.93;
          if (s.x < 0) { s.x = 0; s.vx = Math.abs(s.vx) * 0.6; }
          if (s.y < 0) { s.y = 0; s.vy = Math.abs(s.vy) * 0.6; }
          if (s.x > W - s.w) { s.x = W - s.w; s.vx = -Math.abs(s.vx) * 0.6; }
          if (s.y > H - s.h) { s.y = H - s.h; s.vy = -Math.abs(s.vy) * 0.6; }
        }
        const bob = still || s.drag ? 0 : Math.sin(t * 0.9 + i * 1.7) * 6;
        el.style.transform = `translate3d(${s.x}px, ${s.y + bob}px, 0) rotate(${s.a + (still ? 0 : Math.sin(t * 0.6 + i) * 2)}deg) scale(${s.drag ? 1.08 : 1})`;
      });
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);

    const down = (e: PointerEvent) => {
      const i = els.current.indexOf(e.target as HTMLImageElement); if (i < 0) return;
      const s = S[i]; e.preventDefault(); (e.target as HTMLElement).setPointerCapture(e.pointerId);
      Object.assign(s, { drag: true, ox: e.clientX - s.x, oy: e.clientY - s.y, lx: e.clientX, ly: e.clientY, lt: performance.now(), vx: 0, vy: 0 });
      els.current[i]!.classList.add("grab");
    };
    const move = (e: PointerEvent) => {
      const s = S.find((q) => q.drag); if (!s) return;
      const now = performance.now(), dt = Math.max(8, now - s.lt);
      s.vx = ((e.clientX - s.lx) / dt) * 16; s.vy = ((e.clientY - s.ly) / dt) * 16; s.va = s.vx * 0.6;
      s.lx = e.clientX; s.ly = e.clientY; s.lt = now;
      s.x = e.clientX - s.ox; s.y = e.clientY - s.oy;
    };
    const up = () => { S.forEach((s, i) => { if (s.drag) { s.drag = false; els.current[i]?.classList.remove("grab"); } }); };
    root.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => { cancelAnimationFrame(id); ro.disconnect(); root.removeEventListener("pointerdown", down); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
  }, []);

  return (
    <div className="floaties" ref={box} aria-hidden>
      {OBJ.map((o, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={o.n} ref={(n) => { els.current[i] = n; }} src={asset(`shelf/${o.n}.webp`)} alt="" draggable={false} style={{ width: o.w }} />
      ))}
    </div>
  );
}
