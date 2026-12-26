"use client";
/* Kiyo page: pick a flavour and the tin, its seal colour and the tasting notes change.
   Cycles on its own until someone picks one; stays still for reduced-motion users. */
import { useEffect, useRef, useState } from "react";

const F = [
  { k: "lily", n: "Lily", cn: "百合烏龍", no: "01", r: "Light roast", notes: "Silky · floral · high-mountain leaf", c: "#24aa5c" },
  { k: "jas", n: "Jasmine", cn: "茉莉烏龍", no: "02", r: "Light roast", notes: "Night-scented · sweet · lingering", c: "#f2d424" },
  { k: "osm", n: "Osmanthus", cn: "桂花烏龍", no: "03", r: "Medium roast", notes: "Apricot · honeyed · golden", c: "#f06c1e" },
  { k: "sak", n: "Sakura", cn: "桜烏龍", no: "04", r: "Light roast", notes: "Spring blossom · delicate · light", c: "#f06296" },
  { k: "bpea", n: "Butterfly Pea", cn: "蝶豆花烏龍", no: "05", r: "Medium roast", notes: "Earthy · colour-shifting · calm", c: "#4070ec" },
  { k: "roast", n: "Heritage Roast", cn: "焙煎烏龍", no: "06", r: "Dark roast", notes: "Charcoal-roasted · warm · deep", c: "#c43e28" },
];

export default function KiyoFlavours({ base }: { base: string }) {
  const [i, setI] = useState(0);
  const touched = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let on = false;
    const io = new IntersectionObserver(([e]) => (on = e.isIntersecting), { threshold: 0.3 });
    if (box.current) io.observe(box.current);
    const t = setInterval(() => { if (on && !touched.current) setI((x) => (x + 1) % F.length); }, 2600);
    return () => { clearInterval(t); io.disconnect(); };
  }, []);
  const f = F[i];
  const pick = (j: number) => { touched.current = true; setI(j); };
  return (
    <div className="ky-fl" ref={box} style={{ ["--c" as string]: f.c }}>
      <div className="ky-fl-img">
        {F.map((x, j) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={x.k} src={`${base}tin_${x.k}.webp`} alt={j === i ? `${x.n} Oolong tin` : ""} aria-hidden={j !== i} className={j === i ? "on" : ""} loading="lazy" decoding="async" />
        ))}
      </div>
      <div className="ky-fl-side">
        <p className="ky-fl-no">No. {f.no} · {f.r}</p>
        <h3 key={f.k}>{f.n}<span>{f.cn}</span></h3>
        <p className="ky-fl-notes">{f.notes}</p>
        <div className="ky-fl-sw" role="tablist" aria-label="Flavours">
          {F.map((x, j) => (
            <button key={x.k} type="button" role="tab" aria-selected={j === i} aria-label={x.n} onClick={() => pick(j)} onMouseEnter={() => pick(j)} style={{ background: x.c }} />
          ))}
        </div>
        <p className="ky-fl-hint">Pick a flavour</p>
      </div>
    </div>
  );
}
