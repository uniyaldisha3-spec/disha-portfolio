"use client";
import Link from "next/link";
import { site } from "@/content/site";
import { asset } from "./proto/asset";
import { PEOPLE, Face } from "./People";
export default function Team() {
  return (
    <div className="team">
      <div className="tm">{/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(site.photo.replace(/^\//, ""))} alt="" /><div><b>Disha</b><em style={{ ["--c" as string]: "#1668dc" }}>Design</em><span>{site.role}</span><p>Designs for the four people below. If something confuses them, that’s on her.</p></div></div>
      {PEOPLE.map((p, i) => (
        <Link className="tm" data-case={p.slug} key={p.name} href={`/work/${p.slug}`} style={{ ["--c" as string]: p.c }} data-by={i} data-tag="Card" data-note={["That’s me!", "One clear ask. Correct.", "He says everything is fine. Always.", "They got the knee right."][i]}>
          <Face p={p} /><div><b>{p.name}</b><em>{p.tag}</em><span>{p.role}</span><p>{p.text}</p></div>
        </Link>
      ))}
    </div>
  );
}
