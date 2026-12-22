"use client";
/* Home: the project cards start as a fanned stack inside a Figma selection frame, then deal out
   into the grid as you scroll. */
import { useEffect, useRef } from "react";

const FAN = [-9, -3, 3, 9];

export default function DealGrid({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [...el.querySelectorAll<HTMLElement>(".card")];
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const H = innerHeight, top = el.getBoundingClientRect().top;
        const raw = (H * 0.28 - top) / (H * 0.6);
        const p = Math.min(1, Math.max(0, raw)), e = 1 - Math.pow(1 - p, 3), k = 1 - e;
        el.style.setProperty("--deal", e.toFixed(3));
        const cx = el.offsetWidth / 2, cy = Math.max(190, Math.min(el.offsetHeight / 2, H / 2 - Math.max(top, H * 0.28)));
        const fr = el.querySelector<HTMLElement>(".deal-frame"); if (fr) fr.style.top = `${cy}px`;
        cards.forEach((c, i) => {
          const dx = cx - (c.offsetLeft + c.offsetWidth / 2) + (i - 1.5) * 46, dy = cy - (c.offsetTop + c.offsetHeight / 2) + Math.abs(i - 1.5) * 10;
          c.style.transform = k > 0.001 ? `translate(${dx * k}px, ${dy * k}px) rotate(${FAN[i % 4] * k}deg) scale(${1 - 0.42 * k})` : "";
          c.style.zIndex = String(10 + i);
        });
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <section ref={ref} className="qw deal" aria-label="Selected work">
      <div className="deal-frame" aria-hidden><span className="deal-tag">Works · 4 frames</span><i /><i /><i /><i />
        <span className="deal-mate"><svg viewBox="0 0 16 16" width="16" height="16"><path d="M2 1.5l11 5.2-4.7 1.3L6 12.6z" fill="#14AE5C" stroke="#fff" strokeWidth="1.1" strokeLinejoin="round" /></svg><b>Riya</b></span>
      </div>
      {children}
    </section>
  );
}
