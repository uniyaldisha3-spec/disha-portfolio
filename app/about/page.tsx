import type { Metadata } from "next";
import { asset } from "@/components/proto/asset";
import { site, about } from "@/content/site";
import NowCard from "@/components/canvas/NowCard";
import Toolkit from "@/components/canvas/Toolkit";
import Shelf from "@/components/Shelf";
import { publicFileExists } from "@/lib/media";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <section className="container about-top rise">
        <div className="avatar about-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(site.photo.replace(/^\//, ""))} alt={`Portrait of ${site.name}`} />
        </div>
      </section>
      <section className="container about-intro">
        <h1 className="serif rise rise-1">{about.heading}</h1>
        <div className="body rise rise-2">
          {about.paragraphs.map((t, i) => <p key={i}>{t}</p>)}
        </div>
      </section>

      <div className="rise rise-3"><Shelf hasPhoto={publicFileExists(site.photo)} /></div>

      <section className="container ab-rows" aria-label="Now, toolkit and experience">
        <div className="ab-row"><h2>Now</h2><NowCard /></div>
        <div className="ab-row"><h2>My toolkit</h2><Toolkit tools={about.tools} /></div>
        <div className="ab-row"><h2>Experience</h2>
        <ul className="xp-list dots">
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
                <span className="xp-line"><b>{x.company}</b><i aria-hidden /><span>{x.dates}</span></span>
                <span className="xp-title">{x.title}</span>
                <span className="xp-meta">{x.place}</span>
              </span>
            </li>
          ))}
        </ul>
        </div>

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
