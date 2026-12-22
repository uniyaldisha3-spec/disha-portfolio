/* Each project's colour and headline numbers, shared by the home chapters and the case-study hero. */
export const LOOK: Record<string, { bg: string; dark?: boolean; stats: [string, string][] }> = {
  blu: { bg: "#e4effa", stats: [["10 sec", "a day to check in"], ["51", "screens prototyped"], ["3", "apps, one system"]] },
  saath: { bg: "#efe7da", stats: [["3", "apps for one family"], ["11", "screens prototyped"], ["1", "pause before money moves"]] },
  khwaaish: { bg: "#eceef2", stats: [["17%", "shorter final cart"], ["2", "taps to answer the agent"], ["1", "tap to reorder"]] },
  lumen: { bg: "#14161b", dark: true, stats: [["172", "wireframe variants"], ["8", "rounds of iteration"], ["2 min", "with a doctor, made to count"]] },
};
export const lookOf = (slug: string) => LOOK[slug] ?? { bg: "#f2f2f2", stats: [] as [string, string][] };
