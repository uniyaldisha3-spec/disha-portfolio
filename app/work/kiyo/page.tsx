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
  | { k: "wide"; src: string; alt: string }
  | { k: "pair"; items: [string, string][] }
  | { k: "wall"; id?: string };

const content: Item[] = [
  { k: "loop", id: "ky-tin", src: "anim_tins" },
  { k: "wide", src: "kp_tins", alt: "The six Kiyo tins in a row" },
  { k: "wide", src: "kp_artwork", alt: "The tin artwork: KI YO with its embossed text" },
  { k: "pair", items: [["kp_seal", "The Lily seal"], ["kp_tin", "The Lily tin"]] },
  { k: "wide", src: "kp_seals", alt: "The six seals" },
  { k: "pair", items: [["kp_flatlay", "Kiyo tins from above"], ["kp_stacked", "Two tins stacked"]] },


  { k: "loop", id: "ky-refill", src: "anim_refills" },
  { k: "wide", src: "kp_refills", alt: "The six washi refills" },

  { k: "loop", id: "ky-gift", src: "anim_gift" },
  { k: "wide", src: "kp_gift", alt: "The six gift boxes" },

  { k: "loop", id: "ky-samples", src: "anim_samples" },
  { k: "wide", src: "kp_tubes_shoot", alt: "The six tasting sample tubes" },
  { k: "pair", items: [["kp_close", "The limited tasting set, close up"], ["kp_tubes_close", "Sample tubes, close up"]] },
  { k: "wide", src: "kp_tubes_row", alt: "The sample tubes in a row" },

  { k: "wall"; id?: string };

const content: Item[] = [
  { k: "loop", id: "ky-tin", src: "anim_tins" },
  { k: "wide", src: "kp_tins", alt: "The six Kiyo tins in a row" },
  { k: "wide", src: "kp_artwork", alt: "The tin artwork: KI YO with its embossed text" },
  { k: "pair", items: [["kp_seal", "The Lily seal"], ["kp_tin", "The Lily tin"]] },
  { k: "wide", src: "kp_seals", alt: "The six seals" },
  { k: "pair", items: [["kp_flatlay", "Kiyo tins from above"], ["kp_stacked", "Two tins stacked"]] },


  { k: "loop", id: "ky-refill", src: "anim_refills" },
  { k: "wide", src: "kp_refills", alt: "The six washi refills" },

  { k: "loop", id: "ky-gift", src: "anim_gift" },
  { k: "wide", src: "kp_gift", alt: "The six gift boxes" },

  { k: "loop", id: "ky-samples", src: "anim_samples" },
  { k: "pair", items: [["kp_close", "The miniature tins"], ["kp_sachets", "The tasting sachets"]] },
  { k: "wide", src: "kp_samples", alt: "The tasting samples box" },

  { k: "wall", id: "ky-social" },
];

const WALL = [
  ["post_1", "post_5", "post_9"],
  ["post_2", "post_6", "post_3"],
  ["post_7", "post_4", "post_1"],
  ["post_8", "post_3", "post_5"],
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
      return <figure className="bm-fig ky-wide"><Pic src={it.src} alt={it.alt} /></figure>;
    case "pair":
      return (
        <div className="ky-pair">
          {it.items.map(([src, alt]) => <figure className="bm-fig" key={src}><Pic src={src} alt={alt} /></figure>)}
        </div>
      );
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
              <p>Kiyo reimagines traditional Taiwanese oolong through a modern lens: six hand-rolled oolongs, each rested with a flower, from a light, floral lily to a slow, charcoal-roasted heritage roast.</p>
              <p>The identity steps away from the illustrations and floral motifs common in the category. The tin is brushed silver with the wordmark, side text and steeping line embossed into the metal. The only colour is a small break seal over the lid seam, one bold colour per flavour, so the range reads at a glance on the shelf.</p>
              <p>The same colours carry through the system. The washi paper refill has its flap dyed in the flavour colour. The gift box takes the colour of the flavour, with the brand on the front and the flavour named on the sleeve, and holds the tin, a free refill and samples of the other five. A limited tasting set gathers all six in miniature tins.</p>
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
