"use client";
import { useEffect, useRef } from "react";

/** Muted loop that only plays while on screen, and never for reduced-motion users. */
export default function CoverVideo({ src, poster }: { src: string; poster?: string | null }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    // Safari only autoplays when the muted attribute is really on the element
    v.muted = true; v.defaultMuted = true; v.setAttribute("muted", "");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} src={src} poster={poster ?? undefined} muted loop playsInline preload="metadata" aria-hidden />
  );
}
