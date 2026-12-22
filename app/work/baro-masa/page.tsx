import type { Metadata } from "next";
import { projects, getProject } from "@/content/projects";
import { site } from "@/content/site";
import ProjectCard from "@/components/ProjectCard";
import CaseNav from "@/components/CaseNav";
import BuiltWith from "@/components/BuiltWith";
import CoverVideo from "@/components/CoverVideo";
import BaroAbout from "@/components/BaroAbout";
import "./baro.css";

/* Baro Masa: a brand project, laid out like a studio project page (full-width images,
   captions, pull quotes). Each section opens with a colour-change loop.
   Images and loops live in public/work/baro-masa/. */

const P = "/work/baro-masa/";
const p = getProject("baro-masa")!;

export const metadata: Metadata = {
  title: p.name,
  description: p.headline,
  openGraph: { title: p.name, images: [`${P}cover.webp`] },
};

type Item =
  | { k: "loop"; id?: string; src: string; poster: string; cap: string }
  | { k: "quote"; t: string }
  | { k: "full" | "frame" | "full43"; src: string; alt: string; cap?: string }
  | { k: "pair" | "three"; tall?: boolean; frame?: boolean; items: { src: string; alt: string; cap?: string }[]; cap?: string };

const E = ["coffee", "cherry", "mango"] as const;
const R = { coffee: "South India", cherry: "West India", mango: "Central India" };

const content: Item[] = [
  { k: "loop", id: "bm-identity", src: "hero_logo", poster: "hero_poster", cap: "The Baro Masa wordmark leads the identity, carried across the edition colours." },
  { k: "quote", t: "Baro Masa means twelve seasons. The rum is made from sugarcane and rooted in the Himalayas, and each edition is drawn from one region of India." },
  { k: "three", items: [
    { src: "logo_brown", alt: "Wordmark in white on coffee brown" },
    { src: "logo_cherry", alt: "Wordmark in white on cherry" },
    { src: "logo_mango", alt: "Wordmark in white on mango" },
  ], cap: "The edition colours: coffee for South India, cherry for West India and mango for Central India." },

  { k: "loop", id: "bm-box", src: "anim_boxes", poster: "anim_boxes", cap: "The gift box. The white top box stays the same; the base band carries the edition colour." },
  { k: "full", src: "range", alt: "The three gift boxes side by side", cap: "The three editions." },
  { k: "pair", tall: true, items: [
    { src: "box_coffee", alt: "South India edition gift box", cap: "South India edition. Coffee and the elephant." },
    { src: "box_cherry", alt: "West India edition gift box", cap: "West India edition. Cherry and the flamingo." },
  ] },
  { k: "pair", tall: true, items: [
    { src: "box_mango", alt: "Central India edition gift box", cap: "Central India edition. Mango and the tiger." },
    { src: "wall", alt: "Gift boxes stacked in a wall", cap: "The boxes stack." },
  ] },

  { k: "loop", id: "bm-labels", src: "anim_labels", poster: "anim_labels", cap: "The labels. Each pairs an animal with the plants of its region." },
  { k: "quote", t: "Each label pairs an animal with the plants of its region, drawn as fine line work and printed in a single colour." },
  { k: "frame", src: "label_coffee", alt: "Coffee rum label on brown", cap: "Coffee Rum × Elephant. The elephant, a symbol of wisdom and strength across South India, with coffee botanicals." },
  { k: "frame", src: "label_cherry", alt: "Cherry rum label on cherry", cap: "Cherry Rum × Flamingo. The flamingos that gather across the wetlands of western India." },
  { k: "frame", src: "label_mango", alt: "Mango rum label on mango", cap: "Mango Rum × Tiger. The tiger in the bamboo forests of Central India." },

  { k: "loop", id: "bm-structure", src: "anim_kld", poster: "anim_kld", cap: "The box structure, shown as key line drawings." },
  { k: "frame", src: "kld_top_coffee", alt: "Key line drawing of the top box, South India edition", cap: "Key line drawing, top box. The wordmark sits on the front panel and the illustration wraps around the sides." },
  { k: "frame", src: "kld_base_coffee", alt: "Key line drawing of the base box with arched window", cap: "Key line drawing, base box, with the arched window cut into the front." },
  { k: "pair", frame: true, items: [
    { src: "kld_top_cherry", alt: "Top box, West India edition", cap: "Top box, West India." },
    { src: "kld_top_mango", alt: "Top box, Central India edition", cap: "Top box, Central India." },
  ] },
  { k: "pair", frame: true, items: [
    { src: "kld_base_cherry", alt: "Base box, West India edition", cap: "Base box, West India." },
    { src: "kld_base_mango", alt: "Base box, Central India edition", cap: "Base box, Central India." },
  ] },

  { k: "loop", id: "bm-unboxing", src: "anim_lift", poster: "anim_lift", cap: "Opening the box." },
  { k: "three", tall: true, items: E.map((e, i) => ({ src: `lift_${e}`, alt: `${R[e]} edition, top box lifted`, cap: i === 0 ? "Lift the top box off and the bottle shows through the arched window." : `${R[e]} edition.` })) },

  { k: "loop", id: "bm-bottle", src: "anim_bottles", poster: "anim_bottles", cap: "The bottle. One shape, three labels." },
  { k: "three", tall: true, items: E.map((e, i) => ({ src: `bottle_${e}`, alt: `${R[e]} edition bottle`, cap: i === 0 ? "The label wraps the bottle, with the animal on one side and the plants on the other." : `${R[e]} edition.` })) },

  { k: "loop", id: "bm-details", src: "anim_caps", poster: "anim_caps", cap: "The neck tag names the edition." },
  { k: "three", tall: true, items: E.map((e) => ({ src: `cap_${e}`, alt: `Neck tag, ${R[e]} edition` })), cap: "A walnut stopper, sealed with a paper strip that names the edition." },

  { k: "loop", id: "bm-range", src: "anim_range", poster: "anim_range", cap: "The range." },
  { k: "full43", src: "risers", alt: "Five bottles on white plinths", cap: "The range together." },
  { k: "full43", src: "scatter", alt: "Bottles seen from above", cap: "Seen from above, the neck tags set the editions apart." },
  { k: "full", src: "row", alt: "Six bottles in a row", cap: "Coffee, cherry and mango." },
  { k: "full43", src: "cards", alt: "Business cards in the edition colours", cap: "Business cards, printed in the edition inks on matching stock." },
];

const Img = ({ src, alt }: { src: string; alt: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={`${P}${src}.webp`} alt={alt} loading="lazy" decoding="async" />
);

function Block({ it }: { it: Item }) {
  switch (it.k) {
    case "loop":
      return (
        <figure className="bm-fig bm-loop" id={it.id ? `c${it.id}` : undefined}>
          <CoverVideo src={`${P}${it.src}.mp4`} poster={`${P}${it.poster}.webp`} />
          <figcaption>{it.cap}</figcaption>
        </figure>
      );
    case "quote":
      return <blockquote className="bm-quote"><p>“{it.t}”</p></blockquote>;
    case "pair":
    case "three":
      return (
        <div className="bm-group">
          <div className={`bm-${it.k}${it.tall ? " tall" : ""}${it.frame ? " frame" : ""}`}>
            {it.items.map((x) => (
              <figure className="bm-fig" key={x.src}><Img src={x.src} alt={x.alt} />{x.cap && <figcaption>{x.cap}</figcaption>}</figure>
            ))}
          </div>
          {it.cap && <p className="bm-cap">{it.cap}</p>}
        </div>
      );
    default:
      return <figure className={`bm-fig bm-${it.k}`}><Img src={it.src} alt={it.alt} />{it.cap && <figcaption>{it.cap}</figcaption>}</figure>;
  }
}

export default function BaroMasa() {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="bm" data-bg="#ffffff">
      <CaseNav slug={p.slug} />
      <header className="bm-top">
        <h1>{p.name}</h1>
        <div className="row">
          <div>
            <p>{p.headline} A passion project and redesign.</p>
            <div className="bm-tags">{["Passion project", "Redesign", "Food & Drink", "Packaging", "Brand Identity", "Illustration"].map((t) => <span key={t}>{t}</span>)}</div>
          </div>
          <BaroAbout>
            <div className="txt">
              <p>This is a passion project and a redesign, not a client commission.</p>
              <p>Baro Masa is a sugarcane rum rooted in the Himalayas. The name means “twelve seasons”, a nod to the changing beauty of nature through the year.</p>
              <p>The brand is made for people who care about where a drink comes from: natural ingredients, craft and a real sense of place.</p>
              <p>There are three editions, each drawn from one region of India. South India pairs coffee with the elephant. West India pairs cherry with the flamingo of its coastal wetlands. Central India pairs mango with the tiger of its forests.</p>
              <p>The gift box comes in two parts. A white top box carries the wordmark on the front and the illustration around the sides. It slides over a base printed in the edition colour, with an arched window that frames the bottle once the top is lifted off.</p>
            </div>
            <dl>
              <div><dt>Discipline</dt><dd>Brand Identity<br />Packaging<br />Illustration</dd></div>
              <div><dt>Sector</dt><dd>Food &amp; Drink</dd></div>
              <div><dt>Editions</dt><dd>South India, Coffee<br />West India, Cherry<br />Central India, Mango</dd></div>
              <div><dt>Design</dt><dd>{site.name}</dd></div>
              <div><dt>Project</dt><dd>Passion project, redesign</dd></div>
            </dl>
          </BaroAbout>
        </div>
      </header>

      <div className="bm-work">
        {content.map((it, i) => <Block key={i} it={it} />)}
      </div>

      <div className="bm-end">
        <section className="cs-next" aria-label="Next case study">
          <BuiltWith slug={p.slug} />
          <h2>Next case study</h2>
          <ProjectCard p={next} />
        </section>
        <footer className="cs-foot">
          <p className="note">All designs on this website were created by {site.name}. Some of the featured works are concept projects.</p>
          <p className="copy">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        </footer>
      </div>
    </article>
  );
}
