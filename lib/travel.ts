/* Moving between pages: zoom out to a canvas with the pages side by side, move the selection,
   zoom back in. Opening a case study from the site also slides in a layers panel: a cursor picks
   "Case studies", the frames change, and it zooms into the project.
   Falls back to a plain link if motion is reduced. */
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { pageHtml } from "./pageHtml";

type Stop = { href: string; label: string };
export const STOPS: Stop[] = [
  { href: "/", label: "Home" },
  { href: "/works", label: "Works" },
  { href: "/about", label: "About" },
  { href: "/sketches", label: "Sketches" },
];
const CASES: Stop[] = projects.map((p) => ({ href: `/work/${p.slug}`, label: p.name }));
/* who opens the project in the layers panel */
const WHO: Record<string, [string, string]> = { "/work/blu": ["Dee", "#c23b88"], "/work/saath": ["Riya", "#7653e8"], "/work/lumen": ["Mr. Victor", "#bd5316"] };
let busy = false;
const plain = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/* phones and tablets: the same move, but quicker, and only the main pages are loaded ahead */
const touch = () => matchMedia("(max-width: 860px), (pointer: coarse)").matches;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const tag = (name: string, cls: string, text = "") => { const e = document.createElement(name); e.className = cls; e.textContent = text; return e; };
const run = (n: Element, k: Keyframe[], duration: number, easing = "cubic-bezier(.65,0,.2,1)") => n.animate(k, { duration: touch() ? duration * 0.62 : duration, easing, fill: "forwards" }).finished;

export async function travel(from: string, to: string, push: (href: string) => void) {
  if (busy || from === to) return;
  const setOf = (h: string) => (h.startsWith("/work/") ? CASES : STOPS), A = setOf(from), B = setOf(to);
  const a = A.findIndex((s) => s.href === from), b = B.findIndex((s) => s.href === to), main = document.getElementById("main");
  if (a < 0 || b < 0 || !main || plain()) return push(to);
  busy = true;
  delete document.documentElement.dataset.from;
  const w = window.innerWidth, h = window.innerHeight, gap = w * 0.12, phone = w < 760, small = phone ? 0.5 : 0.28, panel = A === STOPS && B === CASES && !phone;

  const el = tag("div", "cv"); el.setAttribute("aria-hidden", "true"); el.inert = true;
  const dots = tag("div", "cv-dots"), world = tag("div", "cv-world"); el.append(dots, world);
  const inners = new Map<Stop, HTMLElement>();
  const rows = (set: Stop[]) => {
    const g = tag("div", "cv-row");
    set.forEach((s, i) => {
      const f = tag("div", "cv-frame"); f.style.cssText = `left:${i * (w + gap)}px;width:${w}px;height:${h}px`;
      const label = tag("span", "cv-label", s.label); label.style.fontSize = `${13 / small}px`;
      const clip = tag("div", "cv-clip"), inner = tag("div", "cv-inner"); clip.append(inner); f.append(label, clip); g.append(f); inners.set(s, inner);
    });
    world.append(g); return g;
  };
  const fill = (s: Stop) => pageHtml(s.href).then((t) => { const n = inners.get(s)!; n.innerHTML = t; n.querySelectorAll(".cb,.cs-next,.cs-foot").forEach((x) => x.remove());
    // size the demo as the live page will, so nothing jumps when the frame opens
    n.querySelectorAll<HTMLElement>(".pt-stage").forEach((st) => { const root = st.querySelector<HTMLElement>(".pt-root"); if (!root) return; const W = parseFloat(root.style.width), H = parseFloat(root.style.height), k = st.classList.contains("phone") ? Math.min(1, (st.clientHeight - 36) / H, (st.clientWidth * 0.9) / W) : Math.min(st.clientWidth / W, st.clientHeight / H); if (k > 0 && !st.classList.contains("is-card")) root.style.transform = `scale(${k})`; });
  });
  const ga = rows(A), gb = A === B ? ga : rows(B); const swap = gb !== ga, end = swap ? a : b; // a new set of frames lands exactly where the old one was, so they can crossfade
  if (swap) { gb.style.opacity = "0"; gb.style.transform = `translateX(${(a - b) * (w + gap)}px)`; }
  const crossfade = () => { run(ga, [{ opacity: 1 }, { opacity: 1, offset: 0.45 }, { opacity: 0 }], 320, "ease"); return run(gb, [{ opacity: 0 }, { opacity: 1 }], 240, "ease"); };
  const here = inners.get(A[a])!;
  here.append(...[...main.children].map((c) => c.cloneNode(true)));
  if (document.documentElement.dataset.stage === "works") here.querySelector(".intro")?.remove(); // home, showing the works
  here.style.transform = `translateY(${-window.scrollY}px)`;
  const target = fill(B[b]); [...inners.keys()].forEach((s) => { if (s !== A[a] && s !== B[b] && (!touch() || STOPS.includes(s))) fill(s); });
  const sel = tag("div", "cv-sel"); sel.style.cssText = `width:${w}px;height:${h}px;border-width:${1.6 / small}px;--k:${1 / small}`;
  sel.innerHTML = `<i></i><i></i><i></i><i></i><b style="font-size:${12 / small}px">${w} × ${h}</b>`;
  world.append(sel);

  // the layers panel
  const side = tag("div", "cv-side"), layers = tag("div", "cv-layers"), pages = [tag("p", "cv-item on", "Site"), tag("p", "cv-item", "Case studies")];
  const list = (set: Stop[], on: number) => layers.replaceChildren(...set.map((s, i) => tag("p", `cv-layer${i === on ? " on" : ""}`, s.label)));
  side.append(tag("strong", "", `Portfolio ${new Date().getFullYear()}`), tag("small", "", site.name), tag("hr", ""), tag("h4", "", "Pages"), ...pages, tag("hr", ""), tag("h4", "", "Layers"), layers); list(A, a);
  const [who, c] = WHO[to] ?? [site.name.split(" ")[0], "#1668dc"], cur = tag("div", "cv-cur"); cur.style.color = c;
  cur.innerHTML = '<svg class="arrow" viewBox="0 0 20 20"><path d="M2 2l15 6-6.5 2.500L8 17z" fill="currentColor" stroke="#fff" stroke-width="1.400"/></svg>'; cur.append(tag("b", "", who));
  if (panel) el.append(side, cur);
  document.body.append(el);

  const dx = panel ? 110 : 0;
  const cam = (i: number, s: number) => `translate(${w / 2 + (s < 1 ? dx : 0) - (i * (w + gap) + w / 2) * s}px,${h / 2 - (h / 2) * s}px) scale(${s})`;
  const at = (i: number) => `translateX(${i * (w + gap)}px)`;
  try {
    await Promise.race([target, wait(700)]);
    sel.style.transform = at(a);
    run(sel, [{ opacity: 0 }, { opacity: 1 }], 350);
    if (panel) run(side, [{ transform: "translateX(-110%)" }, { transform: "none" }], 420, "cubic-bezier(.2,.8,.2,1)").catch(() => {});
    await run(world, [{ transform: cam(a, 1) }, { transform: cam(a, small) }], 560);
    if (panel) {
      const r = pages[1].getBoundingClientRect(), x = r.left + 96, y = r.top + r.height * 0.55;
      await run(cur, [{ transform: `translate(${w * 0.56}px,${h * 0.76}px)`, opacity: 0 }, { opacity: 1, offset: 0.25 }, { transform: `translate(${x}px,${y}px)`, opacity: 1 }], 620, "cubic-bezier(.5,0,.15,1)");
      pages[1].classList.add("hover"); await wait(140);
      run(cur, [{ scale: 1 }, { scale: 0.84 }, { scale: 1 }], 170);
      pages[0].classList.remove("on"); pages[1].classList.add("on"); list(B, -1); push(to);
      run(sel, [{ opacity: 1 }, { opacity: 0 }], 90);
      await crossfade(); await wait(160);
      list(B, b); run(sel, [{ opacity: 0 }, { opacity: 1 }], 120); await wait(420);
      run(side, [{ transform: "none" }, { transform: "translateX(-110%)" }], 360, "cubic-bezier(.6,0,.8,.2)"); run(cur, [{ opacity: 1 }, { opacity: 0 }], 180);
      await wait(120);
    } else {
      push(to);
      if (swap) { await crossfade(); await wait(80); }
      else { run(sel, [{ transform: at(a), opacity: 1 }, { transform: at(b), opacity: 1 }], 460); await run(world, [{ transform: cam(a, small) }, { transform: cam(b, small) }], 520); }
    }
    run(sel, [{ transform: at(end), opacity: 1 }, { transform: at(end), opacity: 0 }], 520);
    await run(world, [{ transform: cam(end, small) }, { transform: cam(end, 1) }], 620);
    for (let i = 0; i < 60 && document.documentElement.dataset.path !== to; i++) await wait(50);
    await wait(80);
  } finally { el.remove(); busy = false; }
}
/* fetch the other pages while the browser is idle, so the first move is instant */
export const warm = () => { if (!plain()) (touch() ? STOPS : [...STOPS, ...CASES]).forEach((s) => pageHtml(s.href)); };
