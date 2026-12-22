"use client";
/* The toolkit folder. Hover, tap or focus opens it. Edit the list in content/site.ts. */
import { useEffect, useState } from "react";
import { about } from "@/content/site";
import { asset } from "./proto/asset";
import { Glyphs } from "./Glyphs";
import { PEOPLE, Face, Arrow } from "./People";

export default function Toolkit() {
  const tools = about.toolkit;
  const [hover, setHover] = useState(false), [pin, setPin] = useState(false), [step, setStep] = useState(0);
  const open = hover || pin, riya = PEOPLE[2];
  // Riya picks the last item, swaps it for the bonsai, then puts it back
  useEffect(() => {
    setStep(0);
    if (!open || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = [1500, 2700, 5400].map((ms, i) => setTimeout(() => setStep(i + 1), ms));
    return () => t.forEach(clearTimeout);
  }, [open]);
  const n = tools.length;
  return (
    <button className={`kit${open ? " open" : ""}`} aria-expanded={open} aria-label={`Toolkit: ${tools.map((t) => t.name).join(", ")}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)} onPointerLeave={() => setHover(false)} onClick={() => setPin(!pin)}>
      <span className="kit-back" />
      {tools.map((t, i) => {
        const k = i - (n - 1) / 2, last = i === n - 1, swap = last && step === 2;
        return (
          <span className="kit-item" key={t.name} style={{ ["--x" as string]: k, ["--y" as string]: k * k, ["--d" as string]: `${i * 28}ms`, zIndex: 2 + i }}>
            <span className={`kit-label${i % 2 ? " hi" : ""}`}>{swap ? "Bonsai" : t.name}</span>
            {t.image || swap ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={asset(swap ? "shelf/bonsai.webp" : t.image!)} alt="" />
            ) : (
              <span className="cap" style={{ ["--c" as string]: t.color }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round">{Glyphs[t.icon!]}</svg></span>
            )}
            {last && open && step > 0 && step < 3 && (
              <span className="kit-sel sel" style={{ ["--accent" as string]: riya.c }}><i /><i /><i /><i />
                <span className="kit-riya" style={{ color: riya.c }}><Arrow /><span className="cur-name"><Face p={riya} />Riya</span>
                  <span className="cur-say" style={{ display: "block" }}>{step === 1 ? "Can I swap this one?" : "Much calmer."}</span></span></span>
            )}
          </span>
        );
      })}
      <span className="kit-front"><b>Toolkit</b><span>{n} items</span></span>
    </button>
  );
}
