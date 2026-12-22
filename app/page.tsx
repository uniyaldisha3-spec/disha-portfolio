import Link from "next/link";
import { asset } from "@/components/proto/asset";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { publicFileExists } from "@/lib/media";
import ProjectCard from "@/components/ProjectCard";
import RoleLines from "@/components/RoleLines";
import Silk from "@/components/Silk";

const HEAD = ["Designing", "for", "the", "worst", "moment", "first."];

export default function Home() {
  const hasPhoto = publicFileExists(site.photo);
  return (
    <>
      <section className="stage" aria-label="Intro">
        <Silk />
        <div className="stage-dots" aria-hidden />
        <div className="stage-in">
          <div className="avatar rise">
            {hasPhoto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={asset(site.photo.replace(/^\//, ""))} alt={`Portrait of ${site.name}`} />
            ) : (
              <span aria-hidden>{site.name[0]}</span>
            )}
          </div>
          <RoleLines as="h1" className="rise rise-1" />
          <p className="stage-head serif">
            {HEAD.map((w, i) => <span key={i} className="rise" style={{ animationDelay: `${0.2 + i * 0.09}s` }}>{w}&nbsp;</span>)}
          </p>
          <nav className="stage-tags rise" style={{ animationDelay: "0.8s" }} aria-label="Projects">
            {projects.map((p) => <Link key={p.slug} href={`/work/${p.slug}`}><b>{p.name}</b>{p.category}</Link>)}
          </nav>
        </div>
        <a href="#work" className="stage-cue" aria-label="Scroll to work">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8l6 5 6-5" /><path d="M6 13l6 5 6-5" /></svg>
        </a>
      </section>

      <section id="work" className="container grid rise rise-2" aria-label="Selected work">
        {projects.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </section>
    </>
  );
}
