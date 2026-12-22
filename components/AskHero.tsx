"use client";
/* Hero: ask the portfolio a question, agent-style. Answers are written by Disha and matched
   by keywords (no AI service), and the matching projects light up below. */
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

type A = { q: string; keys: string[]; a: string; slugs: string[] };
const ANSWERS: A[] = [
  { q: "AI products", keys: ["ai", "agent", "llm", "commerce", "shopping", "khwaaish"], slugs: ["khwaaish"],
    a: "Khwaaish is an AI shopping agent that builds one cart across Zepto and Instamart. I designed the agent’s questions and turned the cart into a decision you approve, not a list you build." },
  { q: "Healthcare", keys: ["health", "medical", "mental", "doctor", "patient", "care", "blu", "postpartum"], slugs: ["blu", "lumen"],
    a: "Two projects: Blu, ten-second check-ins for new mothers that reach her partner and doctor only with her say, and Lumen, which shows patients their diagnosis on their own body in mixed reality." },
  { q: "Fintech", keys: ["fintech", "money", "finance", "bank", "payment", "scam", "saath", "nri"], slugs: ["saath"],
    a: "Saath helps ageing parents in India manage money with their children abroad, with a pause before money moves and a safety path for scam calls." },
  { q: "Mixed reality", keys: ["mixed", "reality", "xr", "vr", "ar", "spatial", "quest", "3d", "lumen"], slugs: ["lumen"],
    a: "Lumen runs on a Meta Quest 2: the patient sees their body in their own room, then the pain point, then the treatment. I built a coded WebXR prototype and a spatial design system." },
  { q: "How do you work?", keys: ["how", "process", "work", "approach", "method", "research"], slugs: [],
    a: "I take products from research to a clickable prototype. I design for the worst moment first, keep the interface calm, and let people stay in control." },
  { q: "Are you available?", keys: ["hire", "available", "contact", "email", "job", "role", "freelance", "reach"], slugs: [],
    a: `Yes, I’m open to new roles. Write to me at ${site.email}.` },
];

function match(text: string): A | null {
  const words = text.toLowerCase().split(/[^a-z0-9]+/);
  let best: A | null = null, score = 0;
  for (const a of ANSWERS) {
    const s = a.keys.filter((k) => words.includes(k)).length;
    if (s > score) { best = a; score = s; }
  }
  return best;
}

export default function AskHero() {
  const [val, setVal] = useState("");
  const [ans, setAns] = useState<{ q: string; a: string; slugs: string[] } | null>(null);
  const [shown, setShown] = useState("");
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  // light up the matching project cards
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>(".card[data-slug]");
    const on = ans?.slugs.length ? ans.slugs : null;
    cards.forEach((c) => {
      c.classList.toggle("hl", !!on && on.includes(c.dataset.slug!));
      c.classList.toggle("dimmed", !!on && !on.includes(c.dataset.slug!));
    });
  }, [ans]);

  const answer = (q: string) => {
    const m = match(q);
    const next = m ? { q, a: m.a, slugs: m.slugs } : { q, a: `I don’t have an answer for that yet. Try one of the suggestions, or write to me at ${site.email}.`, slugs: [] };
    setAns(next); setShown("");
    if (timer.current) clearInterval(timer.current);
    let i = 0;
    timer.current = setInterval(() => {
      i += 3; setShown(next.a.slice(0, i));
      if (i >= next.a.length && timer.current) clearInterval(timer.current);
    }, 16);
  };
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  const showWork = () => {
    const el = document.querySelector<HTMLElement>(`.card[data-slug="${ans?.slugs[0]}"]`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="ask rise rise-2">
      <form className="ask-box" onSubmit={(e) => { e.preventDefault(); if (val.trim()) { answer(val.trim()); setVal(""); } }}>
        <span className="ask-spark" aria-hidden>✦</span>
        <input value={val} onChange={(e) => setVal(e.target.value)} placeholder="Ask about my work…" aria-label="Ask about my work" />
        <button type="submit" disabled={!val.trim()} aria-label="Ask">↑</button>
      </form>
      <div className="ask-chips">
        {ANSWERS.map((a) => (
          <button key={a.q} type="button" className={ans?.q === a.q ? "on" : ""} onClick={() => answer(a.q)}>{a.q}</button>
        ))}
      </div>
      {ans && (
        <div className="ask-ans" aria-live="polite">
          <p>{shown}<span className="ask-caret" aria-hidden /></p>
          <div className="ask-row">
            {ans.slugs.length > 0 && shown.length >= ans.a.length && (
              <button type="button" className="ask-go" onClick={showWork}>Show me {ans.slugs.length > 1 ? "the projects" : "the project"} ↓</button>
            )}
            <button type="button" className="ask-x" onClick={() => setAns(null)}>Clear</button>
          </div>
        </div>
      )}
    </div>
  );
}
