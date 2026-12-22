import { asset } from "@/components/proto/asset";
import { site, about } from "@/content/site";
import { projects } from "@/content/projects";
import ProjectCard from "@/components/ProjectCard";
import HeroObjects from "@/components/HeroObjects";
import WorksFan from "@/components/WorksFan";
import { Cap } from "@/components/Things";
import Sel from "@/components/Sel";
import Branding from "@/components/Branding";

export default function Home() {
  return (
    <>
      <section className="intro">
        <HeroObjects />
        <div className="intro-text">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-by="3" data-tag="Image" data-note="She looks like she listens." className="intro-face" src={asset(site.photo.replace(/^\//, ""))} alt={`Portrait of ${site.name}`} />
          <div className="intro-name"><span>I’m</span><Sel><h1 data-by="2" data-tag="Component" data-panel="type" data-note="Renamed from “Frame 1”.">{site.name}</h1></Sel></div>
          {site.currentCompany && <p className="intro-now">Currently <span className="now-chip"><i />{site.currentCompany.toLowerCase()}</span></p>}
          <p className="intro-say" data-by="0" data-note="Six weeks in, 3 am. Yes please.">{about.line}</p>
          {about.short.map((t) => <p key={t} className="intro-p">{t.split(/\[(.+?)\]/).map((x, i) => (i % 2 ? <span key={i} className="pop-word" tabIndex={0}>{x}<span className="pop-thing toss" aria-hidden><Cap /></span></span> : x))}</p>)}
          <div className="intro-cta"><a className="btn" href={`mailto:${site.email}`}>Get in touch</a><a className="btn hot" href="#works" data-by="1" data-tag="Button" data-panel="color" data-note="Same blue as the links.">Works</a></div>
          <p className="intro-tip">Press <kbd>C</kbd> to leave a comment anywhere</p>
        </div>
      </section>
      <WorksFan>{projects.map((p) => <ProjectCard key={p.slug} p={p} />)}</WorksFan>
      <Branding />
    </>
  );
}
