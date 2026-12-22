// ─────────────────────────────────────────────────────────────
//  Your case studies. Text comes from your Figma file.
//
//  CASE-STUDY BODY: the write-up under the demo lives in content/case/<slug>.json
//  (text, cards, tables and decisions, coded from your Figma file). Screens are
//  in public/work/<slug>/s/. Edit the JSON to change wording.
//  The Overview paragraph on each page comes from the "fallback" text below.
//
//  HOME CARD: put public/work/<slug>/cover.mp4 (a short muted loop) and/or
//  public/work/<slug>/cover.jpg. Without them, a coded preview is shown.
// ─────────────────────────────────────────────────────────────

export type Section = {
  title: string;
  /** Its text is already in the page's Overview, so its image is not repeated. */
  inOverview?: boolean;
  /** Shown only while the section image hasn't been added yet. */
  fallback?: string[];
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  kicker: string;
  headline: string;
  meta: { label: string; value: string }[];
  summary?: { label: string; text: string }[];
  links?: { label: string; href: string }[];
  sections: Section[];
  /** Page background on the case study — match your Figma frame background */
  bg?: string;
  /** Trims the empty side margins of the Figma section images (fraction of width per side). */
  trim?: number;
  /** Shown under the title on the case study, like "Axis Group | 2025" */
  client?: string;
  year?: string;
};

export const projects: Project[] = [
  {
    slug: "blu",
    trim: 0.11,
    client: "Postpartum mental-health support", // TODO: add year: "2025"
    bg: "#fcfcf9",
    name: "Blu",
    category: "Health",
    kicker: "Postpartum mental-health support · iOS & web",
    headline:
      "Designing early detection for postpartum depression that asks a mother for ten seconds a day.",
    meta: [
      { label: "Role", value: "Product designer, end to end" },
      { label: "Platform", value: "iOS app, partner app, clinician web" },
      { label: "Scope", value: "Research, UX strategy, UI, branding, prototyping" },
      { label: "Prototype", value: "51 screens" },
    ],
    summary: [
      { label: "The problem", text: "Postpartum depression is common and treatable, but the signs appear in the weeks between visits, when nobody is watching." },
      { label: "What I designed", text: "One system, three apps. A ten-second check-in for the mother; signals reach her partner and doctor only with her say." },
      { label: "Key decisions", text: "One question, not a form · consent per signal · a safety path that interrupts · a risk-ranked clinician view" },
      { label: "Outcome", text: "A 51-screen prototype, a consent and escalation model, and a measurement plan with a north-star metric and guardrails, ready for a first study with five mothers." },
    ],
    links: [
      { label: "View Figma file & prototype", href: "https://www.figma.com/design/nAB526n0LByD7TVfveHT82/BLU?node-id=3-11304&p=f&t=5rKz2ycrOH1GfRVh-0" },
      { label: "Open coded prototype", href: "/blu-prototype/index.html" },
    ],
    sections: [
      { title: "Where this began", inOverview: true, fallback: [
        "About 1 in 5 new mothers in India lives with postpartum depression, and most are never diagnosed. The tools to detect it exist; the signal just never reaches anyone between visits. I reframed the problem from screening to signal routing and designed Blu around it.",
        "I took it from research to a clickable prototype: 51 screens across an iOS app for mothers, a companion app for partners and a responsive web app for clinicians, plus the brand and design system.",
        "My role: product designer, end to end. Research, UX strategy, UI, branding and prototyping.",
      ] },
      { title: "Summary" },
      { title: "The weeks in between" },
      { title: "The friction" },
      { title: "Research" },
      { title: "One system" },
      { title: "What success meant" },
      { title: "Principles" },
      { title: "Mother app" },
      { title: "Partner app" },
      { title: "Clinician web" },
      { title: "Real-world moments" },
      { title: "Outcomes", fallback: [
        "Blu hasn’t shipped, so these are targets, not results. ≥ 4 check-ins a week at week 4 without extra reminders · ≤ 2 taps to reach Tele MANAS from any screen · 30 days of sharing kept switched on: the trust signal.",
        "Phase 1: usability with five mothers · Phase 2: clinician review of the EPDS and safety flows · Phase 3: a pilot with one clinic, measured against the north star.",
      ] },
      { title: "What this taught me", fallback: [
        "Calm is a design decision. Every time colour got louder in my iterations, the screens felt less trustworthy, so restraint became the rule.",
        "Designing the worst moment first made everything else simpler. Once the 3 am flow worked, the daily flow almost designed itself.",
        "What I’d do differently: bring a perinatal clinician in at the framing stage to pressure-test thresholds, instead of validating the clinician view against published practice alone.",
      ] },
      { title: "Try it live" },
    ],
  },
  {
    slug: "saath",
    trim: 0.11,
    client: "Family money care for NRIs", // TODO: add year: "2025"
    bg: "#fcfcf9",
    name: "Saath",
    category: "Fintech",
    kicker: "Family money care for NRIs · iOS & web",
    headline:
      "Helping NRIs look after their parents’ money in India, without taking it out of their hands.",
    meta: [
      { label: "Role", value: "Product designer, end to end" },
      { label: "Platform", value: "Parent app, child app, guide console" },
      { label: "Scope", value: "Research, UX strategy, UI, prototyping" },
      { label: "Type", value: "Self-initiated concept" },
    ],
    summary: [
      { label: "The problem", text: "Ageing parents in India manage money alone while their NRI children live abroad. Deadlines slip and scams land in the gap between calls." },
      { label: "What I designed", text: "One system, three views. A calm app for the parent; updates reach the child and a Saath money guide only with the parent’s say." },
      { label: "Key decisions", text: "One loud thing per screen · sharing per item · a pause before money moves · a receipt, not an alarm · a risk-ranked guide console" },
      { label: "Outcome", text: "An 11-screen prototype across three apps, a consent and escalation model, and a measurement plan, ready to test with five families." },
    ],
    links: [
      { label: "View Figma prototype", href: "" },
      { label: "Open coded version", href: "" },
    ],
    sections: [
      { title: "Where this began", inOverview: true, fallback: [
        "36% of older parents in India have at least one child who has moved away. Their pension, FDs and insurance keep running in India, while the child who usually sorts them out is a time zone away. Most families find out something went wrong only after a missed renewal or a scam call.",
        "I designed Saath as a new product: an app for the parent, a companion app for the NRI child, and a web console for Saath’s money guides, plus the consent model and a safety path for scam calls.",
        "My role: product designer, end to end. Research, UX strategy, UI and prototyping. A self-initiated concept.",
      ] },
      { title: "Summary" },
      { title: "Between the Sunday calls" },
      { title: "The friction" },
      { title: "Research" },
      { title: "One system" },
      { title: "What success meant" },
      { title: "Principles" },
      { title: "Visual language" },
      { title: "Parent app" },
      { title: "Child app" },
      { title: "Money guide web" },
      { title: "Rest of the flow" },
      { title: "Real-world moments" },
      { title: "Outcomes", fallback: [
        "Saath hasn’t shipped, so these are targets, not results. 0 missed life certificates and renewals across pilot families · ≤ 2 taps to reach “Is this call real?” from any screen · 60 days of sharing kept switched on: the trust signal.",
        "Phase 1: usability with five parent–child pairs · Phase 2: money-guide and compliance review of the consent and scam flows · Phase 3: a pilot with 30 families.",
      ] },
      { title: "What this taught me" },
    ],
  },
  {
    slug: "khwaaish",
    trim: 0.055,
    client: "Agentic grocery cart", // TODO: add year: "2025"
    name: "Khwaaish",
    category: "AI commerce",
    kicker: "Agentic grocery cart · iOS & Android",
    headline: "An AI that shops two apps. A cart you can trust.",
    meta: [
      { label: "Role", value: "Product Designer Intern" },
      { label: "Scope", value: "Cart, checkout, reorder" },
      { label: "Platform", value: "iOS & Android" },
      { label: "Timeline", value: "Jun – Aug 2026" },
    ],
    summary: [
      { label: "Context", text: "Khwaaish is an AI shopping agent. You chat what you need and it searches Zepto and Instamart at once, then builds the cheapest, fastest cart it can — even if that means splitting one order across two apps." },
      { label: "My part", text: "Full ownership of the purchase journey: the questions the agent asks, the cart, the multi-app checkout, price comparison and order history." },
      { label: "Key idea", text: "The cart stops being a list you built and becomes a decision you approve — so the design shows the agent’s reasoning and keeps the human in control." },
      { label: "Outcome", text: "17% shorter final cart than v2 · 2 taps to answer the agent’s questions · 1 tap to rebuild a past order at today’s best prices." },
    ],
    sections: [
      { title: "Hero", inOverview: true },
      { title: "Where this began", inOverview: true, fallback: [
        "Khwaaish is an AI shopping agent. You chat what you need and it searches Zepto and Instamart at once, then builds the cheapest, fastest cart it can, even if that means splitting one order across two apps.",
        "I worked as the Product Designer Intern with full ownership of the purchase journey. The founder gave me complete freedom to shape it.",
      ] },
      { title: "The shift to agent shopping", fallback: [
        "India’s quick-commerce apps are opening up to AI agents. That creates a new kind of shopper: someone who no longer browses one app, but hands their cart to an agent.",
      ] },
      { title: "Friction" },
      { title: "Behaviours" },
      { title: "System concept" },
      { title: "Stakes" },
      { title: "Frame" },
      { title: "Success" },
      { title: "Principles" },
      { title: "Introducing" },
      { title: "Built into the conversation" },
      { title: "Path 1" },
      { title: "Path 2" },
      { title: "Real-world conditions" },
      { title: "What the design changed", fallback: [
        "17% shorter final cart than the v2 design, with the total and checkout always on screen · 2 taps to answer the agent’s follow-up questions, no typing needed · 1 tap to rebuild a past order at today’s best prices.",
      ] },
      { title: "What we’d improve next" },
      { title: "What this project taught me", fallback: [
        "Designing for an agent is designing for delegation. The interface’s main job isn’t helping people find products; it’s helping them check and approve what the agent found. A small line like “₹12 cheaper here” did more for trust than any animation could.",
      ] },
    ],
  },
  {
    slug: "lumen",
    trim: 0.041,
    client: "Mixed-reality diagnosis explainer", // TODO: add year: "2025"
    bg: "#f6f8fa",
    name: "Lumen",
    category: "Mixed reality",
    kicker: "Mixed-reality diagnosis explainer · Meta Quest 2",
    headline:
      "Helping older patients in India understand their diagnosis, in the two minutes they get with a doctor.",
    meta: [
      { label: "Role", value: "Product designer, end to end" },
      { label: "Platform", value: "Meta Quest 2 + tablets" },
      { label: "Scope", value: "Research, spatial UI, design system, WebXR prototype" },
      { label: "Process", value: "172 variants · 8 rounds" },
    ],
    summary: [
      { label: "The problem", text: "Consultations are too short for an older patient to understand their condition. They remember the treatment, not the reason for it." },
      { label: "What I designed", text: "One system in three places: a reception tablet, a 60-second “look inside” in the consult, and a calm explainer chair in the headset." },
      { label: "Key decisions", text: "Whole body, then zoom to the pain · one window, words and body together · the real room stays visible · check understanding before moving on" },
      { label: "Outcome", text: "A coded Quest 2 prototype, 172 wireframe variants across eight rounds, a spatial design system and a plan to test with patients and doctors." },
    ],
    sections: [
      { title: "Where this began", inOverview: true, fallback: [
        "A primary-care visit in India lasts about two minutes. Older patients leave knowing what the treatment is, but not why.",
        "I designed Lumen: the doctor marks the pain and picks the plan on a tablet, and the seated patient sees their own body in their own room through a Meta Quest 2 — the body first, then the pain point, then the treatment, one calm panel at a time.",
        "My role: product designer, end to end. Research, UX strategy, spatial UI, design system and a working WebXR prototype in code.",
      ] },
      { title: "Summary" },
      { title: "Two minutes, then home" },
      { title: "The friction" },
      { title: "Research" },
      { title: "One system" },
      { title: "Information architecture" },
      { title: "What success meant" },
      { title: "Principles" },
      { title: "Designing for the headset" },
      { title: "Explainer chair (headset)" },
      { title: "Doctor’s tablet" },
      { title: "Reception tablet" },
      { title: "Real-world moments" },
      { title: "Outcomes", fallback: [
        "Targets for the first study (5–8 older patients, 2 doctors): ≥ 4 in 5 patients explain their knee problem correctly in a teach-back · ≤ 60 s of added doctor time · 0 sessions stopped for discomfort.",
        "Measured in the coded build: main panel 15° right and 3° below eye level, captions 22° below, all text ≥ 18 px, smallest target 3.8°.",
      ] },
      { title: "What this taught me" },
    ],
  },
  {
    slug: "baro-masa",
    client: "Passion project · redesign",
    bg: "#ffffff",
    name: "Baro Masa",
    category: "Branding",
    kicker: "Rum identity and packaging · three regional editions",
    headline: "Identity, packaging and illustration for a sugarcane rum in three regional editions.",
    meta: [
      { label: "Role", value: "Brand and packaging designer" },
      { label: "Scope", value: "Identity, packaging, illustration" },
      { label: "Type", value: "Passion project, redesign" },
    ],
    sections: [],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
