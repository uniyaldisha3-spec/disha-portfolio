/* Six original tile illustrations for the shelf's memory game,
   drawn in a flat, mid-century picture-book style. */
const C = { red: "#d6452f", mustard: "#e7a832", teal: "#2f7a8c", navy: "#1f2a44", cream: "#f5ecdb", green: "#3f8f55", pink: "#ef93ab", sky: "#9fd0e6", brown: "#8a5a3b", white: "#fffaf0" };

export const ART: Record<string, React.ReactNode> = {
  owl: (
    <svg viewBox="0 0 100 100">
      <rect width="100" height="100" rx="14" fill={C.navy} />
      <path d="M50 18c-17 0-28 12-28 30v22c0 9 7 14 28 14s28-5 28-14V48c0-18-11-30-28-30Z" fill={C.mustard} />
      <path d="M22 30l10 8M78 30l-10 8" stroke={C.mustard} strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="50" cy="70" rx="15" ry="12" fill={C.cream} />
      {[[44, 66], [56, 66], [50, 73], [42, 75], [58, 75]].map(([x, y], i) => (
        <path key={i} d={`M${x - 3} ${y}a3 3 0 0 0 6 0`} stroke={C.brown} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      ))}
      <path d="M22 50c-4 10-2 22 8 28 0-10 0-20-8-28ZM78 50c4 10 2 22-8 28 0-10 0-20 8-28Z" fill={C.brown} />
      <circle cx="39" cy="44" r="10" fill={C.white} /><circle cx="61" cy="44" r="10" fill={C.white} />
      <circle cx="40" cy="45" r="5" fill={C.navy} /><circle cx="60" cy="45" r="5" fill={C.navy} />
      <path d="M46 52l4 7 4-7Z" fill={C.red} />
    </svg>
  ),
  butterfly: (
    <svg viewBox="0 0 100 100">
      <rect width="100" height="100" rx="14" fill={C.teal} />
      <path d="M50 50C40 24 18 20 16 34c-2 12 14 18 34 16Z" fill={C.pink} />
      <path d="M50 50c10-26 32-30 34-16 2 12-14 18-34 16Z" fill={C.pink} />
      <path d="M50 52c-14 2-26 10-22 20 4 8 16 2 22-20Z" fill={C.mustard} />
      <path d="M50 52c14 2 26 10 22 20-4 8-16 2-22-20Z" fill={C.mustard} />
      <circle cx="30" cy="36" r="5" fill={C.white} /><circle cx="70" cy="36" r="5" fill={C.white} />
      <circle cx="36" cy="66" r="3" fill={C.red} /><circle cx="64" cy="66" r="3" fill={C.red} />
      <rect x="47" y="34" width="6" height="36" rx="3" fill={C.navy} />
      <path d="M49 34c-3-8-8-10-10-11M51 34c3-8 8-10 10-11" stroke={C.navy} strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  ),
  boat: (
    <svg viewBox="0 0 100 100">
      <rect width="100" height="100" rx="14" fill={C.sky} />
      <path d="M8 20L92 30" stroke={C.navy} strokeWidth="1.5" />
      {[[16, C.red], [32, C.mustard], [48, C.pink], [64, C.green], [80, C.red]].map(([x, f], i) => (
        <path key={i} d={`M${x as number - 6} ${21 + (x as number) * 0.12}l12 1.4-5 10Z`} fill={f as string} />
      ))}
      <path d="M52 30v44" stroke={C.navy} strokeWidth="3" />
      <path d="M54 34l22 34H54Z" fill={C.white} />
      <path d="M50 40L32 68h18Z" fill={C.cream} />
      <path d="M22 72h60l-8 12H30Z" fill={C.red} />
      <path d="M8 88c8-4 14 4 22 0s14 4 22 0 14 4 22 0 14 4 18 0V100H8Z" fill={C.teal} />
    </svg>
  ),
  strawberry: (
    <svg viewBox="0 0 100 100">
      <rect width="100" height="100" rx="14" fill={C.navy} />
      <path d="M50 30c-20 0-28 12-26 24 2 14 14 28 26 30 12-2 24-16 26-30 2-12-6-24-26-24Z" fill={C.red} />
      <path d="M38 28l12 8 12-8-4 10 10 2-14 4-4-4-4 4-14-4 10-2Z" fill={C.green} />
      <path d="M50 22v10" stroke={C.green} strokeWidth="3" strokeLinecap="round" />
      {[[40, 48], [56, 46], [48, 58], [36, 62], [62, 60], [44, 72], [56, 72]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="1.8" ry="2.8" fill={C.mustard} />
      ))}
    </svg>
  ),
  tree: (
    <svg viewBox="0 0 100 100">
      <rect width="100" height="100" rx="14" fill={C.cream} />
      <circle cx="78" cy="22" r="9" fill={C.mustard} />
      <path d="M50 14L28 46h10L24 66h12L22 82h56L64 66h12L62 46h10Z" fill={C.green} />
      <rect x="45" y="82" width="10" height="10" fill={C.brown} />
      {[[44, 40, C.red], [58, 56, C.pink], [40, 70, C.mustard], [60, 74, C.red]].map(([x, y, f], i) => (
        <circle key={i} cx={x as number} cy={y as number} r="3" fill={f as string} />
      ))}
    </svg>
  ),
  ball: (
    <svg viewBox="0 0 100 100">
      <rect width="100" height="100" rx="14" fill={C.red} />
      <circle cx="50" cy="52" r="30" fill={C.white} />
      <path d="M50 22a30 30 0 0 1 28 20C66 38 56 30 50 22Z" fill={C.teal} />
      <path d="M22 44a30 30 0 0 1 28-22c-6 8-16 16-28 22Z" fill={C.mustard} />
      <path d="M26 70a30 30 0 0 1-6-22c10 6 22 8 30 4-6 8-14 14-24 18Z" fill={C.navy} />
      <path d="M78 66a30 30 0 0 1-22 16c-2-10 2-20 10-28 6 2 10 6 12 12Z" fill={C.pink} />
      <circle cx="50" cy="52" r="6" fill={C.mustard} />
      <circle cx="50" cy="52" r="30" fill="none" stroke={C.navy} strokeOpacity=".15" strokeWidth="2" />
    </svg>
  ),
};
export const ART_KEYS = Object.keys(ART);
