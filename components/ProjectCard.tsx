import Link from "next/link";
import type { Project } from "@/content/projects";
import { coverMedia } from "@/lib/media";
import CoverVideo from "./CoverVideo";
import Moment from "./Moments";
import { hasProto } from "./proto/has";

/* The card is not one big link: the media holds a small playable moment from the product.
   The label and the "Open case study" pill (and any empty space) lead to the case study. */
export default function ProjectCard({ p }: { p: Project }) {
  const { video, image } = coverMedia(p.slug);
  const href = `/work/${p.slug}`;
  return (
    <article className="card" data-slug={p.slug}>
      <Link href={href} className="card-label-link"><h2 className="card-label"><b>{p.name}</b> {p.category}</h2></Link>
      <div className="card-media">
        <Link href={href} className="card-hit" aria-label={`Open the ${p.name} case study`} tabIndex={-1} />
        <div className="inner">
          {video ? (
            <CoverVideo src={video} poster={image} />
          ) : hasProto(p.slug) ? (
            <Moment slug={p.slug} />
          ) : image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="cover-img" src={image} alt="" loading="lazy" decoding="async" />
          ) : null}
        </div>
        <span className="mo-try" aria-hidden><i />Try it</span>
        <Link href={href} className="mo-open">Open case study <span aria-hidden>→</span></Link>
      </div>
    </article>
  );
}
