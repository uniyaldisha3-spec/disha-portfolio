import type { Metadata } from "next";
import { brands } from "@/content/branding";
import { BrandCard } from "@/components/Branding";

export const metadata: Metadata = { title: "Branding" };

/* Branding projects on their own page (dishauniyal.in/branding), laid out like Works. */
export default function BrandingPage() {
  return (
    <section className="container works-page">
      <header><h1>Branding</h1><p>Identity, packaging and illustration.</p></header>
      <div className="grid">{brands.map((b) => <BrandCard key={b.slug} b={b} />)}</div>
    </section>
  );
}
