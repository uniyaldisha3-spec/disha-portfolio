import Link from "next/link";
import { sketchImages } from "@/lib/media";
import { asset } from "../proto/asset";

/* Home: two rows of sketches drifting in opposite directions on a tilted plane. */
export default function SketchWall() {
  const all = sketchImages().filter((s) => !s.endsWith(".mp4") && !s.endsWith(".webm"));
  const rows = [all.filter((_, i) => i % 2 === 0), all.filter((_, i) => i % 2 === 1)];
  return (
    <section className="sw" aria-label="Sketches">
      <header className="sec-head">
        <p className="sec-eye">Sketches</p>
        <h2 className="sec-title serif">The pieces in between.</h2>
      </header>
      <Link href="/sketches" className="sw-plane" aria-label="See all sketches">
        {rows.map((r, k) => (
          <div key={k} className={`sw-row${k ? " rev" : ""}`}>
            {[...r, ...r].map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={asset(src.replace(/^\//, ""))} alt="" loading="lazy" decoding="async" />
            ))}
          </div>
        ))}
      </Link>
      <p className="sw-cta"><Link href="/sketches">Explore all sketches <span aria-hidden>→</span></Link></p>
    </section>
  );
}
