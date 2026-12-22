/* Renders a case study written in content/case/<slug>.json.
   Each Figma section becomes one block; text stays text, screens sit in grey panels. */
import { Fragment } from "react";
import { asset } from "./proto/asset";
import ZoomImg from "./ZoomImg";
import { showcase } from "@/content/showcase";
import { DecisionStage, Rules, Voices, Who, readDecisions } from "./Showcase";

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

/* Key figures in the context rows (22%, 3 of 14, ₹4,057 crore…) are lifted out and set large */
const FIG = /(₹[\d,.]+(?:\s(?:crore|lakh))?|\d+(?:\.\d+)?%|\b\d+ of \d+\b|\b(?:two|five|ten|fifteen|twenty|thirty) minutes\b|\b\d{1,2} (?:January|February|March|April|May|June|July|August|September|October|November|December)\b)/;
function isText(n: N) {
  return typeof n.t === "string";
}

function Node({ n, slug }: { n: N; slug: string }) {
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
        <p className={`cb-p${n.m ? " m" : ""}${n.lg ? " lg" : ""}${/^The real gap/.test(n.t) ? " cb-gap" : ""}`}>
          {n.t.split("\n").map((l: string, i: number) => (
            <Fragment key={i}>
              {i > 0 && <br />}
              {l}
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
              {cells && k.r === "p" && k.t.split(" ").length < 26 && FIG.test(k.t) && <p className="cb-big">{k.t.match(FIG)![0].replace(/^[a-z]/, (x: string) => x.toUpperCase())}</p>}
              <Node n={k} slug={slug} />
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

/* Rows that have a visual version: quotes become voices, principles become rules */
function Block({ n, slug, id }: { n: N; slug: string; id: string }) {
  if (n.decision) return <DecisionStage slug={slug} d={n.decision} />;
  const row = n.r === "card" && n.kids.length === 1 && n.kids[0].r === "row" ? n.kids[0] : n;
  if (row.r === "row" && row.kids.every((k: N) => k.kids)) {
    const has = (k: N) => k.kids.some((x: N) => x.r === "quote" || /^“/.test(x.t ?? ""));
    if (row.kids.length === 2 && row.kids.every((k: N) => k.r === "card" && has(k))) return <Voices slug={slug} kids={row.kids.map((k: N) => ({ ...k, kids: k.kids }))} />;
    if (showcase[slug].rules.includes(id) && n.kids.length !== 2) return <Rules kids={row.kids} />;
  }
  if (n.r === "card" && showcase[slug].rules.includes(id) && n.kids[1]?.r === "row") return <div className="sc"><header className="sc-head"><h3>{n.kids[0].t}</h3></header><Rules kids={n.kids[1].kids} /></div>;
  if (n.r === "card" && n.kids[0].r === "shots") return <DecisionStage slug={slug} d={{ title: "", parts: {}, items: n.kids[0].items }} />;
  return <Node n={n} slug={slug} />;
}

export default function CaseBody({ slug, sections }: { slug: string; sections: N[] }) {
  return (
    <>
      {sections.map((s: N) => {
        const kids = readDecisions(s.kids), who = showcase[slug].faces[s.id], first = kids.findIndex((k) => k.decision), chapter = !!who || (first > 0 && kids.length > 2);
        return (
          <section className={`cb${chapter ? " cb-chapter" : ""}`} id={`c${s.id.replace(":", "-")}`} key={s.id} aria-label={s.name.replace(/^[\d\w]+ · /, "")}>
            {who && <Who name={who} />}
            {kids.map((k: N, i: number) => (
              <Block n={k} slug={slug} id={s.id} key={i} />
            ))}
          </section>
        );
      })}
    </>
  );
}
