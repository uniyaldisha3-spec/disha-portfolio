"use client";
/* Home-page project preview: three still screens at rest; the demo reel only
   starts while the card is hovered, so the page stays calm. */
import { useState } from "react";
import Proto from "./proto";
import { asset } from "./proto/asset";

const STILLS: Record<string, string[]> = {
  blu: ["1-1737", "1-1805", "1-2244"],
  saath: ["1-5125", "1-5351", "1-5493"],
  khwaaish: ["1-3960", "1-4074", "1-4320"],
  lumen: ["1-10347"],
};

export default function CardPreview({ slug }: { slug: string }) {
  const [on, setOn] = useState(false);
  const stills = STILLS[slug] ?? [];
  return (
    <div
      className={`cp${on ? " on" : ""}${stills.length === 1 ? " one" : ""}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOn(true)}
      onPointerLeave={() => setOn(false)}
    >
      <div className="cp-stills" aria-hidden>
        {stills.map((id) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={id} src={asset(`work/${slug}/s/${id}.webp`)} alt="" loading="lazy" decoding="async" />
        ))}
      </div>
      {on && <div className="cp-demo"><Proto slug={slug} mode="card" /></div>}
      <span className="cp-note" aria-hidden>
        <svg viewBox="0 0 12 12"><path d="M3.5 2.2v7.6L9.8 6 3.5 2.2Z" fill="currentColor" /></svg>
        <span className="cp-hover">Hover to play the demo</span>
        <span className="cp-tap">Tap to open the case study</span>
      </span>
    </div>
  );
}
