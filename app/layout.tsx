import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/geist/400.css";
import "@fontsource/geist/500.css";
import "@fontsource/geist/600.css";
import "@fontsource/geist-mono/400.css";
import "@fontsource/geist-mono/500.css";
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
import "./motion.css";
import "./home.css";
import "./case2.css";
import "./v3.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import MotionLayer from "@/components/MotionLayer";
import Splash from "@/components/Splash";
import { ViewTransition } from "react";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.role}`, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: { title: `${site.name} — ${site.role}`, description: site.description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* decide before the first paint whether the intro plays (once per visit) */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(!sessionStorage.getItem("intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro")}catch(e){}` }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <ViewTransition><main id="main">{children}</main></ViewTransition>
        <Footer />
        <MotionLayer />
        <Splash />
      </body>
    </html>
  );
}
