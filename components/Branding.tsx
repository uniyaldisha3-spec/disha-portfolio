import Link from "next/link";
import { brands, type Brand } from "@/content/branding";
import { coverMedia } from "@/lib/media";
import HoverVideo from "./HoverVideo";

export function BrandCard({ b }: { b: Brand }) {
  const { video, image } = coverMedia(b.slug);
  return (
    <Link href={`/work/${b.slug}`} className="card">
      <h3 className="card-label"><b>{b.name}</b> {b.category}</h3>
      <div className="card-media">
        <div className="inner">
          {video ? <HoverVideo src={video} poster={image} /> : image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="cover-img" src={image} alt="" loading="lazy" decoding="async" />
          ) : null}
        </div>
      </div>
    </Link>
  );
}

/* "Branding" section, shown after Selected work on Home and Works. */
export default function Branding({ first = false }: { first?: boolean }) {
  if (!brands.length) return null;
  return (
    <section className={`container branding${first ? " first" : ""}`} id="branding" aria-label="Branding">
      <header><h2>Branding</h2><p>Identity, packaging and illustration.</p></header>
      <div className="grid">{brands.map((b) => <BrandCard key={b.slug} b={b} />)}</div>
    </section>
  );
}

/* "Selected work" in the same section style, for the branding-first version of the site. */
export function CaseStudies({ children }: { children: React.ReactNode }) {
  return (
    <section className="container branding cases" id="works" aria-label="Selected work">
      <header><h2>Selected work</h2><p>Four products, from research to a working prototype.</p></header>
      <div className="grid">{children}</div>
    </section>
  );
}
