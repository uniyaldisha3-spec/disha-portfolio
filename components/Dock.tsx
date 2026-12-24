"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { projects } from "@/content/projects";
import { asset } from "./proto/asset";
import { STOPS, travel, warm } from "@/lib/travel";

const THUMB: Record<string, string> = { blu: "1-1737", saath: "1-5125", khwaaish: "1-4074", lumen: "1-10347" };

export default function Dock({ commenting, setCommenting }: { commenting: boolean; setCommenting: (v: boolean) => void }) {
  const path = usePathname(), router = useRouter();
  useEffect(() => { document.documentElement.dataset.path = path; if (path !== "/" && !path.startsWith("/work/")) delete document.documentElement.dataset.from; }, [path]);
  useEffect(() => { const t = setTimeout(warm, 1500); return () => clearTimeout(t); }, []);
  const cur = path.startsWith("/work/") ? projects.find((p) => p.slug === path.slice(6)) : undefined;
  const [menu, setMenu] = useState(false);
  useEffect(() => { setMenu(false); }, [path]);
  useEffect(() => { if (!menu) return; const f = (e: Event) => { if (e instanceof KeyboardEvent ? e.key === "Escape" : !(e.target as Element).closest(".dock-menu,.dock-sw")) setMenu(false); }; window.addEventListener("click", f); window.addEventListener("keydown", f); return () => { window.removeEventListener("click", f); window.removeEventListener("keydown", f); }; }, [menu]);
  // every link to a case study opens through the canvas
  useEffect(() => {
    const f = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button || e.defaultPrevented) return;
      const slug = (e.target as Element).closest?.<HTMLElement>("a[data-case]")?.dataset.case; if (!slug) return;
      e.preventDefault(); e.stopPropagation(); setMenu(false); travel(path, `/work/${slug}`, (h) => router.push(h));
    };
    document.addEventListener("click", f, true); return () => document.removeEventListener("click", f, true);
  }, [path, router]);
  // small screens: the dock steps aside while reading down, and returns on the way up
  useEffect(() => {
    const R = document.documentElement, small = matchMedia("(max-width: 860px)"); let last = scrollY;
    const f = () => {
      const y = scrollY, end = y + innerHeight > R.scrollHeight - 60; if (Math.abs(y - last) < 8 && !end) return;
      R.toggleAttribute("data-dock-away", small.matches && y > last && y > 120 && !end); last = y;
    };
    R.removeAttribute("data-dock-away"); window.addEventListener("scroll", f, { passive: true });
    return () => { window.removeEventListener("scroll", f); R.removeAttribute("data-dock-away"); };
  }, [path]);
  const on = (href: string) => (href === "/works" ? path.startsWith("/work") : path === href);
  return (
    <>
    {cur && menu && (
      <div className="dock-menu">{projects.map((p) => (
        <Link key={p.slug} data-case={p.slug} href={`/work/${p.slug}`} aria-current={p === cur ? "page" : undefined}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(`work/${p.slug}/s/${THUMB[p.slug]}.webp`)} alt="" /><span><b>{p.name}</b>{p.category}</span>
        </Link>))}</div>
    )}
    <nav className="dock" aria-label="Main">
      {cur ? (
        <>
          <Link href="/works" className="dock-all" aria-label="All works" title="All works"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.700" aria-hidden><rect x="2" y="2" width="5.500" height="5.500" rx="1.500" /><rect x="10.500" y="2" width="5.500" height="5.500" rx="1.500" /><rect x="2" y="10.500" width="5.500" height="5.500" rx="1.500" /><rect x="10.500" y="10.500" width="5.500" height="5.500" rx="1.500" /></svg></Link>
          <button className="dock-sw" aria-expanded={menu} onClick={() => setMenu(!menu)}>{cur.name}<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.800" aria-hidden><path d="M5 11l4-4 4 4" /></svg></button>
        </>
      ) : STOPS.map((s) => (
        <Link key={s.href} href={s.href} aria-current={on(s.href) ? "page" : undefined}
          onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); if (path === s.href && !document.documentElement.dataset.stage) { scrollTo({ top: 0, behavior: "smooth" }); return; } if (path === "/" && s.href === "/") { window.dispatchEvent(new CustomEvent("stage", { detail: "hero" })); return; } travel(path, s.href, (h) => router.push(h)); }}>
          {s.label}
        </Link>
      ))}
      <hr />
      <button className="tool move" aria-pressed={!commenting} aria-label="Move tool, V" onClick={() => setCommenting(false)}>
        <svg viewBox="0 0 20 20" aria-hidden><path d="M3 3l14 5.500-6 2.500-2.500 6z" fill="currentColor" /></svg><span>V</span>
      </button>
      <button className="tool" aria-pressed={commenting} aria-label="Comment tool, C" onClick={() => setCommenting(!commenting)}>
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.800" aria-hidden><path d="M3 17V10a7 7 0 117 7z" /></svg><span>C</span>
      </button>
    </nav>
    </>
  );
}
