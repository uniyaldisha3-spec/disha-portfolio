"use client";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";

export default function Footer() {
  const path = usePathname();
  if (path.startsWith("/work")) return null; // case studies have their own footer
  return (
    <footer className={`footer${path.startsWith("/about") ? " wide" : ""}`}>
      <div className="in">
        <nav aria-label="Social">
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
          ))}
        </nav>
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
