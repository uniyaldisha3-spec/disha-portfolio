import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/content/projects";
import { site } from "@/content/site";
import { sectionImage, coverMedia } from "@/lib/media";
import Proto from "@/components/proto";
import { hasProto } from "@/components/proto/has";
import CaseBody from "@/components/CaseBody";
import CaseRail from "@/components/CaseRail";
import { lookOf } from "@/lib/look";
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

  const look = lookOf(p.slug);
  const next = projects[(projects.findIndex((x) => x.slug === p.slug) + 1) % projects.length];
  const nextLook = lookOf(next.slug);

  return (
    <article className="cs2">
      <header className={`csh${look.dark ? " dark" : ""}`} style={{ ["--bg" as string]: look.bg }}>
        <div className="csh-text">
          <Link href="/" className="csh-back">
            <svg viewBox="0 0 16 16" fill="none" aria-hidden><path d="M10 4 6 8l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            All work
          </Link>
          <p className="csh-kick rise">{p.kicker}</p>
          <h1 className="csh-name serif rise rise-1">{p.name}</h1>
          <p className="csh-head rise rise-2">{p.headline}</p>
          <dl className="csh-meta rise rise-3">
            {p.meta.map((m) => <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>)}
          </dl>
          {links.length > 0 && (
            <div className="csh-links rise rise-3">
              {links.map((l, k) => <a key={l.href} className={k ? "ghost" : ""} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} <span aria-hidden>↗</span></a>)}
            </div>
          )}
        </div>
        {hasProto(p.slug) && (
          <div className={`csh-proto ${wide ? "wide" : "phone"}`}>
            <span className="csh-live"><i />Live prototype · try it</span>
            <Proto slug={p.slug} mode="live" />
          </div>
        )}
      </header>

      {p.summary && (
        <section className="cs-sum" aria-label="Summary">
          {p.summary.map((x) => <div key={x.label}><p className="cs-sum-l">{x.label}</p><p className="cs-sum-t">{x.text}</p></div>)}
        </section>
      )}

      <div className="cs">
        <section className="cs-overview">
          <h2>Overview</h2>
          <div className="body">{overview.map((t, i) => <p key={i}>{t}</p>)}</div>
        </section>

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
      </div>
      {body.length > 0 && <CaseRail />}

      <Link href={`/work/${next.slug}`} className={`cs-next${nextLook.dark ? " dark" : ""}`} style={{ ["--bg" as string]: nextLook.bg }}>
        <span className="cs-next-l">Next case study <span aria-hidden>→</span></span>
        <span className="cs-next-n serif">{next.name}</span>
        <span className="cs-next-h">{next.headline}</span>
      </Link>
      <p className="cs-note">All designs on this website were created by {site.name}. Some of the featured works are concept projects.</p>
    </article>
  );
}
