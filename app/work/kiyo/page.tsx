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

type Img = { src: string; alt: string; cap?: string };
type Item =
  | { k: "loop"; id?: string; src: string; cap?: string }
  | { k: "quote"; t: string }
  | { k: "wall"; id?: string; cap?: string }
  | ({ k: "nat"; id?: string } & Img)
  | { k: "pair" | "three"; items: Img[]; cap?: string };

const F = [
  ["lily", "Lily"], ["jas", "Jasmine"], ["osm", "Osmanthus"],
  ["sak", "Sakura"], ["bpea", "Butterfly Pea"], ["roast", "Heritage Roast"],
] as const;
const three = (pre: string, a: number, b: number, cap?: (n: string) => string) =>
  ({ k: "three" as const, items: F.slice(a, b).map(([s, n]) => ({ src: `${pre}${s}`, alt: n, cap: cap?.(n) })) });

/* Mostly visual: each chapter is a loop, then the work at its own proportions. */
const content: Item[] = [
  { k: "loop", id: "ky-tin", src: "anim_tins" },
  { k: "loop", src: "anim_logo" },
  three("tin_", 0, 3),
  three("tin_", 3, 6),
  { k: "pair", items: [
    { src: "flatlay", alt: "Kiyo tins packed tightly, seen from above" },
    { src: "stacked", alt: "Two Kiyo tins stacked" },
  ] },

  { k: "loop", id: "ky-colour", src: "anim_colour" },
  { k: "nat", src: "page_range", alt: "The six Kiyo tins" },
  three("page_", 0, 3),
  three("page_", 3, 6),

  { k: "loop", id: "ky-refill", src: "anim_refills" },
  three("refill_", 0, 3),
  three("refill_", 3, 6),

  { k: "loop", id: "ky-gift", src: "anim_gift" },
  three("gift_", 0, 3),
  three("gift_", 3, 6),

  { k: "loop", id: "ky-samples", src: "anim_samples" },
  { k: "nat", src: "tasting_close", alt: "Close-up of the miniature tins" },
  { k: "pair", items: [
    { src: "tasting_set", alt: "The limited tasting set, drawer open" },
    { src: "sachets", alt: "Five small washi tasting sachets" },
  ] },
  { k: "nat", src: "samples_box", alt: "The tasting samples box" },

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
        <figure className="bm-fig bm-loop" id={it.id ? `c${it.id}` : undefined}>
          <CoverVideo src={`${P}${it.src}.mp4`} poster={`${P}${it.src}.webp`} />
          {it.cap && <figcaption>{it.cap}</figcaption>}
        </figure>
      );
    case "quote":
      return <blockquote className="bm-quote"><p>“{it.t}”</p></blockquote>;
    case "wall":
      return (
        <figure className="bm-fig bm-loop" id={it.id ? `c${it.id}` : undefined}>
          <KiyoWall base={P} cols={WALL} />
          {it.cap && <figcaption>{it.cap}</figcaption>}
        </figure>
      );
    case "pair":
    case "three":
      return (
        <div className="bm-group">
          <div className={`bm-${it.k} nat`}>
            {it.items.map((x) => (
              <figure className="bm-fig" key={x.src}><Pic src={x.src} alt={x.alt} />{x.cap && <figcaption>{x.cap}</figcaption>}</figure>
            ))}
          </div>
          {it.cap && <p className="bm-cap">{it.cap}</p>}
        </div>
      );
    default:
      return (
        <figure className={`bm-fig bm-${it.k}${it.id ? " bm-loop" : ""}`} id={it.id ? `c${it.id}` : undefined}>
          <Pic src={it.src} alt={it.alt} />{it.cap && <figcaption>{it.cap}</figcaption>}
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
