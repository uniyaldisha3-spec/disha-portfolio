"use client";
/*
  Blu — hero journey rebuilt from the Blu Figma file (393 × 852 frames, DM Sans).
  Home → Mood check-in → Check-in saved → Breathe with me → Home → Blu chat → Arjun's partner app.
  Screens are laid out in Figma pixels and scaled into the phone.
*/
import { useCallback, useEffect, useRef, useState } from "react";
import { Mode, Phone, Stage, useAutoplay, StatusIcons } from "./Engine";
import { BL_ICONS } from "./blIcons";

/* ── Tokens (sampled from the Figma screens) ── */
// green #bff2a2 · pink #f0c8e2 · sky #b5d8f7 · ink #161616 · card #f1f1ef · bg #fcfcfa

/* ── Dot-matrix faces (9 × 9), read from the Figma check-in ── */
const OUTLINE: [number, number][] = [
  ...[2, 3, 4, 5, 6].map((c) => [0, c] as [number, number]), [1, 1], [1, 7],
  ...[2, 3, 4, 5, 6].flatMap((r) => [[r, 0], [r, 8]] as [number, number][]),
  [7, 1], [7, 7], ...[2, 3, 4, 5, 6].map((c) => [8, c] as [number, number]),
];
const EYES: [number, number][] = [[2, 2], [2, 6]];
const MOODS: { k: string; c: string; dots: [number, number][] }[] = [
  { k: "Great", c: "#bff2a2", dots: [...EYES, [5, 2], [5, 3], [5, 4], [5, 5], [5, 6], [6, 3], [6, 4], [6, 5]] },
  { k: "Good", c: "#bff2a2", dots: [...EYES, [5, 2], [5, 6], [6, 3], [6, 4], [6, 5]] },
  { k: "Okay", c: "#b5d8f7", dots: [...EYES, [6, 2], [6, 3], [6, 4], [6, 5], [6, 6]] },
  { k: "Low", c: "#f0c8e2", dots: [...EYES, [5, 3], [5, 4], [5, 5], [6, 2], [6, 6]] },
  { k: "Awful", c: "#f0c8e2", dots: [[2, 3], [2, 5], [3, 2], [3, 6], [5, 3], [5, 4], [5, 5], [6, 2], [6, 6]] },
];
function DotFace({ i, size, r = 0.36, color = "#161616" }: { i: number; size: number; r?: number; color?: string }) {
  return (
    <svg viewBox="-0.6 -0.6 9.2 9.2" width={size} height={size} aria-hidden>
      {[...OUTLINE, ...MOODS[i].dots].map(([row, col], n) => <circle key={n} cx={col} cy={row} r={r} fill={color} />)}
    </svg>
  );
}

/* ── Scalloped "flower" shapes used across Blu ── */
const flower = (lobes: number, amp: number, R = 40) => {
  const pts: string[] = [];
  for (let k = 0; k <= 200; k++) {
    const t = (k / 200) * Math.PI * 2;
    const rr = R * (1 + amp * Math.cos(lobes * t));
    pts.push(`${(rr * Math.cos(t)).toFixed(2)},${(rr * Math.sin(t)).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
};
const F8 = flower(8, 0.11), F10 = flower(10, 0.075), F12 = flower(12, 0.06);
function Flower({ d, fill, size, children, className = "" }: { d: string; fill: string; size: number; children?: React.ReactNode; className?: string }) {
  return (
    <div className={`bl-flower ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="-46 -46 92 92"><path d={d} fill={fill} style={{ transition: "fill .5s" }} /></svg>
      <div className="bl-flower-in">{children}</div>
    </div>
  );
}

/* ── Small icons ── */
const I = {
  x: <svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>,
  back: <svg viewBox="0 0 24 24" width="22" height="22"><path d="M19 12H5m6-6-6 6 6 6" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  bell: <svg viewBox="0 0 24 24" width="18" height="18"><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16Zm4 4h4" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinejoin="round" /></svg>,
  mic: <svg viewBox="0 0 24 24" width="18" height="18"><rect x="9" y="4" width="6" height="11" rx="3" stroke="currentColor" strokeWidth="1.3" fill="none" /><path d="M6 11a6 6 0 0 0 12 0M12 17v3" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" /></svg>,
  eye: <svg viewBox="0 0 24 24" width="16" height="16"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" stroke="currentColor" strokeWidth="1.3" fill="none" /><circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.3" fill="none" /></svg>,
  info: <svg viewBox="0 0 24 24" width="13" height="13"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" fill="none" /><path d="M12 11v6M12 7.5v.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>,
  lock: <svg viewBox="0 0 24 24" width="12" height="12"><rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" /><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.5" fill="none" /></svg>,
  arrow: <svg viewBox="0 0 24 24" width="16" height="16"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  chev: <svg viewBox="0 0 24 24" width="16" height="16"><path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>,
};
function Cloud({ w = 92, color = "#b5d8f7", sparkle = true }: { w?: number; color?: string; sparkle?: boolean }) {
  return (
    <svg viewBox="0 0 100 64" width={w} height={(w * 64) / 100} aria-hidden>
      <path d="M22 62C10 62 2 54 2 44c0-9 6-16 15-18C19 12 30 2 45 2c12 0 22 7 26 17 2-1 5-1 7-1 11 0 20 9 20 21 0 13-9 23-22 23H22Z" fill={color} />
      {sparkle && [[50, 18], [50, 24], [50, 30], [50, 36], [50, 42], [44, 30], [38, 30], [56, 30], [62, 30], [45, 25], [55, 25], [45, 35], [55, 35]].map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r="1.6" fill="#161616" />
      ))}
    </svg>
  );
}
function StatusBar({ dark }: { dark?: boolean }) {
  return (
    <div className={`bl-status${dark ? " dark" : ""}`}>
      <span>9:41</span>
      <StatusIcons />
    </div>
  );
}
function TopBar({ left, title, dark }: { left?: React.ReactNode; title?: string; dark?: boolean }) {
  return (
    <div className={`bl-top${dark ? " dark" : ""}`}>
      <span className="bl-top-l">{left}</span>
      {title && <span className="bl-top-t">{title}</span>}
      <span className="bl-help">Get help</span>
    </div>
  );
}
function TabBar({ items, active = 0 }: { items: string[]; active?: number }) {
  return (
    <div className="bl-tabs">
      {items.map((t, k) => (
        <span key={t} className={k === active ? "on" : ""}>
          <i dangerouslySetInnerHTML={{ __html: BL_ICONS[t.toLowerCase()] ?? "" }} />
          {t}
        </span>
      ))}
    </div>
  );
}

const CHIPS = ["Broken sleep", "Baby unsettled", "Arjun helped", "Got outside", "Body aches", "Worried"];
// Seven days ending today (Thursday): Friday and Saturday good, the rest low.
const WEEK = ["F", "S", "S", "M", "T", "W", "T"].map((d, k) => ({ d, c: k < 2 ? "#fff" : "#f0c8e2" }));
type Screen = "home" | "check" | "saved" | "breathe" | "chat" | "partner";
const ORDER: Screen[] = ["home", "check", "saved", "breathe", "chat", "partner"];

export default function BluProto({ mode }: { mode: Mode }) {
  const [screen, setScreen] = useState<Screen>("home");
  const [mood, setMood] = useState(2);
  const [chips, setChips] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [scrollCheck, setScrollCheck] = useState(false);
  const [scrollSaved, setScrollSaved] = useState(false);
  const [chat, setChat] = useState(0);
  const [banner, setBanner] = useState(false);
  const [gotIt, setGotIt] = useState(false);
  const [breath, setBreath] = useState({ phase: "Breathe in", n: 4, big: false, step: 0 });
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = (ms: number, f: () => void) => timers.current.push(setTimeout(f, ms));
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  const go = (s: Screen) => setScreen(s);

  const reset = useCallback(() => {
    clear();
    setScreen("home"); setMood(2); setChips([]); setChecked(false);
    setScrollCheck(false); setScrollSaved(false); setChat(0); setBanner(false); setGotIt(false);
    setBreath({ phase: "Breathe in", n: 4, big: false, step: 0 });
  }, []);
  useEffect(() => () => clear(), []);

  const toggle = (c: string) => setChips((x) => (x.includes(c) ? x.filter((y) => y !== c) : [...x, c]));
  const save = () => { setChecked(true); go("saved"); };
  const startBreathe = () => {
    go("breathe");
    const seq: [string, number, boolean][] = [["Breathe in", 4, true], ["Hold", 4, true], ["Breathe out", 6, false]];
    let t = 300, step = 0;
    for (let round = 0; round < 2; round++) {
      for (const [phase, secs, big] of seq) {
        const st = ++step;
        for (let k = secs; k >= 1; k--) {
          const at = t + (secs - k) * 1000;
          later(at, () => setBreath({ phase, n: k, big, step: st }));
        }
        t += secs * 1000;
      }
    }
  };
  const openChat = () => {
    go("chat"); setChat(1);
    [[900, 2], [1900, 3], [3000, 4], [4000, 5], [5000, 6]].forEach(([ms, n]) => later(ms, () => setChat(n)));
  };
  const toPartner = () => { setBanner(true); later(1300, () => { go("partner"); later(900, () => setBanner(false)); }); };

  const demo = useAutoplay(() => [
    { wait: 700 },
    { zoom: 1.6, focus: "ring", wait: 1500 },
    { zoom: 1, t: "checkin", act: () => go("check"), wait: 800 },
    { zoom: 1.9, focus: "blob", t: "mood-3", act: () => setMood(3), wait: 900 },
    { zoom: 1.8, focus: "chips", t: "chip-Broken sleep", act: () => toggle("Broken sleep"), wait: 350 },
    { t: "chip-Baby unsettled", act: () => toggle("Baby unsettled"), wait: 500 },
    { zoom: 1, act: () => setScrollCheck(true), wait: 800 },
    { t: "save", act: save, wait: 900 },
    { zoom: 1.6, focus: "saved-flower", wait: 1300 },
    { zoom: 1.6, focus: "noticed2", wait: 1700 },
    { zoom: 1, act: () => setScrollSaved(true), wait: 800 },
    { t: "breathe-row", act: startBreathe, wait: 600 },
    { zoom: 1.5, focus: "breath-flower", wait: 5200 },
    { zoom: 1, t: "breathe-x", act: () => { clear(); go("home"); }, wait: 800 },
    { t: "talk", act: openChat, wait: 1400 },
    { zoom: 1.6, focus: "chat-tiles", wait: 2600 },
    { zoom: 1.6, focus: "chat-cta", wait: 2600 },
    { zoom: 1, act: toPartner, wait: 2400 },
    { zoom: 1.7, focus: "ask", t: "gotit", act: () => setGotIt(true), wait: 1800 },
    { zoom: 1, wait: 900 },
  ], reset, mode);

  const pos = (s: Screen) => (s === screen ? "in" : ORDER.indexOf(s) < ORDER.indexOf(screen) ? "left" : "right");
  const m = MOODS[mood];

  return (
    <Stage mode={mode} demo={demo}>
      <Phone bare className="blu2">
        <div className="bs">
          {/* ── Home ── */}
          <div className={`bs-v ${pos("home")}`}>
            <StatusBar />
            <div className="bl-top">
              <Flower d={F8} fill="#f0c8e2" size={44}><b>D</b></Flower>
              <span className="bl-top-r"><span className="bl-ico">{I.bell}</span><span className="bl-help">Get help</span></span>
            </div>
            <h3 className="bl-h1">Morning, Dee.</h3>
            <p className="bl-sub">Thu 19 Nov · Week 6 postpartum</p>
            <div className="bl-week">
              <div className="bl-row"><b>Your week</b><span>Mood</span></div>
              <div className="bl-ring" data-t="ring">
                <svg viewBox="0 0 200 200">
                  {WEEK.map((d, k) => [(k * 360) / 7 + 2, ((k + 1) * 360) / 7 - 2, d.c]).map(([a, b, c], k) => {
                    const r = 84, A = ((Number(a) - 90) * Math.PI) / 180, B = ((Number(b) - 90) * Math.PI) / 180;
                    const large = Number(b) - Number(a) > 180 ? 1 : 0;
                    const f = (v: number) => v.toFixed(2);
                    return <path key={k} d={`M${f(100 + r * Math.cos(A))} ${f(100 + r * Math.sin(A))} A${r} ${r} 0 ${large} 1 ${f(100 + r * Math.cos(B))} ${f(100 + r * Math.sin(B))}`} stroke={String(c)} strokeWidth="18" fill="none" />;
                  })}
                </svg>
                <span><b>2</b><small>of 7 good days</small></span>
              </div>
              <div className="bl-days">
                {WEEK.map((d, k) => (
                  <span key={k}><i style={{ background: d.c, opacity: k === 6 && !checked ? 0.6 : 1 }} />{d.d}</span>
                ))}
              </div>
              <div className="bl-row bottom">
                <button data-t="checkin" className="bl-btn" onClick={() => go("check")}>{checked ? "Checked in ✓" : "Check in · 10 sec"}</button>
                <span className="bl-legend"><i style={{ background: "#fff" }} />Good<i style={{ background: "#b5d8f7" }} />Okay<i style={{ background: "#f0c8e2" }} />Low</span>
              </div>
            </div>
            <div className="bl-noticed">
              <p className="bl-eyebrow">Blu noticed</p>
              <p className="bl-noticed-t">Your mood dips after nights under 4 hours. Arjun has the 2 AM feed tonight.</p>
              <button data-t="talk" className="bl-btn sm" onClick={openChat}>Talk it through</button>
              <span className="bl-noticed-cloud"><Cloud w={110} color="#fff" sparkle={false} /></span>
            </div>
            <TabBar items={["Today", "Habits", "Care", "You"]} />
          </div>

          {/* ── Mood check-in ── */}
          <div className={`bs-v ${pos("check")}`}>
            <StatusBar />
            <TopBar left={<span onClick={() => go("home")}>{I.x}</span>} />
            <div className="bs-scroll" style={{ transform: scrollCheck ? "translateY(-190px)" : "none" }}>
              <h3 className="bl-h2">How are you, really?</h3>
              <p className="bl-sub">Ten seconds. Only you see it unless you share.</p>
              <div className="bl-blob" data-t="blob">
                <Flower d={F10} fill={m.c} size={150} className="breathe-slow"><DotFace i={mood} size={44} r={0.38} /></Flower>
                <p>{m.k}</p>
              </div>
              <div className="bl-moods">
                {MOODS.map((mm, k) => (
                  <button key={mm.k} data-t={`mood-${k}`} className={k === mood ? "on" : ""} onClick={() => setMood(k)}>
                    <DotFace i={k} size={22} r={0.4} color={k === mood ? "#161616" : "#555"} /><span>{mm.k}</span>
                  </button>
                ))}
              </div>
              <h4 className="bl-h4">What’s behind it?</h4>
              <div className="bl-chips" data-t="chips">
                {CHIPS.map((c) => <button key={c} data-t={`chip-${c}`} className={chips.includes(c) ? "on" : ""} style={chips.includes(c) ? { background: m.c, borderColor: m.c } : undefined} onClick={() => toggle(c)}>{c}</button>)}
              </div>
              <div className="bl-voice"><span className="bl-ico">{I.mic}</span><span><b>Add a voice note</b><small>Hold to talk · optional</small></span></div>
              <p className="bl-share"><span className="bl-ico">{I.eye}</span>Dr. Rao sees this · Arjun sees “{m.k}”</p>
              <button data-t="save" className="bl-btn wide" onClick={save}>Save check-in</button>
            </div>
          </div>

          {/* ── Check-in saved ── */}
          <div className={`bs-v ${pos("saved")}`}>
            <StatusBar />
            <TopBar left={<span onClick={() => go("home")}>{I.x}</span>} />
            <div className="bs-scroll" style={{ transform: scrollSaved ? "translateY(-250px)" : "none" }}>
              <div className="bl-saved-head">
                <span data-t="saved-flower"><Flower d={F12} fill="#bff2a2" size={128} className="pop"><b>Saved</b></Flower></span>
                <h3 className="bl-h2 c">Check-in saved</h3>
                <p className="bl-sub c">Thank you for taking a moment for yourself.</p>
              </div>
              <div className="bl-card">
                <div className="bl-row"><span>Today, 8:00 AM</span><b>Edit</b></div>
                <div className="bl-chips white">
                  <span className="on-mood" style={{ background: m.c, borderColor: m.c }}>{m.k}</span>
                  {(chips.length ? chips : ["Broken sleep"]).map((c) => <span key={c}>{c}</span>)}
                </div>
                <p className="bl-small">Mood · shared with Dr. Rao, Arjun sees “{m.k}”</p>
              </div>
              <div className="bl-noticed tall" data-t="noticed2">
                <p className="bl-eyebrow">Blu noticed</p>
                <p className="bl-noticed-t lg">You’ve logged sleep trouble on 9 of the last 14 days.</p>
                <p className="bl-small dark">When symptoms last more than two weeks, a short wellbeing check helps you and Dr. Rao see the full picture.</p>
                <span className="bl-btn sm">Take the 3-min check</span>
              </div>
              <h4 className="bl-h4">Right now, this might help</h4>
              <button className="bl-list" data-t="breathe-row" onClick={startBreathe}>
                <Flower d={F10} fill="#b5d8f7" size={40} /><span><b>Breathe with me</b><small>1 min</small></span>{I.chev}
              </button>
              <div className="bl-list">
                <Flower d={F8} fill="#f0c8e2" size={40}><b>A</b></Flower><span><b>Tell Arjun</b><small>Sends a gentle ask</small></span>{I.chev}
              </div>
              <button className="bl-btn wide" onClick={() => go("home")}>Done</button>
            </div>
          </div>

          {/* ── Breathe ── */}
          <div className={`bs-v sky ${pos("breathe")}`}>
            <StatusBar />
            <TopBar left={<span data-t="breathe-x" onClick={() => { clear(); go("home"); }}>{I.x}</span>} />
            <h3 className="bl-h2">Breathe with me</h3>
            <p className="bl-sub">1 min · follow the shape</p>
            <div className="bl-breath" data-t="breath-flower">
              <div className={`bl-breath-f${breath.big ? " big" : ""}`}>
                <Flower d={F10} fill="#cfe5fa" size={250} />
                <Flower d={F10} fill="#e3f0fc" size={200} className="mid" />
                <Flower d={F10} fill="#ffffff" size={150} className="core" />
              </div>
              <div className="bl-breath-t"><span>{breath.phase}</span><b>{breath.n}</b></div>
            </div>
            <p className="bl-rhythm">In for 4 · hold for 4 · out for 6</p>
            <div className="bl-pdots">{[0, 1, 2, 3, 4, 5].map((k) => <i key={k} className={k < breath.step ? "on" : ""} />)}</div>
            <div className="bl-ctrls"><span className="bl-btn sm">Pause</span><span className="bl-btn sm ghost">Sound: rain</span></div>
            <p className="bl-fine">If you feel dizzy, breathe normally and stop.</p>
          </div>

          {/* ── Blu chat ── */}
          <div className={`bs-v dark ${pos("chat")}`}>
            <StatusBar dark />
            <TopBar dark left={<span onClick={() => go("home")}>{I.back}</span>} title="Blu" />
            <div className="bl-chatscroll" style={{ transform: `translateY(${chat >= 6 ? -330 : chat >= 5 ? -230 : chat >= 4 ? -140 : 0}px)` }}>
            <div className="bl-chat-head">
              <Cloud w={92} />
              <h3 className="bl-h2 c light">Your last 14 days.</h3>
              <span className="bl-pillinfo">{I.info} Uses your logs · can’t diagnose</span>
            </div>
            <div className="bl-chat">
              <p className={`bl-me${chat >= 1 ? " show" : ""}`}>Why do I feel so tired even when the baby sleeps?</p>
              {chat === 2 && <div className="bl-typing"><Cloud w={22} sparkle={false} /><i /><i /><i /></div>}
              <div className={`bl-bot${chat >= 3 ? " show" : ""}`}>
                <span className="bl-bot-ico"><Cloud w={22} sparkle={false} /></span>
                <div>
                  <p>That’s common at week 6. Two things stand out in your logs:</p>
                  <div className="bl-tiles" data-t="chat-tiles">
                    <div className="sky"><b>4h 50m</b><small>avg sleep, broken</small></div>
                    <div className="pink"><b>10.2</b><small>Hb · slightly low</small></div>
                  </div>
                  <p>Keep taking iron with vitamin C, and ask Dr. Rao on Saturday about a recheck.</p>
                  <p className="bl-fb"><span>Helpful</span><span>Not helpful</span><u>Add to visit notes</u></p>
                </div>
              </div>
              <p className={`bl-me${chat >= 4 ? " show" : ""}`}>Honestly, I feel like I’m failing as a mum.</p>
              <div className={`bl-bot${chat >= 5 ? " show" : ""}`}>
                <span className="bl-bot-ico"><Cloud w={22} sparkle={false} /></span>
                <p>I’m really glad you told me. Many mums feel this way. It can be a sign of postpartum depression, which is common and treatable.</p>
              </div>
              <div className={`bl-cta${chat >= 6 ? " show" : ""}`} data-t="chat-cta">
                <p>Would you like to talk to someone now?</p>
                <span className="bl-btn wide">Message Dr. Rao</span>
                <span className="bl-btn wide ghost">Call Tele MANAS · 14416</span>
              </div>
            </div>
            </div>
            <div className="bl-input"><span>Type, or hold to talk</span><b>Send</b></div>
          </div>

          {/* ── Partner app ── */}
          <div className={`bs-v ${pos("partner")}`}>
            <StatusBar />
            <div className="bl-top">
              <Flower d={F8} fill="#b5d8f7" size={44}><b>A</b></Flower>
              <span className="bl-help">Get help</span>
            </div>
            <h3 className="bl-h1">Hi Arjun.</h3>
            <p className="bl-sub">Thu 19 Nov · Here’s how Dee is doing today.</p>
            <div className="bl-card dee">
              <div className="bl-dee"><Flower d={F8} fill="#f0c8e2" size={40}><b>D</b></Flower><span><b>Dee</b><small>Shared 2h ago</small></span>{I.arrow}</div>
              <div className="bl-3">
                <div className="pink"><small>Mood</small><b>{m.k}</b></div>
                <div className="sky"><small>Sleep</small><b>4h 10m</b></div>
                <div className="green"><small>Check-in</small><b>Done</b></div>
              </div>
              <p className="bl-logged">Logged: {(chips.length ? chips : ["Anxiety", "Fatigue"]).slice(0, 2).map((c) => <span key={c}>{c}</span>)}</p>
              <p className="bl-small">{I.lock} Dee chooses what you see: mood, sleep, symptoms.</p>
            </div>
            <div className="bl-ask" data-t="ask">
              <div className="bl-ask-h"><Flower d={F8} fill="#fff" size={22}><b>D</b></Flower>Dee asked you · 10 min ago</div>
              <p className="bl-ask-q">“Can you handle bedtime tonight? I need an early night.”</p>
              <div className="bl-ctrls left">
                <button data-t="gotit" className={`bl-btn sm${gotIt ? " done" : ""}`} onClick={() => setGotIt(true)}>{gotIt ? "✓ Got it" : "I’ve got it"}</button>
                <span className="bl-btn sm ghost">Reply</span>
              </div>
            </div>
            <div className="bl-row ways"><b>Ways to help today</b><span>All tips</span></div>
            <TabBar items={["Today", "Log", "Tips", "You"]} />
            <div className={`pt-toast${gotIt ? " show" : ""}`}>Dee will see you’ve got bedtime</div>
          </div>

          <div className={`bl-banner${banner ? " show" : ""}`}>Meanwhile, on Arjun’s phone…</div>
        </div>
      </Phone>
    </Stage>
  );
}
