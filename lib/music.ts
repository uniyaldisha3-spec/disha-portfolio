"use client";
/* The record player. Plays Apple's official 30-second preview of "Hotel California",
   looked up in the visitor's browser. If it can't load, the label says so and nothing else
   plays. One player for the whole site. */
import { useEffect, useSyncExternalStore } from "react";

type State = { playing: boolean; title: string; failed: boolean };
const SONG = "Hotel California · Eagles";
let state: State = { playing: false, title: SONG, failed: false };
const subs = new Set<() => void>();
const set = (s: Partial<State>) => { state = { ...state, ...s }; subs.forEach((f) => f()); };

let el: HTMLAudioElement | null = null;
let asked: Promise<void> | null = null;
let pinned = false, unlocked = false, want = false, raf = 0;

function load() {
  return (asked ??= new Promise<void>((done) => {
    const w = window as unknown as Record<string, unknown>;
    const finish = () => { done(); };
    w.__pmPreview = (d: { results?: { previewUrl?: string }[] }) => {
      const url = d.results?.[0]?.previewUrl;
      if (url) { el = new Audio(url); el.loop = true; el.volume = 0; el.preload = "auto"; el.onerror = () => { el = null; if (want) fail(); }; }
      finish();
    };
    const sc = document.createElement("script");
    sc.src = "https://itunes.apple.com/search?term=eagles+hotel+california&entity=song&limit=1&callback=__pmPreview";
    sc.onerror = finish;
    setTimeout(finish, 4000);
    document.body.appendChild(sc);
  }));
}

function fade(to: number) {
  const a = el; if (!a) return;
  cancelAnimationFrame(raf);
  const step = () => {
    a.volume = Math.max(0, Math.min(1, a.volume + Math.sign(to - a.volume) * 0.015));
    if (Math.abs(a.volume - to) > 0.015) raf = requestAnimationFrame(step);
    else { a.volume = to; if (!to) a.pause(); }
  };
  step();
}
const fail = () => { want = false; pinned = false; set({ playing: false, failed: true }); };
function start() {
  if (!el) return fail();
  want = true; set({ playing: true, failed: false });
  el.play().then(() => want && fade(0.35)).catch(() => want && fail());
}
function stop() { want = false; pinned = false; set({ playing: false }); fade(0); }

/* click: keeps playing until the next click. hover: a taster, once the visitor has clicked anywhere */
async function toggle() {
  if (pinned) return stop();
  pinned = true; want = true;
  if (!el) await load();
  if (want) start();
}
const peek = () => { if (unlocked && !pinned) { want = true; load().then(() => el && want && !pinned && start()); } };
const unpeek = () => { if (!pinned) stop(); };

export function useMusic() {
  const s = useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => state, () => state);
  useEffect(() => {
    load();
    const u = () => { unlocked = true; };
    window.addEventListener("click", u, { once: true });
    return () => window.removeEventListener("click", u);
  }, []);
  return { ...s, toggle, peek, unpeek };
}
