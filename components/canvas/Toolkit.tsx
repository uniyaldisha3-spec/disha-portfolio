"use client";
/* About: Disha's tools sit in a folder, peeking out. Hover (or tap) and they lift out in an arc
   with their names, like Quentin's toolkit. Logos come from public/tools/<name>.svg|png. */
import { useState } from "react";
import { asset } from "../proto/asset";

export type Tool = { name: string; src: string | null };

export default function Toolkit({ tools }: { tools: Tool[] }) {
  const [open, setOpen] = useState(false);
  const n = tools.length;
  return (
    <button type="button" className={`tk2${open ? " open" : ""}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={`My toolkit: ${tools.map((t) => t.name).join(", ")}`}>
      <span className="tk2-back" />
      <span className="tk2-items">
        {tools.map((t, i) => {
          const off = i - (n - 1) / 2;
          return (
            <span key={t.name} className="tk2-it" style={{ ["--x" as string]: off, ["--d" as string]: `${Math.abs(off) * 40}ms` }}>
              <span className="tk2-lab">{t.name}</span>
              <span className="tk2-ic">
                {t.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={asset(t.src)} alt="" />
                ) : <em>{t.name}</em>}
              </span>
            </span>
          );
        })}
      </span>
      <span className="tk2-front"><b>Toolkit</b><small>{n} items</small></span>
    </button>
  );
}
