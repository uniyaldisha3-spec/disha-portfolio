import type { Metadata } from "next";
import { asset } from "@/components/proto/asset";
import { site, about } from "@/content/site";
import Shelf from "@/components/Shelf";
import NowCard from "@/components/canvas/NowCard";
import Toolkit from "@/components/canvas/Toolkit";
import { publicFileExists } from "@/lib/media";

const TOOL_FILE: Record<string, string> = { Figma: "figma", Illustrator: "illustrator", Photoshop: "photoshop", "After Effects": "after-effects", Rhino: "rhinoceros" };
const toolSrc = (name: string) => {
  const base = `tools/${TOOL_FILE[name] ?? name.toLowerCase().replace(/\s+/g, "-")}`;
  for (const ext of ["svg", "png", "webp"]) if (publicFileExists(`/${base}.${ext}`)) return `${base}.${ext}`;
  return null;
};

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <section className="qa">
        <div className="qa-av rise">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(site.photo.replace(/^\//, ""))} alt={`Portrait of ${site.name}`} />
        </div>
        <span className="qa-pill rise">About</span>
        <h1 className="qa-title rise rise-1">{site.role} — <span className="serif">research to prototype.</span></h1>
        <div className="qa-body rise rise-2">
          {about.paragraphs.map((t, i) => <p key={i}>{t}</p>)}
        </div>
        <a className="qa-mail rise rise-3" href={`mailto:${site.email}`}>{site.email}</a>
      </section>

      <section className="qrows" aria-label="More about me">
        <div className="qrow"><h2>Now</h2><div><NowCard /></div></div>
        <div className="qrow wide"><h2>On my shelf</h2><div className="qrow-shelf"><Shelf hasPhoto={publicFileExists(site.photo)} /></div></div>
        <div className="qrow"><h2>My toolkit</h2><div><Toolkit tools={about.tools.map((name) => ({ name, src: toolSrc(name) }))} /></div></div>
        <div className="qrow"><h2>Experience</h2>
          <ul className="qlist">
            {about.experience.map((x) => (
              <li key={x.company + x.title}>
                <span className="ql-line">
                  <span className="ql-logo" aria-hidden>
                    {x.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={asset(x.logo)} alt="" />
                    ) : x.company[0]}
                  </span>
                  <b>{x.company}</b><i aria-hidden /><span>{x.dates}</span>
                </span>
                <span className="ql-role">{x.title}</span>
                <span className="ql-meta">{x.place}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="qrow"><h2>Education</h2>
          <ul className="qlist">
            {about.education.map((x) => (
              <li key={x.school}>
                <span className="ql-line"><span className="ql-logo" aria-hidden>{x.school[0]}</span><b>{x.school}</b><i aria-hidden /><span>{x.dates}</span></span>
                <span className="ql-role">{x.course}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
