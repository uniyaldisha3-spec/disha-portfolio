"use client";
/*
  Tiny engine for self-playing, clickable prototypes.
  A demo is a list of steps: move the fake cursor to an element marked
  data-t="name", tap it, run the action, wait. It loops while on screen.
  As soon as a real person taps inside, autoplay stops and they drive.
*/
import { useCallback, useEffect, useRef, useState } from "react";

/** zoom: camera scale for this step (1 = full view). focus: element to zoom on (defaults to t). */
export type Step = { t?: string; act?: () => void; wait: number; zoom?: number; focus?: string };
export type Mode = "card" | "live";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function useAutoplay(script: () => Step[], reset: () => void, mode: Mode) {
  const root = useRef<HTMLDivElement>(null);
  const cam = useRef<HTMLDivElement>(null);
  const [camera, setCamera] = useState({ x: 0, y: 0, s: 1 });
  const [cursor, setCursor] = useState<{ x: number; y: number; tap: boolean; show: boolean }>({ x: 70, y: 85, tap: false, show: false });
  const [playing, setPlaying] = useState(true);
  const run = useRef(0);
  const visible = useRef(false);

  const locate = (name: string) => {
    const r = root.current;
    const el = r?.querySelector<HTMLElement>(`[data-t="${name}"]`);
    if (!r || !el) return null;
    const rr = r.getBoundingClientRect(), er = el.getBoundingClientRect();
    const s = rr.width / r.offsetWidth || 1;
    return { x: (er.left - rr.left + er.width * 0.55) / s, y: (er.top - rr.top + er.height * 0.6) / s };
  };

  // Camera: glide in on an element (like a screen recording zooming into a feature)
  const zoomTo = (name: string | undefined, scale: number) => {
    const c = cam.current;
    if (!c || scale <= 1 || !name) { setCamera({ x: 0, y: 0, s: 1 }); return; }
    const el = c.querySelector<HTMLElement>(`[data-t="${name}"]`);
    if (!el) return;
    const cr = c.getBoundingClientRect(), er = el.getBoundingClientRect();
    const k = cr.width / c.offsetWidth || 1; // current camera scale incl. any zoom
    const W = c.offsetWidth, H = c.offsetHeight;
    const cx = (er.left - cr.left + er.width / 2) / k, cy = (er.top - cr.top + er.height / 2) / k;
    const clamp = (v: number, lo: number) => Math.min(0, Math.max(lo, v));
    setCamera({ x: clamp(W / 2 - cx * scale, W - W * scale), y: clamp(H / 2 - cy * scale, H - H * scale), s: scale });
  };

  const loop = useCallback(async (id: number) => {
    const alive = () => run.current === id;
    while (alive()) {
      reset();
      setCamera({ x: 0, y: 0, s: 1 });
      await sleep(700);
      for (const st of script()) {
        while (alive() && !visible.current) await sleep(300);
        if (!alive()) return;
        if (st.zoom !== undefined) {
          zoomTo(st.focus ?? st.t, st.zoom);
          await sleep(st.zoom > 1 ? 700 : 500);
          if (!alive()) return;
        }
        if (st.t) {
          const p = locate(st.t);
          if (p) {
            setCursor((c) => ({ ...c, ...p, show: true, tap: false }));
            await sleep(650);
            if (!alive()) return;
            setCursor((c) => ({ ...c, tap: true }));
            await sleep(160);
            setCursor((c) => ({ ...c, tap: false }));
          }
        }
        st.act?.();
        await sleep(st.wait);
        if (!alive()) return;
      }
      await sleep(400);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    if (!reduce) loop(++run.current); else { reset(); setPlaying(false); }
    return () => { io.disconnect(); run.current++; };
  }, [loop, reset]);

  const takeOver = () => {
    if (mode !== "live" || !playing) return;
    run.current++;
    setPlaying(false);
    setCamera({ x: 0, y: 0, s: 1 });
    setCursor((c) => ({ ...c, show: false }));
  };
  const replay = () => { setPlaying(true); loop(++run.current); };

  return { root, cam, camera, cursor, playing, takeOver, replay };
}

export function Cursor({ c }: { c: { x: number; y: number; tap: boolean; show: boolean } }) {
  return (
    <span
      className={`pt-cursor${c.tap ? " tap" : ""}`}
      style={{ transform: `translate(${c.x}px, ${c.y}px)`, opacity: c.show ? 1 : 0 }}
      aria-hidden
    />
  );
}

export function Phone({ children, dark, className = "", bare }: { children: React.ReactNode; dark?: boolean; className?: string; bare?: boolean }) {
  return (
    <div className={`pt-phone${dark ? " dark" : ""} ${className}`}>
      {!bare && <div className="pt-status"><span>9:41</span><i className="pt-island" /><span className="pt-bat" /></div>}
      <div className="pt-screen">{children}</div>
    </div>
  );
}

/** Wrapper: in a home card the prototype plays by itself and is decorative;
    on a case study page it's live and clickable. */
export function Stage({
  mode, demo, kind = "phone", size = [300, 620], children, contain,
}: {
  /** card mode: show the whole screen instead of cropping it to fill the card */
  contain?: boolean;
  mode: Mode; kind?: "phone" | "wide"; size?: [number, number];
  demo: ReturnType<typeof useAutoplay>;
  children: React.ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0.6);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => {
      const W = el.clientWidth, H = el.clientHeight;
      const k = kind === "phone" ? Math.min(1, (H - 36) / size[1], (W * 0.9) / size[0]) : mode === "card" && contain ? Math.min((W * 0.9) / size[0], (H * 0.9) / size[1]) : (mode === "card" ? Math.max : Math.min)(W / size[0], H / size[1]);
      setS(k > 0 ? k : 0.6);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [kind, mode, contain, size[0], size[1]]);
  return (
    <div
      ref={box}
      className={`pt-stage ${kind} is-${mode}`}
      style={mode === "live" && kind === "wide" ? { aspectRatio: `${size[0]} / ${size[1]}` } : undefined}
      aria-hidden={mode === "card" ? true : undefined}
      onPointerDownCapture={demo.takeOver}
      onKeyDownCapture={demo.takeOver}
    >
      <div className="pt-cam" ref={demo.cam} style={{ transform: `translate(${demo.camera.x}px, ${demo.camera.y}px) scale(${demo.camera.s})` }}>
      <div className="pt-fit">
        <div className="pt-root" ref={demo.root} style={{ width: size[0], height: size[1], transform: `scale(${s})` }}>
          {children}
          <Cursor c={demo.cursor} />
        </div>
      </div>
      </div>
    </div>
  );
}
