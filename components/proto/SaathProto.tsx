"use client";
import { useCallback, useEffect, useState } from "react";
import { Mode, Phone, Stage, useAutoplay } from "./Engine";

const RULES = [
  "Police, CBI or RBI never ask for money on a call",
  "A “digital arrest” has no legal standing",
  "Never share an OTP, PIN or your screen",
];

function useCount(target: number, run: number) {
  const [v, setV] = useState(target);
  useEffect(() => {
    if (!run) { setV(target); return; }
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1100); setV(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    setV(0); raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run]);
  return v;
}
const inr = (n: number) => "₹" + n.toLocaleString("en-IN") + ".00";

export default function SaathProto({ mode }: { mode: Mode }) {
  const [screen, setScreen] = useState<"home" | "scam" | "calling">("home");
  const [rules, setRules] = useState(0);
  const [tick, setTick] = useState(0);
  const [started, setStarted] = useState(false);
  const bal = useCount(1914210, screen === "home" ? tick : 0);

  const reset = useCallback(() => { setScreen("home"); setRules(0); setStarted(false); setTick((t) => t + 1); }, []);
  const openScam = () => { setScreen("scam"); setRules(0); [1, 2, 3].forEach((n) => setTimeout(() => setRules((r) => Math.max(r, n)), 250 * n)); };

  const demo = useAutoplay(() => [
    { zoom: 2, focus: "bal", wait: 1500 },
    { zoom: 1.9, focus: "task", t: "start", act: () => setStarted(true), wait: 900 },
    { zoom: 1, t: "callcheck", act: openScam, wait: 600 },
    { zoom: 1.8, focus: "rules", wait: 1900 },
    { zoom: 1, t: "riya", act: () => setScreen("calling"), wait: 2200 },
  ], reset, mode);

  return (
    <Stage mode={mode} demo={demo}>
      <div className="pt-bg saath" />
      <Phone className="saath">
        <div className={`pt-view ${screen === "home" ? "in" : "out-left"}`}>
          <div className="sa-white">
            <div className="sa-top"><span className="sa-av">RV</span><span className="sa-greet">Good evening<br /><b>Ramesh ji.</b></span><span className="sa-icons">◌ ◔ ⊞</span></div>
            <p className="sa-mini">Money in my accounts</p>
            <p className="sa-bal" data-t="bal">{inr(bal)}</p>
            <div className="sa-pills">
              <button data-t="callcheck" onClick={openScam}>⛉ Call check</button>
              <button>▤ Pay bill</button>
              <button className="sq">⊞</button>
            </div>
          </div>
          <div className="sa-black">
            <div className="sa-cards">
              <div className="sa-card a"><div className="sa-art" /><span className="sa-mini">Savings ··4471</span><b>₹6,64,210</b></div>
              <div className="sa-card b"><div className="sa-art2" /><span className="sa-mini">Fixed deposits · 3</span><b>₹12,50,000</b></div>
            </div>
            <p className="sa-head">Needs you →</p>
            <div className="sa-task" data-t="task">
              <span className="sa-doc">▢</span>
              <span><b>Life certificate</b><small>Due 30 Nov · 14 days left</small></span>
              <button data-t="start" className={started ? "done" : ""} onClick={() => setStarted(true)}>{started ? "Started ✓" : "Start"}</button>
            </div>
            <p className="sa-head">Family →</p>
            <div className="sa-fam"><span><i>R</i>Riya</span><span><i className="n">N</i>Neha</span></div>
          </div>
        </div>

        <div className={`pt-view sa-scam ${screen === "scam" ? "in" : screen === "home" ? "out-right" : "out-left"}`}>
          <div className="sa-top dark"><span className="sa-x" onClick={() => setScreen("home")}>✕</span><span className="sa-only">Only you can see this</span></div>
          <p className="sa-h">Is this call real?</p>
          <p className="sa-mini">Take your time. A real officer will never rush you.</p>
          <ol data-t="rules">
            {RULES.map((r, i) => <li key={r} className={rules > i ? "in" : ""}><span>{i + 1}</span>{r}</li>)}
          </ol>
          <p className="sa-head">Talk to someone first →</p>
          <div className="sa-fam dark"><span><i>R</i>Riya</span><span><i className="n">N</i>Neha</span><span className="red">☏ 1930</span></div>
          <button data-t="riya" className="sa-call" onClick={() => setScreen("calling")}>☏ Call Riya now</button>
        </div>

        <div className={`pt-view sa-calling ${screen === "calling" ? "in" : "out-right"}`}>
          <div className="sa-ring"><i /><i /><span>R</span></div>
          <p className="sa-h c">Calling Riya…</p>
          <p className="sa-mini c">Toronto · 10:00 am · good time to call</p>
          <p className="sa-mini c">Neha has been told too.</p>
          <button className="sa-end" onClick={() => setScreen("home")}>End</button>
        </div>
      </Phone>
    </Stage>
  );
}
