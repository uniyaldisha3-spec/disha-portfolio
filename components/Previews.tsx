"use client";
/*
  Coded recreations of moments from Disha's case studies.
  Used as home-card covers (until a cover video/image is added)
  and as cards on the Sketches board. All are small and interactive.
*/
import { useEffect, useState } from "react";

function Phone({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <div className={`pv-phone ${tone}`}>
      <div className="pv-status"><span>9:41</span><span className="pv-island" /><span>●●●</span></div>
      {children}
    </div>
  );
}

/* ── Blu ─────────────────────────────────────────────── */
const moods = [
  { k: "Great", c: "#7fb4ff" },
  { k: "Good", c: "#9cc6ff" },
  { k: "Okay", c: "#c8d8ee" },
  { k: "Low", c: "#d9cfe8" },
  { k: "Awful", c: "#e7c9d2" },
];

export function BluCheckin({ auto = true }: { auto?: boolean }) {
  const [pick, setPick] = useState(1);
  const [touched, setTouched] = useState(false);
  const tags = ["Slept a bit more", "Baby settled", "Arjun helped", "Got outside"];
  const [on, setOn] = useState<string[]>(["Baby settled", "Arjun helped"]);
  useEffect(() => {
    if (!auto || touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setPick((p) => (p + 1) % 3), 1800);
    return () => clearInterval(t);
  }, [auto, touched]);
  return (
    <Phone>
      <div className="pv-blu">
        <p className="pv-h">How are you, really?</p>
        <p className="pv-sub">Ten seconds. Only you see it unless you share.</p>
        <div className="pv-moods" role="radiogroup" aria-label="Mood">
          {moods.map((m, i) => (
            <button
              key={m.k}
              role="radio"
              aria-checked={pick === i}
              className={pick === i ? "on" : ""}
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); setTouched(true); setPick(i); }}
            >
              <span style={{ background: m.c }} />
              {m.k}
            </button>
          ))}
        </div>
        <p className="pv-label">What’s behind it?</p>
        <div className="pv-tags">
          {tags.map((t) => (
            <button
              key={t}
              className={on.includes(t) ? "on" : ""}
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); setOn((o) => (o.includes(t) ? o.filter((x) => x !== t) : [...o, t])); }}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="pv-blu-btn">Save check-in</div>
        <p className="pv-fine">Dr. Rao sees this · Arjun sees “{moods[pick].k}”</p>
      </div>
    </Phone>
  );
}

export function BluNoticed() {
  return (
    <div className="pv-card pv-blu-card" style={{ width: 280 }}>
      <p className="pv-eyebrow">Blu noticed</p>
      <p className="pv-body">Your mood dips after nights under 4 hours. Arjun has the 2 AM feed tonight.</p>
      <span className="pv-link">Talk it through →</span>
    </div>
  );
}

export function BluSignals() {
  const s = [
    ["Sleep", "4h 50m", "avg per night"],
    ["Mood", "5 / 7", "good days"],
    ["Anxiety", "5×", "logged this week"],
    ["Medicines", "92%", "taken on time"],
  ];
  return (
    <div className="pv-card" style={{ width: 300 }}>
      <div className="pv-row"><b>Your signals</b><span className="pv-sub">Last 14 days</span></div>
      <div className="pv-stats">
        {s.map(([a, b, c]) => (
          <div key={a}><span className="pv-sub">{a}</span><b>{b}</b><span className="pv-sub">{c}</span></div>
        ))}
      </div>
    </div>
  );
}

export function BluPartner() {
  const [done, setDone] = useState(false);
  return (
    <div className="pv-card" style={{ width: 290 }}>
      <div className="pv-row"><span className="pv-av">D</span><span className="pv-sub">Dee asked you · 10 min ago</span></div>
      <p className="pv-body">“Can you handle bedtime tonight? I need an early night.”</p>
      <div className="pv-row" style={{ gap: 8 }}>
        <button className={`pv-btn ${done ? "ok" : ""}`} onClick={(e) => { e.stopPropagation(); setDone(true); }}>
          {done ? "✓ Got it" : "I’ve got it"}
        </button>
        <button className="pv-btn ghost">Reply</button>
      </div>
    </div>
  );
}

/* ── Saath ───────────────────────────────────────────── */
export function SaathScam() {
  return (
    <Phone>
      <div className="pv-saath">
        <span className="pv-chip">Only you can see this</span>
        <p className="pv-h">Is this call real?</p>
        <p className="pv-sub">Take your time. A real officer will never rush you.</p>
        <ol>
          <li><span>1</span>Police, CBI or RBI never ask for money on a call</li>
          <li><span>2</span>A “digital arrest” has no legal standing</li>
          <li><span>3</span>Never share an OTP, PIN or your screen</li>
        </ol>
        <p className="pv-label">Talk to someone first</p>
        <div className="pv-people"><span>R<i>Riya</i></span><span>N<i>Neha</i></span><span className="n">1930</span></div>
        <div className="pv-saath-btn">Call Riya now</div>
      </div>
    </Phone>
  );
}

export function SaathHome() {
  return (
    <div className="pv-card pv-saath-card" style={{ width: 290 }}>
      <p className="pv-sub">Good evening</p>
      <p className="pv-h" style={{ marginBottom: 10 }}>Ramesh ji.</p>
      <p className="pv-sub">Money in my accounts</p>
      <p className="pv-big">₹14,34,210.00</p>
      <div className="pv-line"><span>Savings ··4471</span><b>₹1,84,210</b></div>
      <div className="pv-line"><span>Fixed deposits · 3</span><b>₹12,50,000</b></div>
      <div className="pv-needs"><b>Needs you</b><span>Life certificate · Due 30 Nov · 14 days left</span></div>
    </div>
  );
}

export function SaathCall() {
  return (
    <div className="pv-card" style={{ width: 260 }}>
      <div className="pv-row"><b>Good to call</b><span className="pv-dot" /></div>
      <div className="pv-tz"><span>10:00 am</span><span className="pv-sub">Toronto</span></div>
      <div className="pv-tz"><span>8:30 pm</span><span className="pv-sub">Lucknow</span></div>
      <p className="pv-sub">Papa asked: “Can you help with my life certificate on our call?”</p>
    </div>
  );
}

/* ── Khwaaish ────────────────────────────────────────── */
export function KhwaaishCompare() {
  return (
    <div className="pv-card pv-kh" style={{ width: 300 }}>
      <p className="pv-eyebrow">Compare prices</p>
      <p className="pv-sub">I checked 2 apps for this item</p>
      <div className="pv-kh-item"><span className="pv-pack" /><div><b>Maggi Instant Noodles</b><span className="pv-sub">4 × 70 g</span></div></div>
      <div className="pv-kh-cols">
        <div><span className="pv-sub">Zepto</span><b>₹28</b><span className="pv-sub">10 min</span></div>
        <div className="best"><span className="pv-badge">Best price</span><span className="pv-sub">Instamart</span><b>₹26</b><span className="pv-sub">15 min</span></div>
      </div>
      <p className="pv-fine">Instamart saves you ₹2 and arrives 5 minutes later.</p>
    </div>
  );
}

export function KhwaaishSplit() {
  return (
    <div className="pv-card pv-kh" style={{ width: 300 }}>
      <p className="pv-body" style={{ marginBottom: 10 }}>I split your cart across 2 apps. You save ₹27 versus ordering everything from one.</p>
      <div className="pv-line"><span><i className="z" />Zepto · 3 items · 11 min</span><b>₹344</b></div>
      <div className="pv-line"><span><i className="m" />Instamart · 2 items · 13 min</span><b>₹185</b></div>
      <div className="pv-line total"><span>Total from 2 apps · 5 items</span><b>₹529</b></div>
      <span className="pv-save">You save ₹27</span>
    </div>
  );
}

export function KhwaaishBrands() {
  const all = ["ACT II", "Popz", "4700 BC", "Other brand"];
  const [sel, setSel] = useState(["ACT II", "4700 BC"]);
  return (
    <div className="pv-card pv-kh" style={{ width: 280 }}>
      <p className="pv-sub">STEP 2 OF 2</p>
      <p className="pv-h">Which brands do you like?</p>
      <p className="pv-sub">Pick one or more. More brands means better prices.</p>
      <div className="pv-tags" style={{ marginTop: 12 }}>
        {all.map((b) => (
          <button key={b} className={sel.includes(b) ? "on" : ""}
            onClick={(e) => { e.stopPropagation(); setSel((s) => (s.includes(b) ? s.filter((x) => x !== b) : [...s, b])); }}>
            {b}
          </button>
        ))}
      </div>
      <p className="pv-fine">{sel.length} brand{sel.length === 1 ? "" : "s"} selected</p>
    </div>
  );
}

/* ── Lumen ───────────────────────────────────────────── */
export function LumenPanel() {
  return (
    <div className="pv-lumen">
      <div className="pv-lumen-panel">
        <p className="pv-sub">What you told us at reception</p>
        <p className="pv-h">This is you, Mr. Victor.</p>
        <div className="pv-lumen-stats">
          <div><b>6<small>/10</small></b><span>Pain today · Moderate</span></div>
          <div><b>4<small>mo</small></b><span>Since it began</span></div>
        </div>
        <div className="pv-tags dark"><span>Slowly worse</span><span>Worse on stairs</span></div>
      </div>
      <svg className="pv-body-svg" viewBox="0 0 80 200" aria-hidden>
        <g fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.5)" strokeWidth="1">
          <circle cx="40" cy="18" r="12" />
          <path d="M24 36 Q40 30 56 36 L60 96 L52 98 L50 60 L48 104 L52 190 L44 190 L40 120 L36 190 L28 190 L32 104 L30 60 L28 98 L20 96 Z" />
        </g>
        <circle className="pv-glow" cx="34.5" cy="148" r="5" />
      </svg>
    </div>
  );
}

export function LumenStep() {
  return (
    <div className="pv-lumen small">
      <div className="pv-lumen-panel">
        <p className="pv-sub">Step 02 · 2 of 5</p>
        <p className="pv-h">Your left knee</p>
        <p className="pv-sub">The orange glow marks the place you showed us. Next, we look inside it together.</p>
        <span className="pv-lumen-btn">Look inside</span>
      </div>
    </div>
  );
}


/* ── Cover map ───────────────────────────────────────── */
export function ProjectPreview({ slug }: { slug: string }) {
  switch (slug) {
    case "blu": return <div className="pv-stage blu"><BluCheckin /><div className="pv-float"><BluNoticed /></div></div>;
    case "saath": return <div className="pv-stage saath"><SaathScam /><div className="pv-float"><SaathCall /></div></div>;
    case "khwaaish": return <div className="pv-stage khwaaish"><KhwaaishCompare /></div>;
    case "lumen": return <div className="pv-stage lumen"><LumenPanel /></div>;
    default: return null;
  }
}
