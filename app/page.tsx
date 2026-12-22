import Link from "next/link";
import { asset } from "@/components/proto/asset";
import { site, about } from "@/content/site";
import { projects } from "@/content/projects";
import { publicFileExists } from "@/lib/media";
import ProjectCard from "@/components/ProjectCard";
import HomeStage from "@/components/canvas/HomeStage";

export default function Home() {
  const hasPhoto = publicFileExists(site.photo);
  return (
    <>
      <HomeStage
        hero={
            <section className="qh">
        <div className="qh-av rise">
          {hasPhoto ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={asset(site.photo.replace(/^\//, ""))} alt={`Portrait of ${site.name}`} />
          ) : (
            <span aria-hidden>{site.name[0]}</span>
          )}
        </div>
        <h1 className="qh-name rise rise-1">I’m <span className="sel">{site.name}<i aria-hidden /><i aria-hidden /><i aria-hidden /><i aria-hidden /></span></h1>
        <p className="qh-now rise rise-1">Currently <span className="qh-chip"><i />{site.currentCompany}</span></p>
        <h2 className="qh-lede rise rise-2">I design calm products<br />for people’s hardest moments.</h2>
        <div className="qh-body rise rise-2">
          {about.paragraphs.map((t, i) => <p key={i}>{t}</p>)}
        </div>
        <div className="qh-cta rise rise-3">
          <a className="qh-btn dark" href={`mailto:${site.email}`}>Get in touch</a>
          <Link className="qh-btn blue" href="/#works">Works</Link>
        </div>
        <p className="qh-hint rise rise-3">Press <kbd>C</kbd> to leave me a comment anywhere</p>
      </section>
        }
      >
        {projects.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </HomeStage>
    </>
  );
}
