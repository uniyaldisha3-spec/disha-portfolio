/* Chapter list beside each case study: section id in content/case/<slug>.json → short label */
export const toc: Record<string, [string, string][]> = {
  blu: [["1:1559", "Summary"], ["1:1581", "Problem"], ["1:1596", "Research"], ["1:1629", "System"], ["1:1711", "Mother app"], ["1:2218", "Partner app"], ["1:2407", "Clinician web"], ["1:2986", "Validation"], ["1:3000", "Learnings"]],
  saath: [["1:4803", "Summary"], ["1:4825", "Problem"], ["1:4840", "Research"], ["1:4873", "System"], ["1:4975", "Visual language"], ["1:5099", "Parent app"], ["1:5467", "Child app"], ["1:5757", "Money guide"], ["1:6175", "Validation"], ["1:6189", "Learnings"]],
  khwaaish: [["1:3351", "Context"], ["1:3356", "Problem"], ["1:3392", "Research"], ["1:3410", "Concept"], ["1:3523", "Solution"], ["1:4065", "Best price"], ["1:4311", "Reorder"], ["1:4469", "Impact"], ["1:4506", "Learnings"]],
  "baro-masa": [["bm-identity", "Identity"], ["bm-box", "Gift box"], ["bm-labels", "Labels"], ["bm-structure", "Structure"], ["bm-unboxing", "Unboxing"], ["bm-bottle", "Bottle"], ["bm-details", "Details"], ["bm-range", "Range"]],
  kiyo: [["ky-tin", "Tin"], ["ky-identity", "Identity"], ["ky-colour", "Colour"], ["ky-refill", "Refill"], ["ky-flavours", "Flavours"], ["ky-gift", "Gift box"], ["ky-samples", "Samples"], ["ky-social", "Social"]],
  lumen: [["1:9715", "Summary"], ["1:9738", "Problem"], ["1:9751", "Research"], ["1:9784", "System"], ["1:10307", "Headset"], ["1:10337", "Explainer"], ["1:10838", "Doctor’s tablet"], ["1:10968", "Reception"], ["1:11090", "Validation"], ["1:11104", "Learnings"]],
};
/* "Built with" row at the end of each case study */
export const builtWith: Record<string, string[]> = { blu: ["Figma"], saath: ["Figma"], khwaaish: ["Figma"], lumen: ["Figma", "Meta Horizon", "Meta Quest 2"], "baro-masa": ["Illustrator"], kiyo: ["Figma"] };
