import type { Metadata } from "next";
import { asset } from "@/components/proto/asset";
import { site, about } from "@/content/site";
import Shelf from "@/components/Shelf";
import Sel from "@/components/Sel";
import Now from "@/components/Now";
import Toolkit from "@/components/Toolkit";
import OffClock from "@/components/OffClock";
import Team from "@/components/Team";
import { publicFileExists } from "@/lib/media";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <section className="ab-col ab-top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img data-by="3" data-tag="Image" data-note="Good photo. Very calm." className="intro-face sm" src={asset(site.photo.replace(/^\//, ""))} alt={`Portrait of ${site.name}`} />
        <Sel><h1 data-by="0" data-panel="type" data-note="Nice to meet you too.">{about.heading}</h1></Sel>
        <div className="ab-body" data-by="2" data-tag="Paragraph" data-panel="space" data-note="Short paragraphs. Papa could read this.">{about.paragraphs.map((t, i) => <p key={i}>{t}</p>)}</div>
        <a className="btn" href={`mailto:${site.email}`}>{site.email}</a>
      </section>

      <section className="ab-row"><h2>Now</h2><div data-by="1" data-tag="Now" data-panel="ease" data-note="So she’s awake or she isn’t. Useful."><Now /></div></section>
      <section className="ab-row"><h2>My toolkit</h2><div data-by="3" data-tag="Folder" data-note="Which one is the headset?"><Toolkit /></div></section>
      <div className="ab-shelf"><h2 data-by="0" data-note="Turn the lamp off, someone’s sleeping.">On my shelf</h2><Shelf hasPhoto={publicFileExists(site.photo)} /></div>

      <section className="ab-row" aria-label="Experience">
        <h2 data-by="2" data-note="Lines up. I checked.">Experience</h2><div><ul className="xp-list">
          {about.experience.map((x) => (
            <li key={x.company + x.title} className="xp">
              <span className="xp-logo" aria-hidden>
                {x.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={asset(x.logo)} alt="" />
                ) : (
                  x.company[0]
                )}
              </span>
              <span>
                <span className="xp-title">{x.title} at <b>{x.company}</b></span>
                <span className="xp-meta" style={{ display: "block" }}>{x.place}<span>{x.dates}</span></span>
                {x.text && <span className="xp-text">{x.text}</span>}
              </span>
            </li>
          ))}
        </ul>
        </div>
      </section>
      <section className="ab-row" aria-label="Education"><h2 data-by="1" data-note="Still studying? Respect.">Education</h2><div><ul className="xp-list">
        {about.education.map((e) => (
          <li key={e.school} className="xp"><span className="xp-logo" aria-hidden>USDI</span>
            <span><span className="xp-title"><b>{e.school}</b></span><span className="xp-meta" style={{ display: "block" }}>{e.course}<span>{e.dates}</span></span></span></li>
        ))}</ul></div></section>
      <section className="ab-row" aria-label="Off the clock"><h2 data-by="3" data-note="Hiking? With these knees?">Off the clock</h2><div><OffClock /></div></section>
      <section className="ab-row" aria-label="People I design for"><h2>People I design for</h2><div><Team /></div></section>
      <section className="container">
        {about.testimonials.length > 0 && (
          <div className="testimonials">
            {about.testimonials.map((t) => (
              <figure key={t.name} className="quote">
                <figcaption className="quote-who">
                  {t.photo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={t.photo} alt="" />
                  )}
                  <span><b>{t.name}</b><span>{t.role}</span></span>
                </figcaption>
                <blockquote>{t.quote}</blockquote>
                <span className="date">{t.date}</span>
              </figure>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
