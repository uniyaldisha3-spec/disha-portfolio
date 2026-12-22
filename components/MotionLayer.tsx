"use client";
/* Site-wide feel: smooth inertial scrolling, sections that ease in as they arrive,
   and project cards that tilt toward the cursor. Adds no visible UI of its own. */
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

const REVEAL = ".card, .cb, .cs-overview, .cs-images > *, .cs-foot, .about-grid > *, .about section, .testimonials > *, .footer";

export default function MotionLayer() {
  const path = usePathname();

  // smooth scrolling
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.11, allowNestedScroll: true });
    let id = 0;
    const raf = (t: number) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);

  // ease sections in as they scroll into view
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = [...document.querySelectorAll<HTMLElement>(REVEAL)].filter((e) => !e.closest(".lightbox"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("rv-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((e, i) => {
      const r = e.getBoundingClientRect();
      if (r.top < innerHeight * 0.92) return; // already on screen: leave it alone
      e.classList.add("rv"); e.style.setProperty("--rv-d", `${(i % 2) * 70}ms`); io.observe(e);
    });
    return () => io.disconnect();
  }, [path]);

  // project cards lean gently toward the cursor
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cur: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      const m = (e.target as HTMLElement).closest<HTMLElement>(".card-media");
      if (cur && cur !== m) { cur.style.removeProperty("--rx"); cur.style.removeProperty("--ry"); cur.style.removeProperty("--gx"); cur.style.removeProperty("--gy"); }
      cur = m;
      if (!m) return;
      const r = m.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      m.style.setProperty("--rx", `${(-y * 4).toFixed(2)}deg`); m.style.setProperty("--ry", `${(x * 5).toFixed(2)}deg`);
      m.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`); m.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return null;
}
