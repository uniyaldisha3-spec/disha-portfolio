import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/content/projects";
import { site } from "@/content/site";
import { sectionImage, coverMedia } from "@/lib/media";
import ProjectCard from "@/components/ProjectCard";
import CaseNav from "@/components/CaseNav";
import BuiltWith from "@/components/BuiltWith";
import Proto from "@/components/proto";
import { hasProto } from "@/components/proto/has";
import CaseBody from "@/components/CaseBody";
import { caseBodies } from "@/content/case";

export function generateStaticParams() {
  return projects.filter((p) => p.slug !== "baro-masa").map((p) => ({ slug: p.slug }));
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
  const link = links[0];
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const wide = p.slug === "lumen";

  return (
    <article className="cs" data-bg="#ffffff">
      <CaseNav slug={p.slug} />
      <header className="cs-block">
        <h1 className="cs-title">{p.name}</h1>
        <p className="cs-meta">
          <span>{p.client ?? p.kicker}</span>
          {p.year && <><i aria-hidden /><span>{p.year}</span></>}
        </p>
        {link && <a className="cs-link" href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>}
      </header>

      <section className="cs-overview">
        <h2>Overview</h2>
        <div className="body">{overview.map((t, i) => <p key={i}>{t}</p>)}</div>
      </section>

      <section className="cs-images" aria-label={`${p.name} visuals`}>
        {hasProto(p.slug) && (
          <div className={`cs-proto ${wide ? "wide" : "phone"}`}>
            <Proto slug={p.slug} mode="live" />
            {links.length > 0 && (
              <div className="cs-proto-links">
                {links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
        {images.length > 0 && (
          <div className="cs-stack" style={p.trim ? ({ ["--w" as string]: `${100 / (1 - 2 * p.trim)}%`, ["--ml" as string]: `${(-100 * p.trim) / (1 - 2 * p.trim)}%` }) : undefined}>
            {images.map((s, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={s.img!} alt={`${p.name} — ${s.title}`} loading="lazy" decoding="async" />
            ))}
          </div>
        )}
      </section>

      {body.length > 0 && <CaseBody slug={p.slug} sections={body} />}

      <section className="cs-next" aria-label="Next case study">
        <BuiltWith slug={p.slug} />
        <h2>Next case study</h2>
        <ProjectCard p={next} />
      </section>

      <footer className="cs-foot">
        <p className="note">All designs on this website were created by {site.name}. Some of the featured works are concept projects.</p>
        <p className="copy">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </footer>
    </article>
  );
}
