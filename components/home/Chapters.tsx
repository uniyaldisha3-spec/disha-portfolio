"use client";
/* Home: each project is a full chapter. Chapters stack as you scroll (the one underneath
   settles back and dims), and each runs its own live prototype while it's on screen. */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content/projects";
import Proto from "../proto";

const LOOK: Record<string, { bg: string; dark?: boolean; stats: [string, string][] }> = {
  blu: { bg: "#e4effa", stats: [["10 sec", "a day to check in"], ["51", "screens prototyped"], ["3", "apps, one system"]] },
  saath: { bg: "#efe7da", stats: [["3", "apps for one family"], ["11", "screens prototyped"], ["1", "pause before money moves"]] },
  khwaaish: { bg: "#eceef2", stats: [["17%", "shorter final cart"], ["2", "taps to answer the agent"], ["1", "tap to reorder"]] },
  lumen: { bg: "#14161b", dark: true, stats: [["172", "wireframe variants"], ["8", "rounds of iteration"], ["2 min", "with a doctor, made to count"]] },
};

function Chapter({ p, i, n }: { p: Project; i: number; n: number }) {
  const ref = useRef<HTMLElement>(null);
  const [live, setLive] = useState(false);
  const look = LOOK[p.slug] ?? { bg: "#f2f2f2", stats: [] };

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

  return (
    <article ref={ref} className={`ch${look.dark ? " dark" : ""}`} style={{ ["--bg" as string]: look.bg, ["--i" as string]: i }} data-slug={p.slug}>
      <div className="ch-text">
        <p className="ch-idx"><span>{String(i + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")} · {p.kicker}</p>
        <h2 className="ch-name serif">{p.name}</h2>
        <p className="ch-head">{p.headline}</p>
        <dl className="ch-stats">
          {look.stats.map(([v, l]) => <div key={l}><dt className="ct">{v}</dt><dd>{l}</dd></div>)}
        </dl>
        <Link href={`/work/${p.slug}`} className="ch-go">Read the case study <span aria-hidden>→</span></Link>
      </div>
      <Link href={`/work/${p.slug}`} className="ch-demo" aria-label={`Open the ${p.name} case study`}>
        {live && <Proto slug={p.slug} mode="card" />}
      </Link>
    </article>
  );
}

export default function Chapters({ projects }: { projects: Project[] }) {
  return (
    <section id="work" className="chapters" aria-label="Selected work">
      <header className="sec-head">
        <p className="sec-eye">Selected work</p>
        <h2 className="sec-title serif">Four products, each built around<br />one hard moment.</h2>
      </header>
      <div className="ch-stack">
        {projects.map((p, i) => <Chapter key={p.slug} p={p} i={i} n={projects.length} />)}
      </div>
    </section>
  );
}
