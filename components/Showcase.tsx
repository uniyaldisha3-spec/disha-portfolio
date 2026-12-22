/* The visual side of a case study: big stages, faces, speech bubbles and rules.
   Colours and faces are set in content/showcase.ts. */
import { asset } from "./proto/asset";
import { site } from "@/content/site";
import { showcase } from "@/content/showcase";
import { Head } from "./People";
import ZoomImg from "./ZoomImg";

/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */
type N = any;
const src = (slug: string, id: string) => asset(`work/${slug}/s/${id}.webp`);

export function Who({ name }: { name: string }) {
  return name === "disha" ? <img className="sc-who" src={asset(site.photo.replace(/^\//, ""))} alt="" /> : <span className="sc-who"><Head img={name} /></span>;
}

export type Decision = { eyebrow?: string; title: string; parts: Record<string, string>; items: N[] };
const get = (d: Decision, k: string) => Object.entries(d.parts).find(([n]) => n.startsWith(k))?.[1];

/** One design decision: a title, one line, the screen large, why it works; the reasoning opens on request. */
export function DecisionStage({ slug, d }: { slug: string; d: Decision }) {
  const s = showcase[slug].stages[d.items[0].id], wide = d.items[0].w > d.items[0].h, full = wide && !s;
  const why = get(d, "Why it works") ?? get(d, "rest"), more = [["The problem", get(d, "The problem")], ["Options considered", get(d, "Options")], ["Trade-off accepted", get(d, "Trade-off")]].filter((m) => m[1]);
  const img = (it: N) => <ZoomImg key={it.id} src={src(slug, it.id)} width={it.w} height={it.h} alt={it.alt} loading="lazy" decoding="async" />;
  return (
    <div className="sc">
      {d.title && <header className="sc-head">{d.eyebrow && <p>{d.eyebrow}</p>}<h3>{d.title}</h3>{get(d, "What I did") && <span>{get(d, "What I did")}</span>}</header>}
      {full ? <figure className="sc-full">{img(d.items[0])}</figure> : (
        <figure className={`sc-stage ${wide ? "wide" : ""}`} style={{ ["--t" as string]: s?.tint ?? "#e9e7e1" }}>
          <div className="sc-dev">{d.items.map(img)}</div>
        </figure>
      )}
      {why && <p className="sc-why">{why}</p>}
      {more.length > 0 && (
        <details className="sc-more"><summary>See the reasoning</summary><div>{more.map(([k, v]) => <div key={k}><h4>{k}</h4><p>{v}</p></div>)}</div></details>
      )}
    </div>
  );
}

/** Principles, set large: the rule on the left, what it means on the right. */
export function Rules({ kids }: { kids: N[] }) {
  return (
    <dl className="sc-rules">
      {kids.map((k: N, i: number) => <div key={i}><dt>{k.kids[0].t}</dt><dd>{k.kids.slice(1).map((p: N) => p.t).join(" ")}</dd></div>)}
    </dl>
  );
}

/** Research patterns, said out loud by the people they are about. */
export function Voices({ slug, kids }: { slug: string; kids: N[] }) {
  const c = showcase[slug];
  return (
    <div className="sc-voices">
      {kids.map((k: N, i: number) => {
        const q = k.kids.find((x: N) => x.r === "quote" || /^“/.test(x.t)), rest = k.kids.filter((x: N) => x !== q);
        return (
          <div className="sc-voice" key={i} style={{ ["--t" as string]: c.tints[i] }}>
            <div className="sc-say"><blockquote>{q.t}</blockquote>{c.quotes && <Who name={c.quotes[i]} />}</div>
            <h4>{rest[0].t}</h4>{rest.slice(1).map((p: N, j: number) => <p key={j}>{p.t}</p>)}
          </div>
        );
      })}
    </div>
  );
}

/* ── reading the case-study data ── */
const partsOf = (stacks: N[]) => Object.fromEntries(stacks.filter((s) => s.kids?.[0]?.r === "label").map((s) => [s.kids[0].t, s.kids.slice(1).map((k: N) => k.t).join(" ")]));
const titled = (n: N) => n?.r === "stack" && n.kids?.some((k: N) => k.r === "h3") && n.kids.every((k: N) => typeof k.t === "string");
const head = (n: N) => ({ eyebrow: n.kids.find((k: N) => k.r !== "h3")?.t, title: n.kids.find((k: N) => k.r === "h3").t });

/* first sentence, rest; never cuts inside a quotation */
const split = (t: string): [string, string] => {
  for (const m of t.matchAll(/[.!?]”?\s+/g)) { const a = t.slice(0, m.index + m[0].length).trim(); if ((a.match(/“/g)?.length ?? 0) === (a.match(/”/g)?.length ?? 0)) return [a, t.slice(a.length).trim()]; }
  return [t, ""];
};

/** Finds the decisions in a section, however they were laid out in Figma, and leaves everything else alone. */
export function readDecisions(kids: N[]): (N | { decision: Decision })[] {
  const out: N[] = [];
  for (let i = 0; i < kids.length; i++) {
    const n = kids[i], next = kids[i + 1], after = kids[i + 2];
    if (n.r === "split") {
      const t = n.text.kids;
      out.push({ decision: { eyebrow: t.find((k: N) => k.r === "eyebrow")?.t, title: t.find((k: N) => k.r === "h3").t, parts: partsOf(t), items: n.shot.items } });
    } else if (n.r === "row" && titled(n.kids[0]) && next?.r === "shots") {
      out.push({ decision: { ...head(n.kids[0]), parts: partsOf(n.kids[1].kids), items: next.items } }); i += 1;
    } else if (titled(n) && next?.r === "shots" && after?.r === "row") {
      out.push({ decision: { ...head(n), parts: partsOf(after.kids), items: next.items } }); i += 2;
    } else if (n.r === "h3" && next?.r === "p" && after?.r === "shots") {
      const [first, rest] = split(next.t);
      out.push({ decision: { title: n.t, parts: { "What I did": first, ...(rest ? { rest } : {}) }, items: after.items } }); i += 2;
    } else out.push(n);
  }
  return out;
}
