"use client";
/* A Figma-like toolbar at the bottom: Move (V) and Comment (C). In comment mode a click
   anywhere drops a pin with a note box; sending opens an email to Disha with the page and the note. */
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

type Pin = { x: number; y: number; text: string; sent?: boolean };

export default function Toolbar() {
  const path = usePathname();
  const [tool, setTool] = useState<"move" | "comment">("move");
  const [pins, setPins] = useState<Pin[]>([]);
  const [draft, setDraft] = useState<Pin | null>(null);
  const [menu, setMenu] = useState(false);
  const cur = path.startsWith("/work/") ? projects.find((p) => path.startsWith(`/work/${p.slug}`)) : undefined;
  useEffect(() => setMenu(false), [path]);

  useEffect(() => { try { setPins(JSON.parse(localStorage.getItem(`pins:${path}`) || "[]")); } catch { setPins([]); } setDraft(null); }, [path]);
  const save = (p: Pin[]) => { setPins(p); try { localStorage.setItem(`pins:${path}`, JSON.stringify(p)); } catch {} };

  useEffect(() => {
    document.documentElement.dataset.tool = tool;
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || t.closest("input, textarea, [contenteditable]")) return;
      if (e.key.toLowerCase() === "c") setTool("comment");
      if (e.key.toLowerCase() === "v" || e.key === "Escape") { setTool("move"); setDraft(null); }
    };
    const click = (e: MouseEvent) => {
      if (tool !== "comment") return;
      const t = e.target as HTMLElement;
      if (t.closest(".tb, .cm-pin, .cm-box, .tp, .tp-btn")) return;
      e.preventDefault(); e.stopPropagation();
      setDraft({ x: e.pageX, y: e.pageY, text: "" });
    };
    window.addEventListener("keydown", key);
    window.addEventListener("click", click, true);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("click", click, true); };
  }, [tool]);

  const send = () => {
    if (!draft || !draft.text.trim()) return;
    const body = `${draft.text.trim()}\n\n— left on ${site.url}${path}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("A comment on your portfolio")}&body=${encodeURIComponent(body)}`;
    save([...pins, { ...draft, sent: true }]); setDraft(null); setTool("move");
  };

  return (
    <>
      {pins.map((p, i) => <span key={i} className="cm-pin" style={{ left: p.x, top: p.y }} title={p.text}><i>{i + 1}</i></span>)}
      {draft && (
        <div className="cm-box" style={{ left: draft.x, top: draft.y }}>
          <span className="cm-pin draft"><i>+</i></span>
          <div className="cm-card">
            <textarea autoFocus value={draft.text} placeholder="Leave Disha a comment…" onChange={(e) => setDraft({ ...draft, text: e.target.value })}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } if (e.key === "Escape") setDraft(null); }} />
            <div className="cm-row"><button type="button" onClick={() => setDraft(null)}>Cancel</button><button type="button" className="go" disabled={!draft.text.trim()} onClick={send}>Send ↑</button></div>
          </div>
        </div>
      )}
      <div className="tb" role="toolbar" aria-label="Navigation and tools">
        {cur ? (
          <>
            <Link href="/#works" className="tb-ic" aria-label="All work" title="All work">
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden><path d="M2.5 2.5h4v4h-4zM9.5 2.5h4v4h-4zM2.5 9.5h4v4h-4zM9.5 9.5h4v4h-4z" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
            </Link>
            <div className="tb-sw">
              <button type="button" className="tb-cur" onClick={() => setMenu(!menu)} aria-expanded={menu}><span className="tb-dot">{cur.name[0]}</span>{cur.name}<span aria-hidden>{menu ? "▾" : "▴"}</span></button>
              {menu && (
                <div className="tb-menu">
                  {projects.map((p) => <Link key={p.slug} href={`/work/${p.slug}`} className={p.slug === cur.slug ? "on" : ""}><span className="tb-dot">{p.name[0]}</span>{p.name}<small>{p.category}</small></Link>)}
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            {[["/", "Home"], ["/#works", "Works"], ["/about", "About"], ["/sketches", "Sketches"]].map(([h, l]) => {
              const on = h === "/" ? path === "/" : h !== "/#works" && path.startsWith(h);
              return <Link key={h} href={h} className={`tb-nav${on ? " on" : ""}`}>{l}</Link>;
            })}
          </>
        )}
        <span className="tb-sep" aria-hidden />
        <button type="button" className={tool === "move" ? "on" : ""} onClick={() => { setTool("move"); setDraft(null); }} aria-pressed={tool === "move"} title="Move (V)">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden><path d="M3 2l9.5 4.6-4.2 1.2L6.5 12z" fill="currentColor" /></svg><kbd>V</kbd>
        </button>
        <button type="button" className={tool === "comment" ? "on" : ""} onClick={() => setTool(tool === "comment" ? "move" : "comment")} aria-pressed={tool === "comment"} title="Comment (C)">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden><path d="M8 2.5a5.5 5.5 0 1 1-4.3 8.9L2.5 13.5l.6-2.8A5.5 5.5 0 0 1 8 2.5z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg><kbd>C</kbd>
        </button>
      </div>
      {tool === "comment" && !draft && <p className="tb-hint">Click anywhere to leave a comment · Esc to cancel</p>}
    </>
  );
}
