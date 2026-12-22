import { asset } from "@/components/proto/asset";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { publicFileExists } from "@/lib/media";
import ProjectCard from "@/components/ProjectCard";
import RoleLines from "@/components/RoleLines";
import DealGrid from "@/components/canvas/DealGrid";

export default function Home() {
  const hasPhoto = publicFileExists(site.photo);
  return (
    <>
      <section className="hero container">
        <div className="avatar rise">
          {hasPhoto ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={asset(site.photo.replace(/^\//, ""))} alt={`Portrait of ${site.name}`} />
          ) : (
            <span aria-hidden>{site.name[0]}</span>
          )}
        </div>
        <RoleLines as="h1" className="rise rise-1" />
      </section>

      <p className="hint-c rise rise-2">Press <kbd>C</kbd> to leave me a comment anywhere</p>

      <DealGrid>
        {projects.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </DealGrid>
    </>
  );
}
