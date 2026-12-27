"use client";
import { useEffect, useRef } from "react";

// Flavour cards: a strip that drifts on its own and can also be moved by hand
// (trackpad, mouse drag, touch). Moving it by hand takes over; it drifts again after a moment.
export default function KiyoCards({ base, keys, names }: { base: string; keys: string[]; names: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = performance.now(), idleUntil = 0, pos = el.scrollLeft;
    let drag: { x: number; s: number } | null = null;
    el.scrollLeft = 1; pos = 1;
    const half = () => {
      const im = el.querySelectorAll("img");
      return im.length > keys.length ? (im[keys.length] as HTMLElement).offsetLeft - (im[0] as HTMLElement).offsetLeft : el.scrollWidth / 2;
    };
    const wrap = () => {
      const h = half();
      if (el.scrollLeft >= h) { el.scrollLeft -= h; pos -= h; if (drag) drag.s -= h; }
      else if (el.scrollLeft <= 0) { el.scrollLeft += h; pos += h; if (drag) drag.s += h; }
    };
    const hold = () => { idleUntil = performance.now() + 2500; };
    const tick = (t: number) => {
      const dt = Math.min(64, t - last); last = t;
      if (!reduce && !drag && t > idleUntil) {
        pos += dt * (el.clientWidth / 4500); // about one card every few seconds
        el.scrollLeft = pos;
        wrap();
      } else pos = el.scrollLeft;
      raf = requestAnimationFrame(tick);
    };
    const onWheel = () => hold();
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") { hold(); return; }
      drag = { x: e.clientX, s: el.scrollLeft }; el.setPointerCapture(e.pointerId); el.classList.add("drag");
    };
    const onMove = (e: PointerEvent) => { if (drag) { el.scrollLeft = drag.s - (e.clientX - drag.x); wrap(); hold(); } };
    const onUp = () => { if (drag) { drag = null; el.classList.remove("drag"); hold(); } };
    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("touchstart", hold, { passive: true });
    el.addEventListener("touchmove", hold, { passive: true });
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("scroll", wrap, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("wheel", onWheel); el.removeEventListener("touchstart", hold); el.removeEventListener("touchmove", hold);
      el.removeEventListener("pointerdown", onDown); el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp); el.removeEventListener("pointercancel", onUp); el.removeEventListener("scroll", wrap);
    };
  }, [keys.length]);
  return (
    <figure className="ky-cards" aria-label="The six flavour cards">
      <div className="ky-cards-track" ref={ref}>
        {[...keys, ...keys].map((k, i) => (
          <img key={i} src={`${base}card_${k}.webp`} alt={i < keys.length ? `${names[i]} flavour card` : ""}
            aria-hidden={i >= keys.length} draggable={false} />
        ))}
      </div>
    </figure>
  );
}
