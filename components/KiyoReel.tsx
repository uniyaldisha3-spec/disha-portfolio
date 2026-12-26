/* Kiyo page: the social posts drift past in an endless strip; hovering pauses it. */
export default function KiyoReel({ base, n }: { base: string; n: number }) {
  const items = Array.from({ length: n }, (_, i) => i + 1);
  return (
    <div className="ky-reel" aria-label="Social posts">
      <div className="ky-reel-track">
        {[...items, ...items].map((i, k) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={k} src={`${base}post_${i}.webp`} alt={k < n ? `Kiyo social post ${i}` : ""} aria-hidden={k >= n} loading="lazy" decoding="async" />
        ))}
      </div>
    </div>
  );
}
