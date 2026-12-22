import type { Metadata } from "next";
import { asset } from "@/components/proto/asset";
import { site, about } from "@/content/site";
import Silk from "@/components/Silk";
import Shelf from "@/components/Shelf";
import { publicFileExists } from "@/lib/media";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <section className="stage ab-stage" aria-label="About">
        <Silk />
        <div className="stage-dots" aria-hidden />
        <div className="stage-in">
          <div className="avatar ab-photo rise">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(site.photo.replace(/^\//, ""))} alt={`Portrait of ${site.name}`} />
          </div>
          <h1 className="stage-head serif rise rise-1">{about.heading}</h1>
          <p className="ab-sub rise rise-2">{site.role} · {site.currentCompany}</p>
        </div>
      </section>
      <section className="ab-intro" aria-label="Introduction">
        {about.paragraphs.map((t, i) => <p key={i}>{t}</p>)}
      </section>

      <header className="sec-head ab-shelf-head">
        <p className="sec-eye">On my shelf</p>
        <h2 className="sec-title serif">A few things I keep close.</h2>
        <p className="ab-hint">Hover around. Some of them do things.</p>
      </header>
      <div className="rise rise-3"><Shelf hasPhoto={publicFileExists(site.photo)} /></div>

      <header className="sec-head ab-xp-head">
        <p className="sec-eye">Experience</p>
        <h2 className="sec-title serif">Where I’ve worked.</h2>
      </header>
      <section className="container ab-xp" aria-label="Experience">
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
