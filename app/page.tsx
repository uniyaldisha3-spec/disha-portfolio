import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { publicFileExists } from "@/lib/media";
import ProjectCard from "@/components/ProjectCard";
import HeroDive from "@/components/home/HeroDive";

export default function Home() {
  const hasPhoto = publicFileExists(site.photo);
  return (
    <>
      <HeroDive hasPhoto={hasPhoto} />

      <section className="container grid rise rise-2" aria-label="Selected work">
        {projects.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </section>
    </>
  );
}
