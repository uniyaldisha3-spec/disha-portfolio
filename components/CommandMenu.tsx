"use client";
/* ⌘K / Ctrl K: jump anywhere on the site, like a product's command menu. */
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { site } from "@/content/site";
import { projects } from "@/content/projects";

type Item = { group: string; label: string; hint?: string; run: () => void };

export default function CommandMenu() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const [copied, setCopied] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const items: Item[] = useMemo(() => {
    const go = (href: string) => () => { setOpen(false); router.push(href); };
    const ext = (href: string) => () => { setOpen(false); window.open(href, "_blank", "noopener"); };
    return [
      { group: "Pages", label: "Home", run: go("/") },
      { group: "Pages", label: "About me", run: go("/about") },
      { group: "Pages", label: "Sketches", run: go("/sketches") },
      ...projects.map((p) => ({ group: "Case studies", label: p.name, hint: p.category, run: go(`/work/${p.slug}`) })),
      { group: "Contact", label: "Copy my email", hint: site.email, run: () => { navigator.clipboard?.writeText(site.email); setCopied(true); setTimeout(() => { setCopied(false); setOpen(false); }, 900); } },
      { group: "Contact", label: "Write an email", run: ext(`mailto:${site.email}`) },
      ...site.socials.map((s) => ({ group: "Elsewhere", label: s.label, run: ext(s.href) })),
    ];
  }, [router]);

  const list = items.filter((x) => `${x.label} ${x.hint ?? ""} ${x.group}`.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-cmdk", onOpen);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("open-cmdk", onOpen); };
  }, []);
  useEffect(() => { if (open) { setQ(""); setI(0); setTimeout(() => input.current?.focus(), 10); } }, [open]);
  useEffect(() => setI(0), [q]);

  if (!open) return null;
  let last = "";
  return (
    <div className="cmdk" onClick={() => setOpen(false)}>
      <div className="cmdk-box" role="dialog" aria-modal="true" aria-label="Jump to" onClick={(e) => e.stopPropagation()}>
        <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Where to?" aria-label="Search the site"
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setI((x) => Math.min(list.length - 1, x + 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setI((x) => Math.max(0, x - 1)); }
            if (e.key === "Enter") list[i]?.run();
            if (e.key === "Escape") setOpen(false);
          }} />
        <div className="cmdk-list" role="listbox">
          {list.length === 0 && <p className="cmdk-empty">Nothing matches that.</p>}
          {list.map((x, k) => {
            const head = x.group !== last ? (last = x.group) : null;
            return (
              <div key={x.group + x.label}>
                {head && <p className="cmdk-g">{head}</p>}
                <button type="button" role="option" aria-selected={k === i} className={k === i ? "on" : ""} onMouseMove={() => setI(k)} onClick={x.run}>
                  <span>{x.label === "Copy my email" && copied ? "Copied" : x.label}</span>{x.hint && <em>{x.hint}</em>}
                </button>
              </div>
            );
          })}
        </div>
        <div className="cmdk-foot"><span><kbd>↑</kbd><kbd>↓</kbd> to move</span><span><kbd>↵</kbd> to open</span><span><kbd>esc</kbd> to close</span></div>
      </div>
    </div>
  );
}
