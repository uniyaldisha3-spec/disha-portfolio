import Link from "next/link";
import type { Project } from "@/content/projects";
import { coverMedia } from "@/lib/media";
import CoverVideo from "./CoverVideo";
import CardPreview from "./CardPreview";
import { hasProto } from "./proto/has";

export default function ProjectCard({ p }: { p: Project }) {
  const { video, image } = coverMedia(p.slug);
  return (
    <Link href={`/work/${p.slug}`} data-case={p.slug} className="card">
      <h2 className="card-label"><b>{p.name}</b> {p.category}</h2>
      <div className="card-media">
        <div className="inner">
          {video ? (
            <CoverVideo src={video} poster={image} />
          ) : hasProto(p.slug) ? (
            <CardPreview slug={p.slug} />
          ) : image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="cover-img" src={image} alt="" loading="lazy" decoding="async" />
          ) : null}
        </div>
      </div>
    </Link>
  );
}
