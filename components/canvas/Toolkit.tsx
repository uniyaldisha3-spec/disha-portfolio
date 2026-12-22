"use client";
/* About: a folder holding the tools Disha works with. Click to open it and fan the tools out. */
import { useState } from "react";

export default function Toolkit({ tools }: { tools: string[] }) {
  const [open, setOpen] = useState(false);
  return (
    <button type="button" className={`tk${open ? " open" : ""}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={`Toolkit: ${tools.join(", ")}`}>
      <span className="tk-back" />
      <span className="tk-cards">
        {tools.map((t, i) => <span key={t} className="tk-card" style={{ ["--i" as string]: i, ["--n" as string]: tools.length }}>{t}</span>)}
      </span>
      <span className="tk-front"><b>Toolkit</b><small>{tools.length} items</small></span>
    </button>
  );
}
