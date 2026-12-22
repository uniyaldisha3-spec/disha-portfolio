"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About me" },
  { href: "/sketches", label: "Sketches" },
];

export default function Nav() {
  const path = usePathname();
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  return (
    <nav className="nav" aria-label="Main">
      {links.map((l) => (
        <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? "page" : undefined}>
          {l.label}
        </Link>
      ))}
      <button type="button" className="nav-k" onClick={() => window.dispatchEvent(new Event("open-cmdk"))} aria-label="Open the jump menu (Command K)"><kbd>⌘K</kbd></button>
      <a className="nav-cta" href={`mailto:${site.email}`} target="_blank" rel="noopener noreferrer">Contact me</a>
    </nav>
  );
}
