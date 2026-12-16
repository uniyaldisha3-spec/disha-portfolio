"use client";
/* Lumen headset demo, laid out from the Figma headset screens (1240 × 698):
   HS 02 Your knee → HS 03 What's worn → HS 04 Your plan → HS 05 Quick check. */
import { useCallback, useState } from "react";
import { Mode, Stage, useAutoplay } from "./Engine";
import { asset } from "./asset";
import { LU_ICONS } from "./luIcons";

type Layer = "skin" | "muscles" | "bones";

function Ic({ n, s = 18 }: { n: keyof typeof LU_ICONS | "stairs"; s?: number }) {
  if (n === "stairs")
    return (
      <svg width={s} height={s} viewBox="0 0 21 21" fill="none" aria-hidden>
        <path d="M3 17h4v-4h4V9h4V5h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  const i = LU_ICONS[n];
  return <svg width={s} height={s} viewBox={`0 0 ${i.w} ${i.h}`} aria-hidden dangerouslySetInnerHTML={{ __html: i.svg }} />;
}

const STEPS = [
  { n: 2, label: "Your knee", caption: "This is your left knee — where you told us it hurts." },
  { n: 3, label: "What’s worn", caption: "The cushion here has worn thin, so bone presses on bone." },
  { n: 4, label: "Your plan", caption: "Exercise makes the thigh muscles strong, so the knee carries less weight." },
  { n: 5, label: "Quick check", caption: "Point to the part of the knee that has worn thin." },
];

function Pill({ dot, children, v, className = "", t }: { dot: string; children: React.ReactNode; v?: string; className?: string; t?: string }) {
  return (
    <span className={`lv-pill ${className}`} data-t={t}>
      <i style={{ background: dot }} />
      {children}
      {v && <b>{v}</b>}
    </span>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="lv-label"><i />{children}</p>;
}

function Actions({ cta, onNext, onBack }: { cta?: string; onNext: () => void; onBack: () => void }) {
  return (
    <div className="lv-actions">
      <button className="lv-back" onClick={onBack} aria-label="Back"><Ic n="left" /></button>
      {cta ? (
        <button className="lv-cta" data-t="cta" onClick={onNext}>
          {cta}
          <span><Ic n="right" s={17} /></span>
        </button>
      ) : (
        <button className="lv-sec" data-t="again" onClick={onNext}>Hear it again</button>
      )}
    </div>
  );
}

function Switcher({ layer, setLayer }: { layer: Layer; setLayer: (l: Layer) => void }) {
  const thumbs: Record<Layer, string> = { skin: "lu-skin", muscles: "lu-muscles", bones: "lu-bones" };
  return (
    <div className="lv-switch">
      {(["skin", "muscles", "bones"] as Layer[]).map((l) => (
        <button key={l} data-t={`l-${l}`} className={layer === l ? "on" : ""} onClick={() => setLayer(l)}>
          <span className="th"><img src={asset(`proto/${thumbs[l]}.webp`)} alt="" /></span>
          {l[0].toUpperCase() + l.slice(1)}
        </button>
      ))}
      <hr />
      <button className="view on">Front</button>
      <button className="view">Back</button>
    </div>
  );
}

export default function LumenProto({ mode }: { mode: Mode }) {
  const [i, setI] = useState(0);
  const [layer, setLayer] = useState<Layer>("skin");
  const [picked, setPicked] = useState(false);
  const s = STEPS[i];

  const go = useCallback((n: number) => {
    const k = (n + STEPS.length) % STEPS.length;
    setI(k);
    setPicked(false);
    setLayer(k === 2 ? "muscles" : "skin");
  }, []);
  const reset = useCallback(() => go(0), [go]);

  // the home card shows the whole screen when zoomed out, so its close-ups zoom in further
  const card = mode === "card";
  const Z = card ? 1.7 : 1.5;
  const demo = useAutoplay(() => [
    { wait: 1400 },
    card ? { zoom: 2.5, focus: "body", wait: 1300 } : { zoom: Z, focus: "win", wait: 1300 },
    { t: "l-bones", act: () => setLayer("bones"), wait: 1100 },
    { t: "l-muscles", act: () => setLayer("muscles"), wait: 900 },
    { t: "l-skin", act: () => setLayer("skin"), wait: 700 },
    ...(card ? [{ zoom: Z, focus: "win", wait: 500 }] : []),
    { t: "cta", act: () => go(1), wait: 1900 },
    { zoom: 1, wait: 1500 },
    { zoom: Z, focus: "win", t: "cta", act: () => go(2), wait: 2200 },
    { t: "cta", act: () => go(3), wait: 1300 },
    { t: "target", act: () => setPicked(true), wait: 2200 },
    { zoom: 1, wait: 1400 },
  ], reset, mode);

  const light = i === 0 || i === 2;
  const body = layer === "skin" ? "lu-skin" : layer === "muscles" ? "lu-muscles" : "lu-bones";

  return (
    <Stage mode={mode} demo={demo} kind="wide" size={[1240, 698]} contain>
      <div className={`lv${mode === "card" ? " plain" : ""}`}>
        <img className="lv-room" src={asset("proto/lu-room.webp")} alt="" />
        <div className="lv-shade" />

        {/* status bar */}
        <div className="lv-status lv-glass">
          <b className="lv-l">L.</b>
          <div className="lv-field">
            <span>{s.label}</span>
            <i>{[1, 2, 3, 4, 5].map((k) => <em key={k} className={k <= s.n ? "on" : ""} />)}</i>
            <small>{s.n} of 5</small>
          </div>
          <span className="lv-avatar sm">EM</span>
        </div>

        {/* support rail */}
        <div className="lv-rail">
          {(["pause", "cc", "type", "hand", "stop"] as const).map((n) => (
            <span key={n} className="lv-glass"><Ic n={n} /></span>
          ))}
        </div>

        {/* main window */}
        <div className="lv-win lv-glass" data-t="win">
          <div className="lv-content" key={i}>
            {i === 0 && (
              <>
                <h3 className="lv-h">This is you, Mr. Victor.</h3>
                <Label>What you told us at reception</Label>
                <div className="lv-facts">
                  <div><span className="tile"><small>/10</small>6</span><p>Pain today<small>Moderate</small></p></div>
                  <div><span className="tile"><small>mo</small>4</span><p>Since it began<small>Slowly worse</small></p></div>
                  <div><span className="tile blue"><Ic n="stairs" s={21} /></span><p>Worse on stairs<small>After walking</small></p></div>
                </div>
                <Label>Inside view · next</Label>
                <div className="lv-inside">
                  <div className="lv-knee-sm">
                    <img src={asset("proto/lu-knee.webp")} alt="" />
                    <Pill dot="#ff731a" className="worn">Worn area</Pill>
                  </div>
                  <div>
                    <b>See what’s inside</b>
                    <p>The orange glow marks the place you showed us. Next, we look inside it together.</p>
                  </div>
                </div>
                <Actions cta="Look inside" onNext={() => go(1)} onBack={() => go(i - 1)} />
              </>
            )}
            {i === 1 && (
              <>
                <h3 className="lv-h sm">Your knee’s cushion has worn thin.</h3>
                <Label>What is happening inside</Label>
                <div className="lv-facts">
                  <div><span className="tile"><Ic n="layers" /></span><p>Healthy cushion<small>Outer side</small></p></div>
                  <div><span className="tile blue"><Ic n="zap" /></span><p>Worn thin<small>Inner side</small></p></div>
                  <div><span className="tile"><Ic n="spark" /></span><p>Bone on bone<small>This is the pain</small></p></div>
                </div>
                <Label>Why it happens</Label>
                <div className="lv-why">
                  <b>Years of use slowly wear the cushion down.</b>
                  <p>It is one of the most common joint problems after 60 — and it can be helped.</p>
                </div>
                <Actions cta="What helps" onNext={() => go(2)} onBack={() => go(i - 1)} />
              </>
            )}
            {i === 2 && (
              <>
                <h3 className="lv-h sm">Daily exercises and one injection.</h3>
                <Label>From Dr. Morgan</Label>
                <div className="lv-plan">
                  <div><span className="tile blue"><Ic n="target" /></span><small>WHAT IT FIXES</small><p>Strong thigh muscles take weight off the worn cushion.</p></div>
                  <div><span className="tile"><Ic n="syringe" /></span><small>HOW IT’S DONE</small><p>One injection today. Exercises at home, 15 min a day.</p></div>
                </div>
                <Label>The road back</Label>
                <div className="lv-road">
                  {[["Week 1", "Swelling settles"], ["Week 6", "Walking feels easier"], ["Month 3", "Calmer, for a while"]].map(([a, b], k) => (
                    <div key={a} className={k === 0 ? "now" : ""}><span className="bar"><i /></span><b>{a}</b><small>{b}</small></div>
                  ))}
                </div>
                <Actions cta="Quick check" onNext={() => go(3)} onBack={() => go(i - 1)} />
              </>
            )}
            {i === 3 && (
              <>
                <h3 className="lv-h sm">Point to the part that has worn thin.</h3>
                <p className="lv-lead">Take your time. There is no score — if you’re not sure, we’ll simply show it again.</p>
                <Label>How to choose</Label>
                <div className="lv-how">
                  {["Look at a part", "Pinch your fingers", "Or say “this one”"].map((t, k) => (
                    <div key={t}><span className={`tile${k === 1 ? " blue" : ""}`}>{k + 1}</span><p>{t}</p></div>
                  ))}
                </div>
                <div className="lv-help"><span className="tile"><Ic n="repeat" s={16} /></span>Not sure? Say “show me again” — the step replays.</div>
                <Actions onNext={() => setPicked(false)} onBack={() => go(i - 1)} />
              </>
            )}
          </div>

          {/* body card */}
          <div className={`lv-body ${light ? "light" : "glass"}`} data-t="body" key={`b${i}`}>
            <div className="lv-bhead">
              <span className="lv-step"><small>Step</small>0{s.n}</span>
              <p>
                <b>{["Your left knee", "Inside your left knee", "What gets stronger", "Quick check"][i]}</b>
                <small>{["Pain marked at reception", "Front view", "Thigh muscles support the knee", "Point, then pinch"][i]}</small>
              </p>
            </div>
            {light ? (
              <>
                <div className="lv-figure">
                  <img key={body} src={asset(`proto/${body}.webp`)} alt="" className="lv-anat" />
                  {i === 2 && <span className="lv-glow blue" style={{ left: 83, top: 152 }} />}
                  <span className="lv-glow" style={i === 2 ? { left: 88, top: 207, width: 62, height: 62 } : { left: 82, top: 208 }} />
                  {i === 2 && <Pill dot="#4d80ff" className="abs" t="strong">Stronger here</Pill>}
                  <Pill dot="#ff731a" v="6/10" className={`abs knee${i === 2 ? " k2" : ""}`}>Left knee</Pill>
                </div>
                <Switcher layer={layer} setLayer={setLayer} />
              </>
            ) : (
              <div className="lv-kneebig">
                <img src={asset("proto/lu-knee.webp")} alt="" />
                {i === 1 ? (
                  <>
                    <Pill dot="#33a699" className="abs hc">Healthy cushion</Pill>
                    <Pill dot="#ff731a" v="6/10" className="abs wt">Worn thin here</Pill>
                  </>
                ) : (
                  <>
                    <span className="lv-target t1" />
                    <span className="lv-target t2" />
                    <button className={`lv-target t3 hot${picked ? " picked" : ""}`} data-t="target" onClick={() => setPicked(true)} aria-label="The worn cushion" />
                    <Pill dot="#2f5fe8" className="abs pinch">Pinch to choose</Pill>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* joining remotely */}
        <div className="lv-side lv-glass">
          <p className="lv-eye"><i />JOINING REMOTELY</p>
          <span className="lv-avatar">EV<em><i /><i /><i /><i /><i /></em></span>
          <b>Emma</b>
          <p className="a">Your daughter is joining from home with your permission.</p>
          <hr />
          <p className="b">She sees the same steps and can pause or replay for herself — it won’t stop you.</p>
          <div className="lv-sideact"><span><Ic n="mic" s={13} />Talk</span><span className="hide">Hide</span></div>
        </div>

        {/* captions */}
        <div className="lv-cap lv-glass" key={`c${i}`}>
          <span><Ic n="vol" s={16} /></span>
          {s.caption}
        </div>
      </div>
    </Stage>
  );
}
