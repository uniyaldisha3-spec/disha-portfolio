"use client";
/* A case-study screen that opens full size on click, so small phone screens and
   dashboards can be read properly. Esc, the close button or a click outside closes it. */
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Props = React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string };

export default function ZoomImg(props: Props) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open]);
  return (
    <>
      <button type="button" className="cb-zoom" onClick={() => setOpen(true)} aria-label={`Expand: ${props.alt}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...props} alt={props.alt} />
        <span className="cb-zoom-hint" aria-hidden>
          <svg viewBox="0 0 16 16" fill="none"><path d="M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5 9 7M2.5 13.5 7 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Click to expand
        </span>
      </button>
      {open &&
        createPortal(
          <div className="lightbox" role="dialog" aria-modal="true" aria-label={props.alt} onClick={() => setOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={props.src} alt={props.alt} onClick={(e) => e.stopPropagation()} />
            <button type="button" className="lightbox-x" onClick={() => setOpen(false)} aria-label="Close">
              <svg viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            </button>
          </div>,
          document.body,
        )}
    </>
  );
}
