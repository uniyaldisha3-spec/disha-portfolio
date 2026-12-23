import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { getBrand } from "@/content/branding";
import { site } from "@/content/site";
import ProjectCard from "@/components/ProjectCard";
import CaseNav from "@/components/CaseNav";
import BuiltWith from "@/components/BuiltWith";
import CoverVideo from "@/components/CoverVideo";
import BaroAbout from "@/components/BaroAbout";
import "../baro-masa/baro.css";
import "./kiyo.css";

/* Kiyo: oolong tea identity and packaging, laid out like the Baro Masa page.
   Tin shots are studio composites of the deck tin; frames are exported from Figma.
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
  | { k: "loop"; id?: string; src: string; poster: string; cap: string }
  | { k: "quote"; t: string }
  | ({ k: "full" | "full43" | "nat"; id?: string } & Img)
  | { k: "pair" | "three"; tall?: boolean; nat?: boolean; items: Img[]; cap?: string };

const F = [
  ["lily", "Lily Oolong"], ["jas", "Jasmine Oolong"], ["osm", "Osmanthus Oolong"],
  ["sak", "Sakura Oolong"], ["bpea", "Butterfly Pea Oolong"], ["roast", "Roasted Oolong"],
] as const;

const content: Item[] = [
  { k: "loop", id: "ky-identity", src: "hero", poster: "hero", cap: "One tin, six oolongs. The gradient on the wrap carries the flavour." },
  { k: "quote", t: "Kiyo comes from 浄, meaning pure, clean and sacred. The name frames tea as a small, sacred space in the day: a pause of clarity, stillness and care." },
  { k: "nat", src: "name", alt: "Kiyo means purity", cap: "Kiyo is a Japanese word for spiritual cleanliness and sacred spaces." },
  { k: "nat", src: "refs", alt: "Gaiwan, terrace and stillness combine into the Kiyo mark", cap: "Cup, terrace and stillness, reduced to one quiet seal. The mark takes the silhouette of a traditional tea cup; its horizontal lines echo terraced tea fields." },
  { k: "nat", src: "wordmark", alt: "The Kiyo wordmark in white on teal", cap: "The wordmark. Four letters locked into a 2 × 2 block, with segmented letterforms inspired by the rhythm of Japanese writing." },

  { k: "nat", id: "ky-colour", src: "palette", alt: "The Kiyo colour palette", cap: "The palette is drawn from the terraced tea field and the steam above a fresh cup. Kiyo Teal leads, Terrace Green grounds it and Mint Steam brings light and air." },
  { k: "nat", src: "type", alt: "Ubuntu Mono and Outfit type specimens", cap: "Ubuntu Mono for the wordmark and labels, Outfit for running text." },

  { k: "full", id: "ky-tin", src: "wide_lily", alt: "Lily Oolong tin", cap: "The tin: brushed aluminium, 100 g, with a wrap label in the flavour gradient and the wordmark in white foil." },
  { k: "three", tall: true, items: F.slice(0, 3).map(([s, n]) => ({ src: `tin_${s}`, alt: `${n} tin`, cap: n })) },
  { k: "three", tall: true, items: F.slice(3).map(([s, n]) => ({ src: `tin_${s}`, alt: `${n} tin`, cap: n })) },

  { k: "full", id: "ky-range", src: "row", alt: "The six Kiyo tins in a row", cap: "Six oolongs, six gradients. The range reads as one calm family." },
  { k: "nat", src: "icons", alt: "Six flower pictograms, one per flavour", cap: "Six floral oolongs from one high-mountain leaf. Each flavour is drawn as its flower." },

  { k: "nat", id: "ky-refill", src: "pouches", alt: "Six white refill pouches with gradient bands", cap: "Keep the tin, refill the leaf. One white pouch with six gradient bands, in home-compostable film with a press-to-close zip." },
  { k: "nat", src: "kld", alt: "Osmanthus Oolong carton artwork on its dieline", cap: "Osmanthus Oolong, artwork on the dieline." },

  { k: "nat", id: "ky-ritual", src: "ritual", alt: "The Kiyo ritual: 1 tsp leaf, 200 ml water, 90°C, 2–3 minutes", cap: "From the tin label: 1 tsp of leaf in 200 ml of water at 90°C for 2–3 minutes, then re-steep up to three times." },

  { k: "nat", id: "ky-campaign", src: "posters", alt: "Kiyo posters", cap: "Posters." },
  { k: "nat", src: "posters2", alt: "Kiyo poster series" },
  { k: "nat", src: "campaign_a", alt: "Kiyo spring campaign" },
  { k: "nat", src: "campaign_b", alt: "One glass per flavour", cap: "One glass per flavour." },
  { k: "nat", src: "campaign_c", alt: "Spring campaign posters" },
  { k: "nat", src: "social", alt: "The Kiyo Instagram feed", cap: "A feed built like the tea itself: one drink, one flower, one quiet frame at a time." },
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
          <div className={`bm-${it.k}${it.tall ? " tall" : ""}${it.nat ? " nat" : ""}`}>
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
    <article className="bm" data-bg="#ffffff">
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
              <p>Kiyo reimagines traditional oolong tea through a modern lens, blending heritage craftsmanship with contemporary tea culture. Infused with delicate floral botanicals, each blend offers a refined, aromatic experience where tradition meets creativity.</p>
              <p>The identity moves away from the illustrations and floral motifs common in the category. It embraces a modern, minimalist aesthetic that evokes wellness, purity and quiet sacredness, positioning tea as a mindful, almost ritualistic experience.</p>
              <p>The packaging carries the identity onto the shelf with the same restraint. A brushed aluminium tin wears a single wrap label in the flavour gradient, with the wordmark in white foil; a white, home-compostable refill pouch carries a slim gradient band. One tin, one pouch, six gradients.</p>
            </div>
            <dl>
              <div><dt>Discipline</dt><dd>Brand Strategy<br />Logo Design<br />Visual Identity<br />Packaging</dd></div>
              <div><dt>Sector</dt><dd>Food &amp; Drink</dd></div>
              <div><dt>Flavours</dt><dd>Lily, Jasmine, Osmanthus<br />Sakura, Butterfly Pea, Roasted</dd></div>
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
