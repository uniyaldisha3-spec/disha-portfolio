"use client";
import { useCallback, useState } from "react";
import { Mode, Phone, Stage, useAutoplay } from "./Engine";
import { asset } from "./asset";
import { Icon } from "./Icon";

const BRANDS = ["ACT II", "Popz", "4700 BC", "Other brand"];
const ZEPTO = [
  { n: "Dairy Milk Silk Fruit & Nut", tag: "₹12 cheaper here", p: 160, img: "silk" },
  { n: "Maggi Noodles, 4 × 70 g", tag: "Cheapest", p: 56, img: "maggi", t: "maggi" },
  { n: "ACT II Popcorn, party pack", tag: "Offer applied", p: 128, img: "act2" },
];
const INSTA = [
  { n: "Diet Coke Can × 2", tag: "Cheapest", p: 80, img: "coke" },
  { n: "Shimla Apples, 4 pcs", tag: "Only in stock here", p: 105, img: "apples" },
];

export default function KhwaaishProto({ mode }: { mode: Mode }) {
  const [screen, setScreen] = useState<"brands" | "thinking" | "cart">("brands");
  const [sel, setSel] = useState<string[]>([]);
  const [sheet, setSheet] = useState(false);
  const [added, setAdded] = useState(false);
  const [tab, setTab] = useState(0);

  const reset = useCallback(() => { setScreen("brands"); setSel([]); setSheet(false); setAdded(false); setTab(0); }, []);
  const toggle = (b: string) => setSel((s) => (s.includes(b) ? s.filter((x) => x !== b) : [...s, b]));
  const go = () => { setScreen("thinking"); setTimeout(() => setScreen("cart"), 1300); };
  const add = () => { setSheet(false); setAdded(true); };

  const demo = useAutoplay(() => [
    { zoom: 1.8, focus: "brandq", t: "b-ACT II", act: () => toggle("ACT II"), wait: 350 },
    { t: "b-Popz", act: () => toggle("Popz"), wait: 450 },
    { t: "continue", act: go, wait: 1700 },
    { zoom: 1, wait: 300 },
    { zoom: 1.9, focus: "zgroup", wait: 1500 },
    { zoom: 1.9, focus: "foot", wait: 1300 },
    { zoom: 1, t: "maggi", act: () => setSheet(true), wait: 500 },
    { zoom: 1.7, focus: "cmp", wait: 1800 },
    { zoom: 1, t: "add", act: add, wait: 2000 },
  ], reset, mode);

  return (
    <Stage mode={mode} demo={demo}>
      <div className="pt-bg kh" />
      <Phone className="kh">
        <div className="kh-bar">
          <span className="kh-rnd"><Icon name="menu" size={13} /></span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="kh-logo" src={asset("proto/khwaaish-logo.svg")} alt="Khwaaish" />
          <span className="kh-rnd"><Icon name="user" size={13} /></span>
        </div>

        <div className={`pt-view top ${screen === "brands" ? "in" : "out-left"}`}>
          <span className="kh-chip">Deliver to Home, Kothrud</span>
          <p className="kh-ai"><i><Icon name="agent" size={13} /></i>Address confirmed. Which popcorn brands do you like? I’ll compare them on Zepto and Instamart.</p>
          <div className="kh-q" data-t="brandq">
            <div className="kh-steps"><span>STEP 2 OF 2</span><i /><i /></div>
            <p className="kh-h">Which brands do you like?</p>
            <p className="kh-sub">Pick one or more. More brands means better prices.</p>
            <div className="kh-grid">
              {BRANDS.map((b) => (
                <button key={b} data-t={`b-${b}`} className={sel.includes(b) ? "on" : ""} onClick={() => toggle(b)}>
                  {b}<span>{sel.includes(b) && <Icon name="check" size={9} w={3} />}</span>
                </button>
              ))}
            </div>
            <div className="kh-row">
              <span className="kh-sel">{sel.length} brand{sel.length === 1 ? "" : "s"} selected</span>
              <button data-t="continue" className="kh-go" disabled={!sel.length} onClick={go}>Continue <Icon name="arrow" size={12} /></button>
            </div>
          </div>
          <div className="kh-ask"><Icon name="plus" size={13} /><span>Ask me anything…</span><Icon name="mic" size={13} /></div>
        </div>

        <div className={`pt-view top ${screen === "thinking" ? "in" : screen === "brands" ? "out-right" : "out-left"}`}>
          <p className="kh-ai"><i><Icon name="agent" size={13} /></i>Checking Zepto and Instamart for your 5 items…</p>
          <div className="kh-dots"><i /><i /><i /></div>
          <div className="kh-skel"><i /><i /><i /></div>
        </div>

        <div className={`pt-view top kh-cart ${screen === "cart" ? "in" : "out-right"}`}>
          <p className="kh-ai"><i><Icon name="agent" size={13} /></i>I split your cart across 2 apps. You save ₹27 versus ordering everything from one.</p>
          <div className="kh-tabs">{["Best value", "Zepto only", "Instamart only"].map((t, i) => (
            <button key={t} className={tab === i ? "on" : ""} onClick={() => setTab(i)}>{t}</button>))}</div>
          {[{ app: "Zepto", cls: "z", items: ZEPTO, time: "11 min", sub: 344, mrp: 406 }, { app: "Instamart", cls: "m", items: INSTA, time: "13 min", sub: 185, mrp: 196 }].map((g) => (
            <div key={g.app} className="kh-group" data-t={g.cls === "z" ? "zgroup" : undefined}>
              <div className="kh-ghead"><span className={`kh-app ${g.cls}`}>{g.app}</span><small>{g.items.length} items</small><small className="r"><Icon name="clock" size={9} />{g.time}</small></div>
              {g.items.map((it) => (
                <button key={it.n} className="kh-item" data-t={"t" in it ? it.t : undefined} onClick={() => setSheet(true)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(`proto/${it.img}.webp`)} alt="" />
                  <span><b>{it.n}</b><em>{it.tag}</em></span>
                  <strong>₹{it.p}</strong>
                </button>
              ))}
              <div className="kh-subtotal"><span>Subtotal</span><span><s>₹{g.mrp}</s> <b>₹{g.sub}</b></span></div>
            </div>
          ))}
          <div className="kh-foot" data-t="foot">
            <span><small>Total from 2 apps · 5 items</small><b>₹529</b><em>You save ₹27</em></span>
            <button className="kh-add">{added ? <>Added <Icon name="check" size={12} /></> : <>Add both <Icon name="arrow" size={12} /></>}</button>
          </div>
        </div>

        <div className={`kh-scrim${sheet ? " show" : ""}`} onClick={() => setSheet(false)} />
        <div className={`kh-sheet${sheet ? " show" : ""}`}>
          <div className="kh-grab" />
          <div className="kh-row"><span><b>Compare prices</b><small>I checked 2 apps for this item</small></span><button onClick={() => setSheet(false)} aria-label="Close"><Icon name="close" size={11} /></button></div>
          <div className="kh-prod">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("proto/maggi.webp")} alt="" /><span><b>Maggi Instant Noodles</b><small>4 × 70 g</small></span>
          </div>
          <div className="kh-cmp" data-t="cmp">
            <div className="best"><span className="kh-app z">Zepto</span><b>₹56 <em>Best price</em></b><small>11 min delivery</small><i><Icon name="check" size={9} w={3} /></i></div>
            <div><span className="kh-app m">Instamart</span><b>₹60</b><small>13 min delivery</small></div>
          </div>
          <div className="kh-table">
            <span>Delivery fee</span><b className="g">FREE</b><b>FREE</b>
            <span>Arrives in</span><b className="g">11 min</b><b>13 min</b>
            <span>Stock</span><b className="g">In stock</b><b>In stock</b>
          </div>
          <p className="kh-verdict"><Icon name="agent" size={12} />Zepto is ₹4 cheaper and 2 minutes faster.</p>
          <button data-t="add" className="kh-add wide" onClick={add}>Keep from Zepto · ₹56</button>
        </div>
        <div className={`pt-toast${added ? " show" : ""}`}>Maggi stays with Zepto</div>
      </Phone>
    </Stage>
  );
}
