"use client";
/* Blu case study: the signal-routing system as something you can operate.
   Toggle who she shares with and watch the signal flow; a mention of harm overrides it. */
import { useState } from "react";

const W = 760, H = 340;
type P = { x: number; y: number };
const N: Record<string, P> = {
  check: { x: 80, y: 130 }, pattern: { x: 250, y: 130 }, gate: { x: 430, y: 130 },
  mother: { x: 655, y: 50 }, partner: { x: 655, y: 130 }, doctor: { x: 655, y: 210 }, care: { x: 655, y: 300 },
};
const pct = (p: P) => ({ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` });
const list = (xs: (string | false)[]) => { const a = xs.filter(Boolean) as string[]; return a.length < 2 ? a[0] : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`; };
const curve = (a: P, b: P) => `M${a.x} ${a.y} C ${(a.x + b.x) / 2} ${a.y}, ${(a.x + b.x) / 2} ${b.y}, ${b.x} ${b.y}`;

export default function ConsentMap() {
  const [partner, setPartner] = useState(true);
  const [doctor, setDoctor] = useState(false);
  const [harm, setHarm] = useState(false);
  const gateR = { x: N.gate.x + 72, y: N.gate.y };
  const to = (k: string) => ({ x: N[k].x - 82, y: N[k].y });
  const lines = [
    { k: "mother", on: !harm, d: curve(gateR, to("mother")) },
    { k: "partner", on: !harm && partner, d: curve(gateR, to("partner")) },
    { k: "doctor", on: !harm && doctor, d: curve(gateR, to("doctor")) },
  ];
  return (
    <div className="cm" data-harm={harm || undefined}>
      <div className="cm-stage">
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden>
          <path className={`cm-l${harm ? " off" : " on"}`} d={`M${N.check.x + 62} ${N.check.y} L${N.pattern.x - 70} ${N.pattern.y}`} />
          <path className={`cm-l${harm ? " off" : " on"}`} d={`M${N.pattern.x + 70} ${N.pattern.y} L${N.gate.x - 72} ${N.gate.y}`} />
          {lines.map((l) => <path key={l.k} className={`cm-l ${l.on ? "on" : "off"}`} d={l.d} />)}
          <path className={`cm-l harm${harm ? " on" : ""}`} d={`M${N.check.x} ${N.check.y + 34} C ${N.check.x} ${N.care.y}, ${N.care.x - 260} ${N.care.y}, ${N.care.x - 82} ${N.care.y}`} />
        </svg>

        <div className="cm-n" style={pct(N.check)}><b>Mother checks in</b><span>10 seconds, one question</span></div>
        <div className={`cm-n${harm ? " mute" : ""}`} style={pct(N.pattern)}><b>Blu reads the pattern</b><span>14-day trends</span></div>
        <div className={`cm-n dark${harm ? " mute" : ""}`} style={pct(N.gate)}>
          <b>Her consent gate</b>
          <button type="button" className={`cm-t${partner ? " on" : ""}`} onClick={() => setPartner(!partner)} disabled={harm} aria-pressed={partner}><i />Partner</button>
          <button type="button" className={`cm-t${doctor ? " on" : ""}`} onClick={() => setDoctor(!doctor)} disabled={harm} aria-pressed={doctor}><i />Doctor</button>
        </div>
        <div className={`cm-n${lines[0].on ? "" : " mute"}`} style={pct(N.mother)}><b>Mother</b><span>Plain-language insight</span></div>
        <div className={`cm-n${lines[1].on ? "" : " mute"}`} style={pct(N.partner)}><b>Partner</b><span>{lines[1].on ? "Only the summary she allows" : "Not shared"}</span></div>
        <div className={`cm-n${lines[2].on ? "" : " mute"}`} style={pct(N.doctor)}><b>Doctor</b><span>{lines[2].on ? "Risk-ranked flag before visits" : "Not shared"}</span></div>
        <div className={`cm-n care${harm ? " alert" : " mute"}`} style={pct(N.care)}><b>Care team alerted</b><span>Always, whatever the settings</span></div>
      </div>
      <div className="cm-bar">
        <p>{harm
          ? "A mention of harm skips every setting: logging stops, Tele MANAS 14416 is offered, and her care team is alerted. She is told about this rule when she sets Blu up."
          : `Right now her check-in reaches ${list(["her", partner && "her partner", doctor && "her doctor"])}. Every signal goes through her consent, and she can change it any time.`}</p>
        <button type="button" className={`cm-harm${harm ? " on" : ""}`} onClick={() => setHarm(!harm)}>{harm ? "Back to normal" : "What if she mentions harm?"}</button>
      </div>
    </div>
  );
}
