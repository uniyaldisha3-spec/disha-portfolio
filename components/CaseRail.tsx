"use client";
/* Case studies: a slim chapter rail on wide screens that follows your reading. */
import { useEffect, useState } from "react";

export default function CaseRail() {
  const [items, setItems] = useState<{ el: HTMLElement; label: string }[]>([]);
  const [cur, setCur] = useState(-1);

  useEffect(() => {
    const secs = [...document.querySelectorAll<HTMLElement>("section.cb[aria-label]")];
    setItems(secs.map((el) => ({ el, label: el.getAttribute("aria-label")! })));
    const onScroll = () => {
      const mid = innerHeight * 0.4;
      let k = -1;
      secs.forEach((s, i) => { if (s.getBoundingClientRect().top < mid) k = i; });
      const last = secs[secs.length - 1];
      if (last && last.getBoundingClientRect().bottom < mid) k = -1;
      setCur(k);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (items.length < 3) return null;
  return (
    <nav className={`rail${cur >= 0 ? " show" : ""}`} aria-label="Chapters">
      {items.map((it, i) => (
        <button key={i} type="button" className={i === cur ? "on" : ""} aria-current={i === cur ? "true" : undefined}
          onClick={() => it.el.scrollIntoView({ behavior: "smooth", block: "start" })}>
          <i />{it.label}
        </button>
      ))}
    </nav>
  );
}
