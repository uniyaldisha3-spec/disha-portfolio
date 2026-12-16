import fs from "node:fs";
import path from "node:path";

const PUBLIC = path.join(process.cwd(), "public");
const IMG_EXT = ["webp", "jpg", "jpeg", "png", "gif"];

/** Returns the public URL of the first matching file, or null. */
export function findFile(dir: string, base: string, exts: string[]): string | null {
  for (const ext of exts) {
    const rel = `${dir}/${base}.${ext}`;
    if (fs.existsSync(path.join(PUBLIC, rel))) return `/${rel}`;
  }
  return null;
}

export const sectionImage = (slug: string, index: number) =>
  findFile(`work/${slug}`, String(index + 1).padStart(2, "0"), IMG_EXT);

export const coverMedia = (slug: string) => ({
  video: findFile(`work/${slug}`, "cover", ["mp4", "webm"]),
  image: findFile(`work/${slug}`, "cover", IMG_EXT),
});

export const publicFileExists = (url: string) =>
  !!url && fs.existsSync(path.join(PUBLIC, url.replace(/^\//, "")));

/** Any images dropped into public/sketches are added to the Sketches canvas. */
export function sketchImages(): string[] {
  const dir = path.join(PUBLIC, "sketches");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => [...IMG_EXT, "mp4", "webm"].includes(f.split(".").pop()!.toLowerCase()))
    .sort()
    .map((f) => `/sketches/${f}`);
}
