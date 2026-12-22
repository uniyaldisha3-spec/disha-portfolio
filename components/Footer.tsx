"use client";
import { useState } from "react";
import { site } from "@/content/site";
import Silk from "./Silk";

/* Every page ends on the same dark stage as the home intro: one big line and a way to reach me. */
export default function Footer() {
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard?.writeText(site.email); setCopied(true); setTimeout(() => setCopied(false), 1600); };
  return (
    <footer className="ft">
      <div className="ft-stage">
        <Silk />
        <div className="stage-dots" aria-hidden />
        <div className="ft-in">
          <p className="sec-eye light">Say hello</p>
          <p className="ft-big serif">Let’s design something<br />people can lean on.</p>
          <div className="ft-row">
            <a className="ft-mail" href={`mailto:${site.email}`}>{site.email}</a>
            <button type="button" className="ft-copy" onClick={copy}>{copied ? "Copied" : "Copy email"}</button>
          </div>
        </div>
        <div className="ft-base">
          <nav aria-label="Social">
            {site.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label} ↗</a>)}
          </nav>
          <p>© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
