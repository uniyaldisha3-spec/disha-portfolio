/** The line icons used in the Khwaaish and Saath designs (Lucide, 24 px grid). */
const PATHS = {
  menu: "M4 6h16M4 12h16M4 18h16",
  user: "M7 8a5 5 0 1 0 10 0a5 5 0 1 0-10 0M20 21a8 8 0 0 0-16 0",
  plus: "M5 12h14M12 5v14",
  mic: "M12 19v3M19 10v2a7 7 0 0 1-14 0v-2M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z",
  arrow: "M5 12h14M12 5l7 7-7 7",
  check: "M20 6L9 17l-5-5",
  close: "M18 6L6 18M6 6l12 12",
  clock: "M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M12 6v6l4 2",
  agent: "M12 2.5C13 9 15 11 21.5 12C15 13 13 15 12 21.5C11 15 9 13 2.5 12C9 11 11 9 12 2.5z",
  shield: "M20 13c0 5-3.5 7.500-7.660 8.950a1 1 0 0 1-.670-.010C7.500 20.500 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.500-1.200 6.240-2.720a1.170 1.170 0 0 1 1.520 0C14.510 3.810 17 5 19 5a1 1 0 0 1 1 1z",
  bell: "M10.300 21a2 2 0 0 0 3.400 0M3.300 15.300A1 1 0 0 0 4 17h16a1 1 0 0 0 .700-1.700C19.400 14 18 12.500 18 8A6 6 0 0 0 6 8c0 4.500-1.400 6-2.700 7.300",
  apps: "M4 6.500a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0M15 6.500a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0M4 17.500a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0M15 17.500a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0",
  bill: "M5 2v20l2.500-1.500L10 22l2-1.500L14 22l2.500-1.500L19 22V2l-2.500 1.500L14 2l-2 1.500L10 2 7.500 3.500zM9 8h6M9 12h6M9 16h4",
  doc: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7zM14 2v4a2 2 0 0 0 2 2h4M9 13h6M9 17h6",
  phone: "M13.830 16.570a1 1 0 0 0 1.210-.300l.360-.470A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.800 1.600l-.470.350a1 1 0 0 0-.290 1.230a14 14 0 0 0 6.390 6.390",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 14, w = 2 }: { name: IconName; size?: number; w?: number }) {
  return (
    <svg className="pt-ic" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
