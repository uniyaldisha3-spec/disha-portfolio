import type { Metadata } from "next";
import { asset } from "@/components/proto/asset";
import { site, about } from "@/content/site";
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

      <section className="container" aria-label="Experience">
        <ul className="xp-list">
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
              </span>
            </li>
          ))}
        </ul>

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
