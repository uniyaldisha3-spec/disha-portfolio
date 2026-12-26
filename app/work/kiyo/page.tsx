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

/* Kiyo: oolong tea identity and packaging, in the Baro Masa studio layout.
   Each chapter opens with a loop; the social posts end the page as a moving wall.
   Media lives in public/work/kiyo/. */

const P = "/work/kiyo/";
const p = getBrand("kiyo")!;

export const metadata: Metadata = {
  title: p.name,
  description: p.headline,
  openGraph: { title: p.name, images: [`${P}cover.webp`] },
};

/* Pentagram's LenLen format: only two frames. A full-width 16:9 (a loop or a still)
   and a pair of 4:5 portraits. Every still was prepared at its frame's ratio
   (wide = *_w, tall = *_t) so the product is never cut. No captions. */
type Item =
  | { k: "loop"; id?: string; src: string }
  | { k: "wide"; src: string; alt: string }
  | { k: "pair"; items: [string, string][] }
  | { k: "wall"; id?: string };

const F = [["lily", "Lily"], ["jas", "Jasmine"], ["osm", "Osmanthus"], ["sak", "Sakura"], ["bpea", "Butterfly Pea"], ["roast", "Heritage Roast"]] as const;
const pairs = (pre: string, what: string): Item[] =>
  [0, 2, 4].map((i) => ({ k: "pair", items: F.slice(i, i + 2).map(([s, n]) => [`${pre}${s}_t`, `${n} ${what}`] as [string, string]) }));

const content: Item[] = [
  { k: "loop", id: "ky-tin", src: "anim_tins" },
  { k: "loop", src: "anim_logo" },
  ...pairs("tin_", "tin"),
  { k: "pair", items: [["flatlay_t", "Kiyo tins seen from above"], ["stacked_t", "Two Kiyo tins stacked"]] },

  { k: "loop", id: "ky-colour", src: "anim_colour" },
  { k: "wide", src: "page_range_w", alt: "The six Kiyo tins" },
  ...pairs("page_", "flavour page"),

  { k: "loop", id: "ky-refill", src: "anim_refills" },
  { k: "wide", src: "refills_range_w", alt: "The six washi refills" },
  ...pairs("refill_", "refill"),

  { k: "loop", id: "ky-gift", src: "anim_gift" },
  ...pairs("gift_", "gift box"),

  { k: "loop", id: "ky-samples", src: "anim_samples" },
  { k: "wide", src: "tasting_set_w", alt: "The limited tasting set, drawer open" },
  { k: "pair", items: [["tasting_close", "Close-up of the miniature tins"], ["sachets_t", "Five washi tasting sachets"]] },
  { k: "wide", src: "samples_box_w", alt: "The tasting samples box" },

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
