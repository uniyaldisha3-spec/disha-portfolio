"use client";
/* Press C, click anywhere, leave a note. Notes stay in the visitor's own browser;
   the Email button opens a message to you with the text filled in. */
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { PEOPLE, Face } from "./People";

type Note = { x: number; y: number; t: string; by?: string; at?: number };
const EMOJI = ["👏", "❤️", "🔥", "😍", "😂", "🤔", "👀", "🎉", "✨", "💡", "🙌", "🌿"];
type Pop = { left: number; top: number; at?: { x: number; y: number }; i?: number };
const NAME = "du-name", KEY = "du-notes", DRAFT = "du-draft";
const read = <T,>(k: string, d: T): T => { try { return JSON.parse(localStorage.getItem(k) ?? "null") ?? d; } catch { return d; } };
const save = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private window */ } };

export default function Comments({ on, setOn }: { on: boolean; setOn: (v: boolean) => void }) {
  const route = usePathname();
  const [stage, setStage] = useState("");
  useEffect(() => { const f = () => setStage(document.documentElement.dataset.stage === "works" ? "#works" : ""); f(); window.addEventListener("stagechange", f); return () => window.removeEventListener("stagechange", f); }, [route]);
  const path = route + (route === "/" ? stage : "");
  const [all, setAll] = useState<Record<string, Note[]>>({});
  const [pop, setPop] = useState<Pop | null>(null);
  const [text, setText] = useState(""), [name, setName] = useState(""), [pick, setPick] = useState(""), [list, setList] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  const notes = all[path] ?? [];
  useEffect(() => { setAll(read(KEY, {})); setText(read(DRAFT, "")); setName(read(NAME, "")); }, []);
  useEffect(() => { setPop(null); setOn(false); setList(false); }, [path, setOn]);
  useEffect(() => { document.body.classList.toggle("commenting", on); }, [on]);
  useEffect(() => { setPick(""); if (pop?.at) area.current?.focus(); }, [pop]);

  useEffect(() => {
    const spot = (x: number, y: number) => ({ left: Math.max(10, Math.min(x + 10, innerWidth - 300)), top: Math.max(10, Math.min(y, innerHeight - 330)) });
    const stop = (e: Event) => { if (on && !(e.target as Element).closest(".dock,.mode-btn,.note-pop,.pin,.notes,.case-x")) { e.preventDefault(); e.stopPropagation(); return true; } return false; };
    const click = (e: MouseEvent) => {
      if (stop(e)) { setOn(false); setPop({ ...spot(e.clientX, e.clientY), at: { x: e.pageX / document.documentElement.clientWidth, y: e.pageY } }); return; }
      const t = e.target as Element, pin = t.closest<HTMLElement>(".pin");
      if (pin) { const r = pin.getBoundingClientRect(); setPop({ ...spot(r.right, r.top), i: Number(pin.dataset.i) }); }
      else if (!t.closest(".note-pop")) setPop(null);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOn(false); setPop(null); return; }
      if ((e.target as Element).closest?.("input,textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() === "c") setOn(true);
      if (e.key.toLowerCase() === "v") setOn(false);
    };
    window.addEventListener("click", click, true); window.addEventListener("pointerdown", stop, true); window.addEventListener("keydown", key);
    return () => { window.removeEventListener("click", click, true); window.removeEventListener("pointerdown", stop, true); window.removeEventListener("keydown", key); };
  }, [on, setOn]);

  const update = (n: Note[]) => { const v = { ...all, [path]: n }; setAll(v); save(KEY, v); setPop(null); };
  const post = () => { if (!text.trim() || !pop?.at) return area.current?.focus(); update([...notes, { ...pop.at, t: text.trim(), by: name.trim(), at: Date.now() }]); setText(""); save(DRAFT, ""); };
  const put = (s: string) => { const a = area.current, at = a?.selectionStart ?? text.length, before = text.slice(0, at).replace(/@$/, s.startsWith("@") ? "" : "@"), v = before + s + text.slice(at); setText(v); save(DRAFT, v); setPick(""); requestAnimationFrame(() => { a?.focus(); a?.setSelectionRange(before.length + s.length, before.length + s.length); }); };
  const mail = (n: Note) => `mailto:${site.email}?subject=${encodeURIComponent("A comment on your portfolio")}&body=${encodeURIComponent(`${n.t}\n\n${n.by ? `From ${n.by}, on` : "On"} ${path}`)}`;
  const rich = (t: string) => t.split(/(@(?:Disha|Dee|Arjun|Riya|Mr\. Victor))/).map((x, i) => (i % 2 ? <mark key={i}>{x}</mark> : x));
  const when = (n: Note) => (n.at ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(n.at) : "");
  const open = pop?.i !== undefined ? notes[pop.i] : undefined;
  return (
    <>
      {notes.map((n, i) => <button key={i} className="pin" data-i={i} style={{ left: `${n.x * 100}%`, top: n.y }} aria-label={`Comment ${i + 1}`}>{i + 1}</button>)}
      {pop && (open || pop.at) && (
        <div className="note-pop" role="dialog" aria-label="Comment" style={{ left: pop.left, top: pop.top }}>
          {open ? (
            <><p><b>{open.by || "You"}</b> <i>{when(open)}</i><br />{rich(open.t)}</p><small>Only you can see this, in this browser.</small>
              <div><button onClick={() => update(notes.filter((_, j) => j !== pop.i))}>Delete</button><a className="go" href={mail(open)}>Email to Disha</a></div></>
          ) : (
            <><textarea id="note-text" ref={area} value={text} placeholder="Write a comment" aria-label="Your comment" onChange={(e) => { setText(e.target.value); save(DRAFT, e.target.value); setPick(e.target.value.slice(0, e.target.selectionStart).endsWith("@") ? "@" : ""); }} onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) post(); }} />
              {pick === "e" && <div className="note-emoji">{EMOJI.map((x) => <button key={x} onClick={() => put(x)}>{x}</button>)}</div>}
              {pick === "@" && <div className="note-people"><button onClick={() => put("@Disha ")}>Disha</button>{PEOPLE.map((p) => <button key={p.name} onClick={() => put(`@${p.name} `)}><Face p={p} />{p.name}</button>)}</div>}
              <div className="note-tools"><button aria-label="Emoji" aria-pressed={pick === "e"} onClick={() => setPick(pick === "e" ? "" : "e")}><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.600"><circle cx="10" cy="10" r="7.500" /><path d="M7 12c1.500 2 4.500 2 6 0M7.500 8v.1M12.500 8v.1" strokeLinecap="round" /></svg></button><button aria-label="Mention someone" aria-pressed={pick === "@"} onClick={() => setPick(pick === "@" ? "" : "@")}>@</button><input id="note-name" value={name} placeholder="Your name" aria-label="Your name" autoComplete="name" onChange={(e) => { setName(e.target.value); save(NAME, e.target.value); }} /></div>
              <small>Saved in this browser. You can email it to me after.</small>
              <div><button onClick={() => setPop(null)}>Cancel</button><button className="go" onClick={post}>Post</button></div></>
          )}
        </div>
      )}
      {notes.length > 0 && <button className="notes-open notes" onClick={() => setList(!list)} aria-expanded={list}>{notes.length} {notes.length === 1 ? "comment" : "comments"}</button>}
      {list && notes.length > 0 && (
        <aside className="notes-list notes" aria-label="Comments on this page"><header>Comments<button onClick={() => setList(false)} aria-label="Close">×</button></header>
          {notes.map((n, i) => <button key={i} onClick={() => { scrollTo({ top: Math.max(0, n.y - innerHeight / 2), behavior: "smooth" }); setList(false); setTimeout(() => setPop({ left: Math.min(n.x * innerWidth + 40, innerWidth - 300), top: innerHeight / 3, i }), 450); }}><b>{n.by || "You"}</b> <i>{when(n)}</i><span>{n.t}</span></button>)}</aside>
      )}
    </>
  );
}
