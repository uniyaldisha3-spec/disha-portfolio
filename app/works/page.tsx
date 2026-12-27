import type { Metadata } from "next";
import { projects } from "@/content/projects";
import ProjectCard from "@/components/ProjectCard";
import Branding, { CaseStudies } from "@/components/Branding";

export const metadata: Metadata = { title: "Works" };

/* Branding-first version: branding projects lead, the product case studies follow. */
export default function Works() {
  return (
    <div className="works-page bf">
      <Branding first />
      <CaseStudies>{projects.map((p) => <ProjectCard key={p.slug} p={p} />)}</CaseStudies>
    </div>
  );
}
