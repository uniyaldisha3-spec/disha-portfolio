"use client";
/* Around a case study: close button and a chapter list that tracks where you are. */
import { useEffect, useState } from "react";
import Link from "next/link";
import { toc } from "@/content/toc";
import { getBrand } from "@/content/branding";
const el = (id: string) => document.getElementById(`c${id.replace(":", "-")}`);
export default function CaseNav({ slug }: { slug: string }) {
  const list = toc[slug] ?? [];
  useEffect(() => { const R = document.documentElement; R.dataset.from = "case"; }, [slug]);
  const [at, setAt] = useState(-1);
  useEffect(() => {
    const f = () => { let n = -1; list.forEach(([id], i) => { const e = el(id); if (e && e.getBoundingClientRect().top < innerHeight * 0.4) n = i; }); setAt(n); };
    f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f);
  }, [list]);
  return (
    <>
      <Link className="case-x" href={getBrand(slug) ? "/branding" : "/product"} aria-label="Close the case study" data-tip={getBrand(slug) ? "Back to branding" : "Back to product"}><svg viewBox="0 0 18 18" stroke="currentColor" strokeWidth="1.800" aria-hidden><path d="M4 4l10 10M14 4L4 14" /></svg></Link>
      <nav className="toc" aria-label="Chapters">{list.map(([id, t], i) => <button key={id} aria-current={at === i ? "true" : undefined} onClick={() => { const e = el(id); if (e) scrollTo({ top: e.getBoundingClientRect().top + scrollY - 40, behavior: "smooth" }); }}>{t}</button>)}</nav>
    </>
  );
}
