"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { site } from "@/content/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About me" },
  { href: "/sketches", label: "Sketches" },
];

export default function Nav() {
  const path = usePathname();
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  // a soft highlight glides to whichever link is under the cursor
  const nav = useRef<HTMLElement>(null);
  const [hl, setHl] = useState<{ x: number; w: number; on: boolean }>({ x: 0, w: 0, on: false });
  const over = (e: React.PointerEvent) => {
    const a = (e.target as HTMLElement).closest("a:not(.nav-cta)") as HTMLElement | null;
    if (!a || !nav.current) return setHl((h) => ({ ...h, on: false }));
    const r = a.getBoundingClientRect(), n = nav.current.getBoundingClientRect();
    setHl({ x: r.left - n.left - 8, w: r.width + 16, on: true });
  };
  return (
    <nav className="nav" aria-label="Main" ref={nav} onPointerMove={over} onPointerLeave={() => setHl((h) => ({ ...h, on: false }))}>
      <span className="nav-hl" aria-hidden style={{ transform: `translateX(${hl.x}px)`, width: hl.w, opacity: hl.on ? 1 : 0 }} />
      {links.map((l) => (
        <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? "page" : undefined}>
          {l.label}
        </Link>
      ))}
      <a className="nav-cta" href={`mailto:${site.email}`} target="_blank" rel="noopener noreferrer">Contact me</a>
    </nav>
  );
}
