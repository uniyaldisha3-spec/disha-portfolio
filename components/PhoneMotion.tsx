"use client";
/* Phones and tablets: project cards come in tilted, like the dealt cards on desktop, and
   straighten as they are scrolled up. It only follows the finger; it never holds the page. */
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function PhoneMotion() {
  const path = usePathname();
  useEffect(() => {
    if (!matchMedia("(max-width: 860px), (pointer: coarse)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [...document.querySelectorAll<HTMLElement>("#main .grid > *")];
    if (!cards.length) return;
    const top = (e: HTMLElement | null) => { let y = 0; for (; e; e = e.offsetParent as HTMLElement | null) y += e.offsetTop; return y; }; // ignores the tilt itself
    let raf = 0;
    const paint = () => {
      raf = 0;
      const vh = innerHeight, all = document.documentElement.scrollHeight - vh;
      cards.forEach((e, i) => {
        const start = top(e) - vh, end = Math.min(start + vh * 0.5, all), p = Math.min(1, Math.max(0, (scrollY - start) / Math.max(1, end - start)));
        const k = (1 - p) ** 2, side = i % 2 ? -1 : 1;
        e.style.transform = k < 0.001 ? "" : `translate(${side * 34 * k}px, ${46 * k}px) rotate(${side * 7 * k}deg) scale(${1 - 0.1 * k})`;
      });
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(paint); };
    paint();
    addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", ask); removeEventListener("resize", ask); cards.forEach((e) => { e.style.transform = ""; }); };
  }, [path]);
  return null;
}
