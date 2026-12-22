import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/content/projects";
import { site } from "@/content/site";
import { sectionImage, coverMedia } from "@/lib/media";
import Proto from "@/components/proto";
import { hasProto } from "@/components/proto/has";
import CaseBody from "@/components/CaseBody";
import { caseBodies } from "@/content/case";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const cover = coverMedia(p.slug).image;
  return { title: p.name, description: p.headline, openGraph: { title: p.name, images: cover ? [cover] : undefined } };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const body = caseBodies[p.slug] ?? [];
  const images = body.length ? [] : p.sections.map((s, i) => ({ ...s, img: sectionImage(p.slug, i) })).filter((s) => s.img && !s.inOverview);
  const overview = [...(p.sections.find((x) => x.fallback)?.fallback ?? [p.headline])];
  const links = (p.links ?? []).filter((l) => l.href);
  const wide = p.slug === "lumen";

  const [lead, ...rest] = overview;

  return (
    <article className="qc">
      <Link href="/#works" className="qc-x" aria-label="Close and go back to all work">✕</Link>

      <header className="qc-head">
        <div>
          <span className="qc-chip rise"><span className="tb-dot">{p.name[0]}</span>{p.name}</span>
          <h1 className="qc-title rise rise-1">{p.headline}</h1>
        </div>
        <p className="qc-lead rise rise-2">{lead}</p>
      </header>
      <dl className="qc-meta rise rise-2">
        {p.meta.map((m) => <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>)}
      </dl>

      {hasProto(p.slug) && (
        <div className={`qc-media rise rise-3 ${wide ? "wide" : "phone"}`}>
          <Proto slug={p.slug} mode="live" />
        </div>
      )}
      {links.length > 0 && (
        <p className="qc-links">{links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>)}</p>
      )}

      {rest.length > 0 && (
        <section className="qsec" aria-label="Overview">
          <h2 className="qsec-l">Overview</h2>
          <div className="cb">{rest.map((t, i) => <p className="cb-p lg" key={i}>{t}</p>)}</div>
        </section>
      )}

      {images.length > 0 && (
        <section className="cs-images" aria-label={`${p.name} visuals`}>
          <div className="cs-stack" style={p.trim ? ({ ["--w" as string]: `${100 / (1 - 2 * p.trim)}%`, ["--ml" as string]: `${(-100 * p.trim) / (1 - 2 * p.trim)}%` }) : undefined}>
            {images.map((s, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={s.img!} alt={`${p.name} — ${s.title}`} loading="lazy" decoding="async" />
            ))}
          </div>
        </section>
      )}

      {body.length > 0 && <CaseBody slug={p.slug} sections={body} />}

      <footer className="qc-foot">
        <p>All designs on this website were created by {site.name}. Some of the featured works are concept projects.</p>
        <p>© {new Date().getFullYear()} {site.name}</p>
      </footer>
    </article>
  );
}
