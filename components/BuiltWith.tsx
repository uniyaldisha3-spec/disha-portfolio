import { about } from "@/content/site";
import { builtWith } from "@/content/toc";
import { asset } from "./proto/asset";
import { Glyphs } from "./Glyphs";
const extra: Record<string, { icon?: string; color?: string; image?: string }> = { "Meta Horizon": { image: "tools/horizon.webp" }, "Meta Quest 2": { image: "shelf/quest.webp" } };
export default function BuiltWith({ slug }: { slug: string }) {
  return (
    <div className="built"><span>Built with</span><ul>{(builtWith[slug] ?? []).map((n) => { const t = about.toolkit.find((x) => x.name === n) ?? extra[n] ?? {}; return (
      <li key={n} data-tip={n} tabIndex={0} aria-label={n}>{t.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(t.image)} alt="" />
      ) : <span className="cap" style={{ ["--c" as string]: t.color }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round">{Glyphs[t.icon ?? "pen"]}</svg></span>}</li>); })}</ul></div>
  );
}
