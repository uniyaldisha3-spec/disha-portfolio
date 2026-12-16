// Converts any .png/.jpg/.jpeg you drop into public/work/** or public/sketches
// into a web-friendly .webp (2000px wide max) and removes the original.
// Usage:  npm run images
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const roots = ["public/work", "public/sketches"];
const exts = new Set([".png", ".jpg", ".jpeg"]);
let count = 0;

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]
  );
}

for (const file of roots.flatMap(walk)) {
  const ext = path.extname(file).toLowerCase();
  if (!exts.has(ext)) continue;
  const out = file.slice(0, -ext.length) + ".webp";
  const width = file.includes("sketches") ? 800 : 2000;
  await sharp(file).resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out + ".tmp");
  fs.renameSync(out + ".tmp", out);
  fs.unlinkSync(file);
  console.log("✓", path.relative(".", out));
  count++;
}
console.log(count ? `Done — ${count} image(s) optimised.` : "Nothing to convert.");
