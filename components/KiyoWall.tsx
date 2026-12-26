/* Kiyo page: a wall of posts and photos, each column drifting up or down at its own pace.
   Hovering pauses it; reduced-motion users get a still wall. */
export default function KiyoWall({ base, cols }: { base: string; cols: string[][] }) {
  return (
    <div className="ky-wall" aria-label="Kiyo social posts and photos">
      {cols.map((c, i) => (
        <div className={`ky-col${i % 2 ? " down" : ""}`} key={i} style={{ ["--d" as string]: `${44 + i * 9}s` }}>
          <div className="ky-col-track">
            {[...c, ...c].map((s, k) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={k} src={`${base}${s}.webp`} alt={k < c.length ? "" : ""} aria-hidden loading="lazy" decoding="async" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
