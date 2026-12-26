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
  | { k: "loop"; id?: string; src: string; cap: string }
  | { k: "quote"; t: string }
  | { k: "wall"; id?: string; cap: string }
  | ({ k: "nat"; id?: string } & Img)
  | { k: "pair" | "three"; items: Img[]; cap?: string };

const F = [
  ["lily", "Lily"], ["jas", "Jasmine"], ["osm", "Osmanthus"],
  ["sak", "Sakura"], ["bpea", "Butterfly Pea"], ["roast", "Heritage Roast"],
] as const;
const three = (pre: string, a: number, b: number, cap?: (n: string) => string) =>
  ({ k: "three" as const, items: F.slice(a, b).map(([s, n]) => ({ src: `${pre}${s}`, alt: n, cap: cap?.(n) })) });

/* Every chapter keeps one rhythm: loop, quote, then the work at its own proportions.
   Images only sit side by side when they share a shape, so nothing is cropped. */
const content: Item[] = [
  { k: "loop", id: "ky-tin", src: "anim_tins", cap: "One tin, six oolongs. Only the seal changes." },
  { k: "quote", t: "Kiyo comes from 浄, meaning pure, clean and sacred. The tin keeps that quiet: brushed silver, an embossed mark and one small seal of colour." },
  { k: "loop", src: "anim_logo", cap: "The mark: a cup, a terraced field and a bowl, resolved into four letters." },
  three("tin_", 0, 3, (n) => `${n} Oolong`),
  three("tin_", 3, 6, (n) => (n === "Heritage Roast" ? n : `${n} Oolong`)),
  { k: "pair", items: [
    { src: "flatlay", alt: "Kiyo tins packed tightly, seen from above", cap: "Seen from above, the seals do the sorting." },
    { src: "stacked", alt: "Two Kiyo tins stacked", cap: "The seal bridges the lid and the body. Break it to open the tin." },
  ] },

  { k: "loop", id: "ky-colour", src: "anim_colour", cap: "Six oolongs, six colours." },
  { k: "quote", t: "Each oolong gets one bold colour, and that colour lives only on the seal. Everything else stays silver." },
  { k: "nat", src: "page_range", alt: "The six tins with an introduction to oolong", cap: "What’s an oolong? The range on one page." },
  three("page_", 0, 3),
  { ...three("page_", 3, 6), cap: "One page per flavour: the name in English and Chinese, the tasting notes and the steeping line." },

  { k: "loop", id: "ky-refill", src: "anim_refills", cap: "The refill. One washi pouch, six dyed flaps." },
  { k: "quote", t: "Keep the tin, refill the leaf. The refill is washi paper, its flap dyed the colour of the tea inside." },
  three("refill_", 0, 3),
  { ...three("refill_", 3, 6), cap: "No seal on the refill. The flap carries the colour." },

  { k: "loop", id: "ky-gift", src: "anim_gift", cap: "The gift box, in the colour of the flavour." },
  { k: "quote", t: "The gift box holds the tin, a free refill and samples of the other five flavours. The brand leads on the front; the flavour names the box." },
  three("gift_", 0, 3),
  three("gift_", 3, 6),

  { k: "loop", id: "ky-samples", src: "anim_samples", cap: "The samples. A limited tasting set, and sachets with every order." },
  { k: "quote", t: "Samples come two ways: a limited set of six miniature tins, and five small washi sachets with every order." },
  { k: "pair", items: [
    { src: "tasting_close", alt: "Close-up of the miniature tins", cap: "Every Kiyo oolong, in miniature." },
    { src: "post_9", alt: "The tasting set post" },
  ] },
  { k: "pair", items: [
    { src: "tasting_set", alt: "The limited tasting set, drawer open", cap: "The limited tasting set. Six miniature tins in a blind-embossed drawer." },
    { src: "sachets", alt: "Five small washi tasting sachets", cap: "Tasting sachets. Five grams, one pot." },
  ] },
  { k: "nat", src: "samples_box", alt: "The tasting samples box", cap: "The samples box that comes with every order." },

  { k: "wall", id: "ky-social", cap: "Social. Each post reads like a menu card: one drink, one flavour, one quiet frame." },
];

const WALL = [
  ["post_1", "tasting_close", "post_5", "gift_lily"],
  ["post_2", "stacked", "post_6", "page_bpea"],
  ["post_3", "post_7", "refill_sak", "post_9"],
  ["post_4", "flatlay", "post_8", "gift_osm"],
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
          <figcaption>{it.cap}</figcaption>
        </figure>
      );
    case "quote":
      return <blockquote className="bm-quote"><p>“{it.t}”</p></blockquote>;
    case "wall":
      return (
        <figure className="bm-fig bm-loop" id={it.id ? `c${it.id}` : undefined}>
          <KiyoWall base={P} cols={WALL} />
          <figcaption>{it.cap}</figcaption>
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
