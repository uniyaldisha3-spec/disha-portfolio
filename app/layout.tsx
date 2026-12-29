import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import "./globals.css";
import "./previews.css";
import "./proto.css";
import "./blu.css";
import "./case.css";
import "./lumen.css";
import "@fontsource-variable/geist";
import "./canvas.css";
import "./phone.css";
import "./contact.css";
import Shell from "@/components/Shell";
import Footer from "@/components/Footer";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.role}`, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: { title: `${site.name} — ${site.role}`, description: site.description, type: "website", url: "/", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${site.name}, ${site.role}` }] },
  twitter: { card: "summary_large_image", title: `${site.name} — ${site.role}`, description: site.description, images: ["/og.jpg"] },
};

/* picks light or dark before the first paint */
const MODE = `try{document.documentElement.dataset.mode=localStorage.getItem("du-mode")||"light"}catch(e){}`;

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-mode="light" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: MODE }} />
        <a className="skip" href="#main">Skip to content</a>
        <main id="main">{children}</main>
        <Footer />
        <Shell />
      </body>
    </html>
  );
}
