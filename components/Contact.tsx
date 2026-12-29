"use client";
/* The Contact page (/contact, "Contact me" in the dock).
   There is no server behind the site, so Send opens the visitor's own email app with the note filled in. */
import { useState } from "react";
import { site } from "@/content/site";
import { asset } from "./proto/asset";
import { useClock } from "./HeroObjects";
import Sel from "./Sel";

const ABOUT = ["A role", "A project", "Just saying hi"];

export default function Contact() {
  const { label } = useClock();
  const [about, setAbout] = useState(ABOUT[0]), [name, setName] = useState(""), [note, setNote] = useState("");
  const [sent, setSent] = useState(false), [copied, setCopied] = useState<"" | "yes" | "no">("");
  const first = site.name.split(" ")[0];

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = name.trim() ? `${about}, from ${name.trim()}` : about, body = `${note.trim()}${name.trim() ? `\n\n${name.trim()}` : ""}`.replace(/\r?\n/g, "\r\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); setCopied("yes"); } catch { setCopied("no"); }
    setTimeout(() => setCopied(""), 2200);
  };

  return (
    <section className="contact" aria-labelledby="contact-title">
      <div className="contact-text">
        <Sel><h1 id="contact-title">Say hello</h1></Sel>
        <p>Hiring, planning something, or just curious about a project? Write to me here.</p>
        <button type="button" className="contact-copy" onClick={copy}>
          {site.email}
          <span aria-live="polite">{copied === "yes" ? "Copied" : copied === "no" ? "Select it to copy" : "Copy"}</span>
        </button>
      </div>
      <form className="contact-card" onSubmit={send}>
        <div className="contact-to">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <span className="now-face"><img src={asset(site.photo.replace(/^\//, ""))} alt="" /><i className="on" /></span>
          <p><b>To {first}</b><span>{site.city}, {site.country}</span></p>
          <time title={`${first}’s local time`}>{label}</time>
        </div>
        <fieldset><legend className="sr-only">What is it about?</legend>
          {ABOUT.map((a) => <label key={a}><input type="radio" name="about" value={a} checked={a === about} onChange={() => setAbout(a)} /><span>{a}</span></label>)}
        </fieldset>
        <label className="contact-field"><span>Your name</span><input name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label className="contact-field"><span>Message</span><textarea name="message" rows={4} required value={note} onChange={(e) => { setNote(e.target.value); setSent(false); }} /></label>
        <div className="contact-send">
          <small role="status">{sent ? "Your email app should be open. If not, copy my address instead." : "Opens in your email app."}</small>
          <button className="btn hot" type="submit">Send</button>
        </div>
      </form>
    </section>
  );
}
