"use client";
import { usePathname, useRouter } from "next/navigation";
import { site } from "@/content/site";
import Sel from "./Sel";
import { PEOPLE, Face } from "./People";

const ICON: Record<string, React.ReactNode> = {
  Email: <><rect x="2" y="4" width="16" height="12" rx="2.500" /><path d="M3 6l7 5 7-5" /></>,
  LinkedIn: <path strokeWidth="2.400" d="M4 8v9M4 3v2M9 17V8M9 12c0-5 7-5 7 0v5" />,
  Behance: <path strokeWidth="2" d="M2 4h4.500a2.700 2.700 0 010 5.600H2zM2 9.600h5a3 3 0 010 6H2zM12 12h6.500c0-5-6.500-5-6.500 0s5 4.500 6 2M13 5.500h4.500" />,
  Instagram: <><rect x="2.500" y="2.500" width="15" height="15" rx="4.500" /><circle cx="10" cy="10" r="3.500" /><path d="M14.300 5.600v.1" strokeLinecap="round" strokeWidth="2" /></>,
};
export default function Footer() {
  const path = usePathname(), router = useRouter();
  if (path.startsWith("/work/") || !["/", "/product", "/branding", "/about", "/contact"].includes(path)) return null; // case studies have their own footer; the board fills the screen
  const links = [{ label: "Email", href: `mailto:${site.email}` }, ...site.socials];
  return (
    <footer className="bigfoot">
      <Sel label="Thanks for scrolling"><p>{site.name}</p></Sel>
      <nav aria-label="Social">
        {links.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.700" aria-hidden>{ICON[s.label]}</svg>
          </a>
        ))}
      </nav>
      <button className="rogue-btn" onClick={() => { if (path !== "/") router.push("/"); setTimeout(() => window.dispatchEvent(new Event("rogue")), path === "/" ? 0 : 700); }}>Leave them alone with my portfolio<span aria-hidden>{PEOPLE.slice(0, 3).map((p) => <Face key={p.name} p={p} />)}</span></button>
      <small>© {new Date().getFullYear()} {site.name}. All rights reserved.</small>
    </footer>
  );
}
