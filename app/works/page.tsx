import type { Metadata } from "next";
import { projects } from "@/content/projects";
import ProjectCard from "@/components/ProjectCard";
import Branding from "@/components/Branding";

export const metadata: Metadata = { title: "Works" };

export default function Works() {
  return (
    <>
    <section className="container works-page">
      <header><h1 data-by="0" data-panel="type" data-note="Blu is the one about me.">Selected work</h1><p data-by="2" data-note="Saath is my dad’s app!">Four products, from research to a working prototype.<span className="hov"> Hover a project to watch its demo.</span></p></header>
      <div className="grid">{projects.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
    </section>
    <Branding />
    </>
  );
}
