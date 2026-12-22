"use client";
/* Home: how I design, as four principles. Tabs advance on their own with a progress line
   (hover pauses); each shows the moment in a real project where the principle decided the design. */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { asset } from "../proto/asset";

const P = [
  { k: "Ask for less", slug: "blu", img: "work/blu/s/1-1737.webp", tall: true,
    t: "When someone is exhausted, every extra field is a reason to stop. Blu asks a new mother one question a day, and it takes ten seconds." },
  { k: "Pause before it matters", slug: "saath", img: "work/saath/s/1-5351.webp", tall: true,
    t: "Scams work by rushing people. Saath slows the one moment that can’t be undone: money leaving the account during an unknown call." },
  { k: "Show the reasoning", slug: "khwaaish", img: "work/khwaaish/s/1-4074.webp", tall: true,
    t: "An agent you can’t question is an agent you won’t trust. Khwaaish explains every swap, so the cart becomes a decision you approve." },
  { k: "Start with the body", slug: "lumen", img: "work/lumen/s/1-10347.webp", tall: false,
    t: "Older patients get two minutes with a doctor. Lumen shows their own body first, then the pain point, then the treatment." },
];
const DUR = 6000;

export default function Principles() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const bar = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    if (paused) return;
    let t0 = performance.now() - (Number(bar.current[i]?.dataset.p ?? 0) * DUR), id = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / DUR);
      const b = bar.current[i]; if (b) { b.style.transform = `scaleX(${p})`; b.dataset.p = String(p); }
      if (p >= 1) { if (b) b.dataset.p = "0"; setI((x) => (x + 1) % P.length); return; }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [i, paused]);

  const pick = (k: number) => { bar.current.forEach((b) => { if (b) { b.style.transform = "scaleX(0)"; b.dataset.p = "0"; } }); setI(k); };

  return (
    <section className="pr" aria-label="How I design" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <header className="sec-head">
        <p className="sec-eye">How I design</p>
        <h2 className="sec-title serif">Calm is a design decision.</h2>
      </header>
      <div className="pr-tabs" role="tablist">
        {P.map((x, k) => (
          <button key={x.k} type="button" role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => pick(k)}>
            <span className="pr-n">0{k + 1}</span>{x.k}
            <i><span ref={(n) => { if (n) bar.current[k] = n; }} style={{ transform: k < i ? "scaleX(1)" : "scaleX(0)" }} /></i>
          </button>
        ))}
      </div>
      <div className="pr-stage">
        {P.map((x, k) => (
          <div key={x.k} className={`pr-pane${k === i ? " on" : ""}`} role="tabpanel" aria-hidden={k !== i}>
            <div className="pr-copy">
              <p className="pr-k serif">{x.k}.</p>
              <p className="pr-t">{x.t}</p>
              <Link href={`/work/${x.slug}`} className="pr-link" tabIndex={k === i ? 0 : -1}>See it in {x.slug === "khwaaish" ? "Khwaaish" : x.slug[0].toUpperCase() + x.slug.slice(1)} <span aria-hidden>→</span></Link>
            </div>
            <div className={`pr-shot${x.tall ? " tall" : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(x.img)} alt="" loading="lazy" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
