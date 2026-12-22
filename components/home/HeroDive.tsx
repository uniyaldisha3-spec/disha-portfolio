"use client";
/* Home hero: the halo orbits behind a big statement. Scrolling pushes the statement past you
   and flies the camera through the ring, ending in a white flash that opens onto the work. */
import Link from "next/link";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { asset } from "../proto/asset";
import Silk from "../Silk";

export default function HeroDive({ hasPhoto }: { hasPhoto: boolean }) {
  const wrap = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const cv = el.querySelector("canvas") as HTMLCanvasElement | null;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect(), span = el.offsetHeight - innerHeight;
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, span)));
        el.style.setProperty("--p", p.toFixed(4));
        if (cv) cv.dataset.dive = Math.min(1, Math.max(0, (p - 0.12) / 0.78)).toFixed(4);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);

  const photo = hasPhoto ? asset(site.photo.replace(/^\//, "")) : null;
  return (
    <section ref={wrap} className="hx" aria-label="Intro">
      <div className="hx-pin">
        <Silk />
        <div className="hx-flash" aria-hidden />
        <div className="hx-top mono" aria-hidden>
          <span>{site.name}</span><span className="hx-bar" /><span>Product designer · India</span>
        </div>
        <div className="hx-copy">
          <h1 className="hx-h">
            <span className="rise">Designing</span>{" "}
            {photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="hx-face rise" src={photo} alt={`Portrait of ${site.name}`} />
            )}{" "}
            <span className="rise" style={{ animationDelay: ".08s" }}>for</span>{" "}
            <span className="rise" style={{ animationDelay: ".12s" }}>the</span><br />
            <span className="rise" style={{ animationDelay: ".18s" }}>worst</span>{" "}
            <span className="rise" style={{ animationDelay: ".24s" }}>moment</span>{" "}
            <span className="rise" style={{ animationDelay: ".3s" }}>first.</span>
          </h1>
          <p className="hx-sub mono rise" style={{ animationDelay: ".45s" }}>
            {site.name} is a product designer working across health, fintech,<br />AI commerce and mixed reality. {site.currentCompany}.
          </p>
          <nav className="hx-pills rise" style={{ animationDelay: ".55s" }} aria-label="Projects">
            {projects.map((p, i) => <Link key={p.slug} href={`/work/${p.slug}`}><span className="mono">0{i + 1}</span>{p.name}</Link>)}
          </nav>
        </div>
        <p className="hx-cue mono" aria-hidden>Scroll to enter</p>
      </div>
    </section>
  );
}
