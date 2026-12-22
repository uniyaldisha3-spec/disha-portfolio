/* Renders a case study written in content/case/<slug>.json.
   Each Figma section becomes one block; text stays text, screens sit in grey panels. */
import { Fragment } from "react";
import { asset } from "./proto/asset";
import ZoomImg from "./ZoomImg";

/* eslint-disable @typescript-eslint/no-explicit-any */
type N = any;

/* Browser-window screens that already have their own frame: no grey panel behind them */
const BARE = new Set(["1-2435", "1-2735", "1-5785", "1-5020"]);

const cols = (n: number) => (n <= 3 ? n : n === 4 ? 2 : 3);

function Shots({ slug, items, single }: { slug: string; items: N[]; single?: boolean }) {
  const wide = items.length === 1 && items[0].w / items[0].h > 1.2;
  const bleed = items.every((it: N) => it.bleed);
  const bare = items.every((it: N) => BARE.has(it.id));
  return (
    <figure className={`cb-shots${wide ? " wide" : ""}${single ? " single" : ""}${bleed ? " bleed" : ""}${bare ? " bare" : ""}`} style={{ ["--n" as string]: items.length }}>
      {items.map((it: N) => (
        <div className="cb-shot" key={it.id}>
          {(() => {
            const cls = it.w / it.h < 0.9 ? "tall" : it.h < 260 && it.w < 600 ? "chip" : undefined;
            const p = { src: asset(it.src ?? `work/${slug}/s/${it.id}.webp`), width: it.w, height: it.h, alt: it.alt, loading: "lazy" as const, decoding: "async" as const, className: cls };
            // eslint-disable-next-line @next/next/no-img-element
            return cls === "chip" ? <img {...p} alt={p.alt} /> : <ZoomImg {...p} />;
          })()}
          {it.cap && (
            <figcaption>
              <b>{it.cap[0]}</b>
              <span>{it.cap[1]}</span>
            </figcaption>
          )}
        </div>
      ))}
    </figure>
  );
}

/* Key figures in the context rows (22%, 3 of 14, ₹4,057 crore…) are set in ink so they stand out */
const FIG = /(₹[\d,.]+(?:\s(?:crore|lakh))?|\d+(?:\.\d+)?%|\b\d+ of \d+\b|\b(?:two|five|ten|fifteen|twenty|thirty) minutes\b|\b\d{1,2} (?:January|February|March|April|May|June|July|August|September|October|November|December)\b)/;
function figures(t: string) {
  const parts = t.split(FIG);
  return parts.length === 1 ? t : parts.map((x, i) => (i % 2 ? <strong className="cb-fig" key={i}>{x}</strong> : x));
}

function isText(n: N) {
  return typeof n.t === "string";
}

function Node({ n, slug, hi }: { n: N; slug: string; hi?: boolean }) {
  switch (n.r) {
    case "h2":
      return <h2 className="cb-h2">{n.t}</h2>;
    case "h3":
      return <h3 className="cb-h3">{n.t}</h3>;
    case "lede":
      return <p className="cb-lede">{n.t}</p>;
    case "eyebrow":
      return <p className="cb-eye">{n.t}</p>;
    case "title":
      return <h4 className={`cb-title${n.sm ? " sm" : ""}`}>{n.t}</h4>;
    case "label":
      return n.t.length <= 3 ? <span className="cb-av">{n.t}</span> : <h5 className="cb-label">{n.t}</h5>;
    case "quote":
      return <blockquote className="cb-quote">{n.t}</blockquote>;
    case "stat":
      return <p className="cb-stat">{n.t}</p>;
    case "num":
      return <span className="cb-num">{n.t}</span>;
    case "note":
      return <p className="cb-note">{n.t}</p>;
    case "p":
      return (
        <p className={`cb-p${n.m ? " m" : ""}${n.lg ? " lg" : ""}`}>
          {n.t.split("\n").map((l: string, i: number) => (
            <Fragment key={i}>
              {i > 0 && <br />}
              {hi ? figures(l) : l}
            </Fragment>
          ))}
        </p>
      );
    case "shots":
      return <Shots slug={slug} items={n.items} />;
    case "swatches":
      return (
        <div className="cb-swatches">
          {n.items.map((c: N) => (
            <div className="cb-swatch" key={c.hex}>
              <span className="chip" style={{ background: c.hex }} />
              <b>{c.name}</b>
              <span>{c.use}</span>
              <code>HEX {c.hex}<br />RGB {c.rgb}<br />CMYK {c.cmyk}</code>
            </div>
          ))}
        </div>
      );
    case "table":
      return (
        <div className="cb-table" role="table">
          {n.rows.map((r: string[], i: number) => (
            <div className="tr" role="row" key={i}>
              {r.map((c, j) => (
                <span role="cell" key={j}>{c}</span>
              ))}
            </div>
          ))}
        </div>
      );
    case "split":
      return (
        <div className={`cb-split ${n.side}`}>
          <div className="cb-stack">
            <Node n={n.text} slug={slug} />
          </div>
          <Shots slug={slug} items={n.shot.items} single />
        </div>
      );
    case "row": {
      // Explored directions: the ones left behind as a light list, the kept one as a dark band
      if (n.kids.length >= 4 && n.kids.every((k: N) => k.r === "card") && n.kids.filter((k: N) => k.dark).length === 1) {
        const kept = n.kids.find((k: N) => k.dark);
        const rest = n.kids.filter((k: N) => !k.dark);
        const part = (c: N, r: string) => c.kids.filter((k: N) => k.r === r);
        const kp = part(kept, "p");
        return (
          <div className="cb-dirs">
            <div className="cb-dirs-list" style={{ ["--cols" as string]: rest.length }}>
              {rest.map((c: N, i: number) => {
                const ps = part(c, "p");
                return (
                  <div className="cb-dir" key={i}>
                    <span className="cb-num">{part(c, "num")[0]?.t}</span>
                    <h4 className="cb-title">{part(c, "title")[0]?.t}</h4>
                    <p className="cb-p m">{ps[0]?.t}</p>
                    <p className="cb-dir-why"><span>Moved on</span>{ps[1]?.t}</p>
                  </div>
                );
              })}
            </div>
            <div className="cb-dir-kept">
              <div>
                <span className="cb-num">{part(kept, "num")[0]?.t} · Chosen</span>
                <h4 className="cb-title">{part(kept, "title")[0]?.t}</h4>
                <p className="cb-p m">{kp[0]?.t}</p>
              </div>
              <div>
                <h5 className="cb-label">{part(kept, "label")[0]?.t}</h5>
                <p className="cb-p">{kp[1]?.t}</p>
              </div>
            </div>
          </div>
        );
      }
      const cells = n.kids.every(isText);
      return (
        <div className={`cb-row${cells ? " cells" : ""}`} data-cols={cols(n.kids.length)} style={{ ["--cols" as string]: cols(n.kids.length) }}>
          {n.kids.map((k: N, i: number) => (
            <div className="cb-stack" key={i}>
              <Node n={k} slug={slug} hi={cells} />
            </div>
          ))}
        </div>
      );
    }
    case "card":
      return (
        <div className={`cb-card${n.dark ? " dark" : ""}`}>
          {n.kids.map((k: N, i: number) => (
            <Node n={k} slug={slug} key={i} />
          ))}
        </div>
      );
    case "diagram":
      return (
        <div className="cb-diagram">
          {n.kids.map((k: N, i: number) => (
            <Node n={k} slug={slug} key={i} />
          ))}
        </div>
      );
    case "flow":
      return (
        <div className="cb-flow">
          {n.kids.map((k: N, i: number) => (
            <Fragment key={i}>
              {i > 0 && (
                <span className="cb-arrow" aria-hidden>
                  <svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              )}
              <div className="cb-step">
                <Node n={k} slug={slug} />
              </div>
            </Fragment>
          ))}
        </div>
      );
    case "branch":
    case "stack":
    default:
      return (
        <div className={n.r === "branch" ? "cb-branch" : "cb-stack"}>
          {(n.kids ?? []).map((k: N, i: number) => (
            <Node n={k} slug={slug} key={i} />
          ))}
        </div>
      );
  }
}

export default function CaseBody({ slug, sections }: { slug: string; sections: N[] }) {
  return (
    <>
      {sections.map((s: N) => {
        const label = s.name.replace(/^[\d\w]+ · /, "");
        return (
          <section className="qsec" key={s.id} aria-label={label}>
            <h2 className="qsec-l">{label}</h2>
            <div className="cb">
              {s.kids.map((k: N, i: number) => (
                <Node n={k} slug={slug} key={i} />
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
