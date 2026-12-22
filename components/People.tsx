"use client";
/* The people from the case studies: names, colours, faces and what they say. */
import { useEffect } from "react";
import { asset } from "./proto/asset";

export type Person = { name: string; c: string; soft: string; img: string; slug: string; tag: string; role: string; text: string; hi: string[] };
export const PEOPLE: Person[] = [
  { name: "Dee", c: "#c23b88", soft: "#f0c4de", img: "dee", slug: "blu", tag: "Blu", role: "Six weeks postpartum", text: "Has ten seconds and no energy to explain herself. If a check-in feels like a form, she’s gone.", hi: ["Shh, the baby’s asleep.", "Oh! Hi. Is it morning?", "I’m fine. Really. Okay, a bit tired."] },
  { name: "Arjun", c: "#23834a", soft: "#bfe8a4", img: "arjun", slug: "blu", tag: "Blu", role: "Dee’s partner", text: "Wants to help but doesn’t know how. Give him one clear ask and he’ll say “I’ve got it”.", hi: ["Hey! I’ve got bedtime tonight.", "Need a hand with anything?", "Two minutes, warming a bottle."] },
  { name: "Riya", c: "#7653e8", soft: "#d3c8fb", img: "riya", slug: "saath", tag: "Saath", role: "Daughter, 10 hours away", text: "Lives in Toronto and calls her father every Sunday. Wants to know what’s coming without checking up on him.", hi: ["Hi! It’s 6 am here.", "Is this about Papa?", "Quick, before my standup."] },
  { name: "Mr. Victor", c: "#bd5316", soft: "#ffd2b0", img: "victor", slug: "lumen", tag: "Lumen", role: "64, sore left knee", text: "Trusts his doctor and rarely asks questions. One calm window, few words, and nothing that makes him dizzy.", hi: ["Hello, hello. Mind the knee.", "Slowly, please.", "Is this the headset?"] },
];
/** A 3D head (public/people) with live eyes that follow the pointer (see useGaze) and blink. */
export const Face = ({ p }: { p: Person }) => <Head img={p.img} />;
export const Head = ({ img }: { img: string }) => (
  <svg className="pface" viewBox="0 0 100 100" aria-hidden>
    <image href={asset(`people/${img}.webp`)} width="100" height="100" />
    <g className="pface-eyes"><g className="pface-lids">{[40.7, 59.3].map((x) => <g key={x}><ellipse cx={x} cy="53.700" rx="2.700" ry="3.500" fill="#1c1420" /><circle cx={x + 0.9} cy="52.200" r=".85" fill="#fff" /></g>)}</g></g>
  </svg>
);
export function useGaze() {
  useEffect(() => {
    let raf = 0;
    const mv = (e: PointerEvent) => {
      raf ||= requestAnimationFrame(() => {
        raf = 0;
        document.querySelectorAll<SVGGElement>(".pface-eyes").forEach((g) => {
          const r = g.ownerSVGElement!.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
          const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, d = Math.hypot(x, y) || 1, k = Math.min(2, d / 60);
          g.setAttribute("transform", `translate(${((x / d) * k).toFixed(1)} ${((y / d) * k).toFixed(1)})`);
        });
      });
    };
    window.addEventListener("pointermove", mv, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", mv); };
  }, []);
}
export const Arrow = () => <svg className="arrow" viewBox="0 0 20 20" aria-hidden><path d="M2 2l15 6-6.500 2.500L8 17z" fill="currentColor" stroke="#fff" strokeWidth="1.400" /></svg>;
