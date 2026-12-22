/* How each case study looks: colours, faces and which sections are set as large rules.
   Text and screens live in content/case/<slug>.json. */
type Stage = { tint: string }; // the colour behind the screen
export type Showcase = {
  faces: Record<string, string>; // section id → who the chapter is for (public/people)
  quotes?: string[]; // who says the two research quotes
  stages: Record<string, Stage>; // by the screen each decision shows
  rules: string[]; // sections whose cards become a list of rules
  tints: string[]; // behind the two research quotes
};
export const showcase: Record<string, Showcase> = {
  blu: {
    tints: ["#f3d3e6", "#c9f0b2", "#c4e0fa", "#e9e7e1"],
    faces: { "1:1711": "dee", "1:2218": "arjun", "1:2407": "rao" }, quotes: ["dee", "arjun"],
    stages: {
      "1-1737": { tint: "#c9f0b2" },
      "1-1805": { tint: "#e9e7e1" },
      "1-1956": { tint: "#f3d3e6" },
      "1-2120": { tint: "#c4e0fa" },
      "1-2244": { tint: "#c9f0b2" },
      "1-2344": { tint: "#c4e0fa" },
      "1-2435": { tint: "#f3d3e6" },
      "1-2735": { tint: "#c4e0fa" },
    },
    rules: ["1:1694"],
  },
  saath: {
    tints: ["#dcd9fb", "#ffdcc0", "#d5e3ff", "#e9e7e1"],
    faces: { "1:5099": "ramesh", "1:5467": "riya", "1:5757": "neha" }, quotes: ["ramesh", "riya"],
    stages: {
      "1-5125": { tint: "#dcd9fb" },
      "1-5235": { tint: "#e9e7e1" },
      "1-5351": { tint: "#ffdcc0" },
      "1-5407": { tint: "#d5e3ff" },
      "1-5493": { tint: "#ffdcc0" },
      "1-5597": { tint: "#dcd9fb" },
      "1-5697": { tint: "#e9e7e1" },
      "1-5785": { tint: "#d5e3ff" },
    },
    rules: ["1:4958"],
  },
  khwaaish: {
    tints: ["#d9f2e0", "#f3e6cf", "#ffe3cc", "#e6defa"],
    faces: {},
    stages: {
      "1-3880": { tint: "#f3e6cf" },
      "1-4074": { tint: "#e6defa" },
      "1-4197": { tint: "#d9f2e0" },
      "1-4320": { tint: "#ffe3cc" },
    },
    rules: ["1:3491", "1:4065"],
  },
  lumen: {
    tints: ["#d3e0ff", "#e4ded5", "#dbe8f3", "#ffe0c9", "#d3e0ff"],
    faces: { "1:10337": "victor" }, quotes: ["victor", "disha"],
    stages: {},
    rules: ["1:9875"],
  },
};
