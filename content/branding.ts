// ─────────────────────────────────────────────────────────────
//  Branding projects. They sit in their own "Branding" section under
//  Selected work (not in the animated card fan).
//  Each one has its own page in app/work/<slug>/page.tsx and its media in
//  public/work/<slug>/ (cover.mp4 / cover.webp for the card).
// ─────────────────────────────────────────────────────────────

export type Brand = {
  slug: string;
  name: string;
  category: string;
  headline: string;
};

export const brands: Brand[] = [
  {
    slug: "baro-masa",
    name: "Baro Masa",
    category: "Rum identity & packaging",
    headline: "Identity, packaging and illustration for a sugarcane rum in three regional editions.",
  },
  {
    slug: "kiyo",
    name: "Kiyo",
    category: "Oolong tea identity & packaging",
    headline: "Identity and packaging for a modern oolong tea brand in six floral flavours.",
  },
];

export const getBrand = (slug: string) => brands.find((b) => b.slug === slug);
