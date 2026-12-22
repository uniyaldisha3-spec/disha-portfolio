"use client";
import { useEffect, useRef } from "react";

/** Card loop that plays while the card is hovered (or focused) and rests on its poster otherwise.
    On touch screens, where there is no hover, it plays while on screen. Never plays for reduced motion. */
export default function HoverVideo({ src, poster }: { src: string; poster?: string | null }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = v.closest("a") ?? v;
    const play = () => { v.play().catch(() => {}); };
    const stop = () => { v.pause(); v.currentTime = 0; };
    if (matchMedia("(hover: hover)").matches) {
      card.addEventListener("pointerenter", play); card.addEventListener("pointerleave", stop);
      card.addEventListener("focusin", play); card.addEventListener("focusout", stop);
      return () => { card.removeEventListener("pointerenter", play); card.removeEventListener("pointerleave", stop); card.removeEventListener("focusin", play); card.removeEventListener("focusout", stop); };
    }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : stop()), { threshold: 0.5 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={src} poster={poster ?? undefined} muted loop playsInline preload="metadata" aria-hidden />;
}
