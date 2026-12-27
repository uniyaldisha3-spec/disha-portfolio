import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { getBrand } from "@/content/branding";
import { site } from "@/content/site";
import ProjectCard from "@/components/ProjectCard";
import CaseNav from "@/components/CaseNav";
import BuiltWith from "@/components/BuiltWith";
import CoverVideo from "@/components/CoverVideo";
import BaroAbout from "@/components/BaroAbout";
import KiyoWall from "@/components/KiyoWall";
import "../baro-masa/baro.css";
import "./kiyo.css";

/* Kiyo: oolong tea identity and packaging, presented like Pentagram's Kyong Park Prize:
   every frame is a prepared board on one warm white ground (objects laid out on it),
   full-width 16:9 or a pair of portraits, no captions. Boards are built in
   kiyo/kp/boards.py; media lives in public/work/kiyo/. */

const P = "/work/kiyo/";
const p = getBrand("kiyo")!;

export const metadata: Metadata = {
  title: p.name,
  description: p.headline,
  openGraph: { title: p.name, images: [`${P}cover.webp`] },
};

type Item =
  | { k: "loop"; id?: string; src: string }
  | { k: "wide"; id?: string; src: string; alt: string }
  | { k: "pair"; items: [string, string][] }
  | { k: "wall"; id?: string }
  | { k: "quote"; t: string }
  | { k: "cards" };

const content: Item[] = [
  { k: "quote", t: "Kiyo is a contemporary oolong tea brand that goes beyond the traditional tea experience. The challenge was to balance heritage with innovation, and to turn that into an identity and a packaging system that feels both timeless and fresh." },
  { k: "loop", src: "anim_wall" },
  { k: "quote", t: "Kiyo comes from 浄, a Japanese word for spiritual cleanliness: pure, clean, sacred. The brand frames tea as a small, clean space in the day, a pause of clarity poured one cup at a time." },
  { k: "wide", id: "ky-tin", src: "kp_tins", alt: "The six Kiyo tins in a row" },
  { k: "loop", src: "anim_tins" },
  { k: "quote", t: "Instead of the illustrated florals common in the category, Kiyo is reduced to brushed steel and type. Everything is embossed into the tin, and the only colour is a paper seal you break the first time you open it. Six oolongs, six colours, numbered 01 to 06." },
  { k: "wide", src: "kp_artwork", alt: "The tin artwork: KI YO with its embossed text" },
  { k: "pair", items: [["kp_seal", "The Lily seal"], ["kp_tin", "The Lily tin"]] },
  { k: "wide", src: "kp_seals", alt: "The six seals" },
  { k: "pair", items: [["kp_flatlay", "Kiyo tins from above"], ["kp_stacked", "Two tins stacked"]] },
  { k: "cards" },


  { k: "quote", t: "The tin is kept and the tea is refilled. Each washi refill carries its flavour’s colour on the flap, so the tin can last for years." },
  { k: "loop", id: "ky-refill", src: "anim_refills" },
  { k: "wide", src: "kp_refills", alt: "The six washi refills" },

  { k: "quote", t: "The gift box takes the colour of its flavour and holds the tin, a refill and a taste of the other oolongs." },
  { k: "loop", id: "ky-gift", src: "anim_gift" },
  { k: "wide", src: "kp_gift", alt: "The six gift boxes" },

  { k: "quote", t: "Tasting samples come in slim white tubes, one per flavour, numbered like the seals and sealed the same way." },
  { k: "loop", id: "ky-samples", src: "anim_samples" },
  { k: "wide", src: "kp_tubes_shoot", alt: "The six tasting sample tubes" },
  { k: "wide", src: "kp_tubes_row", alt: "The sample tubes in a row" },
  { k: "wide", src: "kp_tubes_art", alt: "The six sample tube labels, laid flat" },

  { k: "quote", t: "Restrained visuals, considered typography and a quiet design language position Kiyo as more than a beverage: a mindful, almost ritualistic experience." },
  { k: "wall", id: "ky-social" },
];

const WALL = [
  ["post_1", "post_5", "post_7"],
  ["post_2", "post_6", "post_3"],
  ["post_7", "post_4", "post_1"],
  ["post_6", "post_3", "post_5"],
];

const Pic = ({ src, alt }: { src: string; alt: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={`${P}${src}.webp`} alt={alt} loading="lazy" decoding="async" />
);

function Block({ it }: { it: Item }) {
  switch (it.k) {
    case "loop":
      return (
        <figure className="bm-fig ky-wide bm-loop" id={it.id ? `c${it.id}` : undefined}>
          <CoverVideo src={`${P}${it.src}.mp4`} poster={`${P}${it.src}.webp`} />
        </figure>
      );
    case "wide":
      return <figure className="bm-fig ky-wide" id={it.id ? `c${it.id}` : undefined}><Pic src={it.src} alt={it.alt} /></figure>;
    case "pair":
      return (
        <div className="ky-pair">
          {it.items.map(([src, alt]) => <figure className="bm-fig" key={src}><Pic src={src} alt={alt} /></figure>)}
        </div>
      );
    case "cards": {
      const ks = ["lily", "jas", "osm", "sak", "bpea", "roast"];
      return (
        <figure className="ky-cards" aria-label="The six flavour cards">
          <div className="ky-cards-track">
            {[...ks, ...ks].map((k, i) => (
              <img key={i} src={`${P}card_${k}.webp`} alt={i < 6 ? `The ${k} flavour card` : ""} aria-hidden={i >= 6} loading="lazy" />
            ))}
          </div>
        </figure>
      );
    }
    case "quote":
      return <blockquote className="bm-quote ky-quote"><p>“{it.t}”</p></blockquote>;
    case "wall":
      return (
        <figure className="bm-fig bm-loop" id={it.id ? `c${it.id}` : undefined}>
          <KiyoWall base={P} cols={WALL} />
        </figure>
      );
  }
}

export default function Kiyo() {
  const next = projects[0];
  return (
    <article className="bm ky" data-bg="#ffffff">
      <CaseNav slug={p.slug} />
      <header className="bm-top">
        <h1>{p.name}</h1>
        <div className="row">
          <div>
            <p>{p.headline} A passion project.</p>
            <div className="bm-tags">{["Passion project", "Food & Drink", "Packaging", "Brand Identity"].map((t) => <span key={t}>{t}</span>)}</div>
          </div>
          <BaroAbout>
            <div className="txt">
              <p>This is a passion project, not a client commission.</p>
              <p>The opportunity was to shape Kiyo into a contemporary oolong tea brand that goes beyond the traditional tea experience: six hand-rolled Taiwanese oolongs, each rested with a flower, from a light, floral lily to a slow, charcoal-roasted heritage roast. The challenge was to balance heritage with innovation, and to translate that into a cohesive identity and packaging system.</p>
              <p>The name comes from 浄, a Japanese word for spiritual cleanliness. Kiyo moves away from the illustrative elements and decorative floral motifs common in the category and embraces a minimal language of brushed steel and type. The wordmark, side text and steeping line are embossed into the tin; the only colour is a paper break seal over the lid seam, one colour per flavour, numbered 01 to 06, so the range reads at a glance.</p>
              <p>The same colours carry through the system. The washi refill has its flap dyed in the flavour colour, so the tin is kept and refilled. The gift box takes the colour of its flavour and holds the tin, a refill and a taste of the other oolongs. Tasting samples come in slim white tubes, numbered like the seals and sealed the same way. Restrained visuals and considered typography position Kiyo as more than a beverage: a mindful, almost ritualistic experience.</p>
            </div>
            <dl>
              <div><dt>Discipline</dt><dd>Brand Identity<br />Packaging<br />Art Direction</dd></div>
              <div><dt>Sector</dt><dd>Food &amp; Drink</dd></div>
              <div><dt>Flavours</dt><dd>Lily, Jasmine, Osmanthus<br />Sakura, Butterfly Pea, Heritage Roast</dd></div>
              <div><dt>Design</dt><dd>{site.name}</dd></div>
              <div><dt>Project</dt><dd>Passion project</dd></div>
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
