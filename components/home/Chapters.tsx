"use client";
/* Home: each project is a full chapter. Chapters stack as you scroll (the one underneath
   settles back and dims), and each runs its own live prototype while it's on screen. */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content/projects";
import Proto from "../proto";
import { lookOf } from "@/lib/look";

function Chapter({ p, i, n }: { p: Project; i: number; n: number }) {
  const ref = useRef<HTMLElement>(null);
  const [live, setLive] = useState(false);
  const look = lookOf(p.slug);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    // the chapter underneath settles back as the next one slides over it
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const next = el.nextElementSibling as HTMLElement | null;
        if (!next) return;
        const top = next.getBoundingClientRect().top, H = innerHeight;
        const k = Math.min(1, Math.max(0, 1 - (top - 90) / (H - 90)));
        el.style.setProperty("--push", k.toFixed(3));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const outcome = p.summary?.find((x) => x.label === "Outcome")?.text;
  return (
    <article ref={ref} className={`ch${look.dark ? " dark" : ""}`} style={{ ["--bg" as string]: look.bg, ["--i" as string]: i }} data-slug={p.slug}>
      <Link href={`/work/${p.slug}`} className="ch-demo" aria-label={`Open the ${p.name} case study`}>
        <span className="ch-logo">{p.name}</span>
        <span className="ch-cat mono">{p.category}</span>
        {live && <Proto slug={p.slug} mode="card" />}
      </Link>
      <div className="ch-text">
        <p className="ch-head"><span className="ch-idx mono">({String(i + 1).padStart(2, "0")})</span>{p.headline}</p>
        <Link href={`/work/${p.slug}`} className="ch-go">See case</Link>
        <dl className="ch-stats">
          {look.stats.map(([v, l]) => <div key={l}><dt className="ct">{v}</dt><dd>{l}</dd></div>)}
        </dl>
        {outcome && <p className="ch-note"><span aria-hidden>↘</span>{outcome}</p>}
      </div>
    </article>
  );
}

export default function Chapters({ projects }: { projects: Project[] }) {
  return (
    <section id="work" className="chapters" aria-label="Selected work">
      <header className="sec-head">
        <p className="sec-eye">Selected work</p>
        <h2 className="sec-title">Four products, each built<br />around one hard moment.</h2>
      </header>
      <div className="ch-stack">
        {projects.map((p, i) => <Chapter key={p.slug} p={p} i={i} n={projects.length} />)}
      </div>
    </section>
  );
}
