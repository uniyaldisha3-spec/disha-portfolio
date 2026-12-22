"use client";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";

/* Footer: the name set big inside a Figma frame, with round social buttons. */
export default function Footer() {
  const path = usePathname();
  if (path.startsWith("/work")) return null;
  return (
    <footer className="qf">
      <div className="qf-frame">
        <span className="qf-tag">◇ Frame · {site.name}</span>
        <p className="qf-name" aria-label={site.name}><span>{site.name.split(" ")[0]}</span> <span className="soft">{site.name.split(" ").slice(1).join(" ")}</span></p>
        <i /><i /><i /><i />
      </div>
      <nav className="qf-soc" aria-label="Social">
        {site.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>{s.label === "LinkedIn" ? "in" : s.label === "Behance" ? "Bē" : "◎"}</a>)}
        <a href={`mailto:${site.email}`} aria-label="Email" title="Email">@</a>
      </nav>
      <p className="qf-copy">© {new Date().getFullYear()} {site.name} · <span>Designed for the hardest moments</span></p>
    </footer>
  );
}
