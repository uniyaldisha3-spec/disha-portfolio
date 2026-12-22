"use client";
/* Home-page cards: one real, playable moment from each product instead of screenshots. */
import { useEffect, useRef, useState } from "react";
import { asset } from "./proto/asset";

/* ───────── Blu: a ten-second check-in, shared only with her say ───────── */
const MOODS = [
  { k: "Great", c: 1 }, { k: "Good", c: 0.55 }, { k: "Okay", c: 0 }, { k: "Low", c: -0.55 }, { k: "Awful", c: -1 },
];
function Face({ c, on }: { c: number; on?: boolean }) {
  const ring = Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2;
    return <circle key={i} cx={16 + Math.cos(a) * 13} cy={16 + Math.sin(a) * 13} r={1.05} />;
  });
  const mouth = Array.from({ length: 5 }, (_, i) => {
    const x = 11 + i * 2.5, t = (i - 2) / 2;
    return <circle key={i} cx={x} cy={20.5 + c * 2.6 * (1 - t * t) - c * 1.2} r={1.05} />;
  });
  return (
    <svg viewBox="0 0 32 32" className={`mo-face${on ? " on" : ""}`} aria-hidden>
      <g fill="currentColor">{ring}<circle cx="12" cy="13" r="1.3" /><circle cx="20" cy="13" r="1.3" />{mouth}</g>
    </svg>
  );
}
function BluMoment() {
  const [m, setM] = useState<number | null>(null);
  const [share, setShare] = useState(false);
  const low = m !== null && m >= 3;
  return (
    <div className="mo mo-blu">
      <div className="mo-card">
        <p className="mo-q">{m === null ? "How are you feeling today?" : "Logged in 10 seconds"}</p>
        <div className="mo-faces">
          {MOODS.map((x, i) => (
            <button key={x.k} type="button" className={m === i ? "on" : ""} onClick={() => { setM(i); setShare(false); }} aria-pressed={m === i}>
              <Face c={x.c} on={m === i} /><span>{x.k}</span>
            </button>
          ))}
        </div>
        <div className={`mo-reply${m !== null ? " show" : ""}`}>
          {m === null ? null : low ? (
            <>
              <p>That sounds heavy. Would you like Arjun to know today was hard?</p>
              <button type="button" className={`mo-switch${share ? " on" : ""}`} onClick={() => setShare(!share)} aria-pressed={share}>
                <i /><span>{share ? "Arjun will see “Today was hard”, nothing else" : "Share with Arjun"}</span>
              </button>
            </>
          ) : m === 2 ? (
            <p>Thanks for checking in. A two-minute breathing break is ready whenever you are.</p>
          ) : (
            <p>Lovely. That’s 5 good days out of 7 this week.</p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ───────── Saath: a pause before money moves ───────── */
function SaathMoment() {
  const [step, setStep] = useState<"send" | "pause" | "call">("send");
  const [hold, setHold] = useState(0);
  const raf = useRef(0);
  const start = () => {
    const t0 = performance.now();
    const tick = () => {
      const p = Math.min(1, (performance.now() - t0) / 900);
      setHold(p);
      if (p < 1) raf.current = requestAnimationFrame(tick);
      else { setStep("pause"); setHold(0); }
    };
    raf.current = requestAnimationFrame(tick);
  };
  const stop = () => { cancelAnimationFrame(raf.current); setHold(0); };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return (
    <div className="mo mo-saath">
      <div className={`mo-card${step !== "send" ? " dim" : ""}`}>
        <p className="mo-small">On a call with +91 98•••• 4021</p>
        <p className="mo-amt">₹50,000</p>
        <p className="mo-small">to an account you haven’t paid before</p>
        <button type="button" className="mo-hold" onPointerDown={start} onPointerUp={stop} onPointerLeave={stop}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setStep("pause"); } }}>
          <i style={{ transform: `scaleX(${hold})` }} /><span>Hold to send</span>
        </button>
      </div>
      <div className={`mo-sheet${step !== "send" ? " show" : ""}`}>
        {step === "call" ? (
          <>
            <p className="mo-calling"><span className="mo-av">R</span>Calling Riya in Toronto…</p>
            <button type="button" className="mo-link" onClick={() => setStep("send")}>Start over</button>
          </>
        ) : (
          <>
            <p className="mo-h">Let’s pause for a moment.</p>
            <p>Callers who rush you to pay are often scams. Riya can check this with you first.</p>
            <div className="mo-btns">
              <button type="button" className="mo-pri" onClick={() => setStep("call")}>Call Riya first</button>
              <button type="button" className="mo-sec" onClick={() => setStep("send")}>Not now</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ───────── Khwaaish: ask once, get one cart across two apps ───────── */
const CART = [
  { app: "z", n: "Dairy Milk Silk", p: 160, img: "silk" },
  { app: "z", n: "Maggi, 4 × 70 g", p: 56, img: "maggi" },
  { app: "z", n: "ACT II Popcorn", p: 128, img: "act2" },
  { app: "m", n: "Diet Coke × 2", p: 80, img: "coke" },
  { app: "m", n: "Shimla Apples", p: 105, img: "apples" },
];
function KhMoment() {
  const [st, setSt] = useState<"idle" | "typing" | "think" | "cart">("idle");
  const [txt, setTxt] = useState("");
  const [one, setOne] = useState(false);
  const ask = "Movie night for 4";
  const go = () => {
    if (st !== "idle") return;
    setSt("typing");
    let i = 0;
    const id = setInterval(() => {
      i++; setTxt(ask.slice(0, i));
      if (i >= ask.length) { clearInterval(id); setSt("think"); setTimeout(() => setSt("cart"), 1100); }
    }, 45);
  };
  const total = one ? 556 : 529;
  return (
    <div className="mo mo-kh">
      <div className="mo-card">
        <div className="mo-input"><b className="kh-logo">khwaa<i>*</i>sh</b><span>{txt || <em>What do you need?</em>}</span></div>
        {st === "idle" && <button type="button" className="mo-chip" onClick={go}>✦ {ask}</button>}
        {st === "think" && <p className="mo-ai">✦ Comparing Zepto and Instamart<span className="mo-dots"><i /><i /><i /></span></p>}
        {st === "cart" && (
          <>
            <p className="mo-ai">✦ {one ? "All from Zepto costs ₹27 more." : "Split across 2 apps, you save ₹27."}</p>
            <div className="mo-items">
              {CART.map((it, i) => (
                <div key={it.n} className={`mo-item ${one ? "z" : it.app}`} style={{ animationDelay: `${i * 70}ms` }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(`proto/${it.img}.webp`)} alt="" /><span>{it.n}</span><em>{one || it.app === "z" ? "Zepto" : "Instamart"}</em>
                </div>
              ))}
            </div>
            <div className="mo-foot">
              <div className="mo-tabs">
                <button type="button" className={!one ? "on" : ""} onClick={() => setOne(false)}>Best value</button>
                <button type="button" className={one ? "on" : ""} onClick={() => setOne(true)}>Zepto only</button>
              </div>
              <b>₹{total}</b>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ───────── Lumen: body first, then the pain point, then the treatment ───────── */
const LAYERS = ["skin", "muscles", "bones"];
const STEPS = [
  { h: "This is your knee", p: "Where your thigh bone meets your shin." },
  { h: "Why it hurts", p: "The cushion between the bones has worn thin, so they rub." },
  { h: "What helps", p: "Gentle exercise and a brace take the load off the joint." },
];
function LumenMoment() {
  const [v, setV] = useState(0);
  const [step, setStep] = useState(-1);
  const layer = Math.min(2, Math.floor(v / 34));
  return (
    <div className="mo mo-lu">
      <div className="mo-body">
        {LAYERS.map((l, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={l} src={asset(`proto/lu-${l}.webp`)} alt="" style={{ opacity: i === layer ? 1 : 0 }} />
        ))}
        {layer === 2 && <button type="button" className="mo-spot" onClick={() => setStep(0)} aria-label="Show the knee"><i /></button>}
      </div>
      <div className="mo-side">
        {step < 0 ? (
          <>
            <p className="mo-h">{layer === 2 ? "Tap the glowing knee" : "Look inside the body"}</p>
            <p className="mo-small">Drag to go from skin to muscle to bone</p>
            <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} aria-label="Body layer" />
            <div className="mo-ticks"><span className={layer === 0 ? "on" : ""}>Skin</span><span className={layer === 1 ? "on" : ""}>Muscle</span><span className={layer === 2 ? "on" : ""}>Bone</span></div>
          </>
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="mo-knee" src={asset("proto/lu-knee.webp")} alt="" />
            <p className="mo-step">{step + 1} of 3</p>
            <p className="mo-h">{STEPS[step].h}</p>
            <p className="mo-small">{STEPS[step].p}</p>
            <button type="button" className="mo-pri" onClick={() => (step < 2 ? setStep(step + 1) : (setStep(-1), setV(0)))}>{step < 2 ? "Next" : "Start over"}</button>
          </>
        )}
      </div>
    </div>
  );
}

export default function Moment({ slug }: { slug: string }) {
  switch (slug) {
    case "blu": return <BluMoment />;
    case "saath": return <SaathMoment />;
    case "khwaaish": return <KhMoment />;
    case "lumen": return <LumenMoment />;
    default: return null;
  }
}
