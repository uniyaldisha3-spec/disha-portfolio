/* The inner HTML of another page on this site, for the zoomed-out canvas between pages. */
const cache = new Map<string, Promise<string>>();
export function pageHtml(href: string): Promise<string> {
  let p = cache.get(href);
  if (!p) {
    p = fetch(href).then((r) => r.text()).then((t) => new DOMParser().parseFromString(t, "text/html").querySelector("main")?.innerHTML ?? "").catch(() => "");
    cache.set(href, p);
  }
  return p;
}
