// ─────────────────────────────────────────────────────────────
//  EDIT ME — everything personal about the site lives here.
//  Anything still marked TODO is a placeholder to replace.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Disha Uniyal",
  role: "Product Designer",
  // TODO: your current company (or set to "" to hide the line)
  currentCompany: "Open to new roles",
  currentCompanyUrl: "",
  email: "dishauniyal.in@gmail.com",
  // Used for the live clock on the About page (IANA time zone)
  timeZone: "Asia/Kolkata",
  cityLabel: "India",
  flag: "🇮🇳",
  // Put your photo at public/me.jpg (square, at least 400×400)
  photo: "/me.jpg",
  // TODO: your real profile links
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/disha-u-284617274" },
    { label: "Behance", href: "https://www.behance.net/dishauniyal" },
    { label: "Instagram", href: "https://www.instagram.com/_dis.ha._/" },
  ],
  // TODO: link to your resume PDF (e.g. put it at public/resume.pdf and use "/resume.pdf")
  resume: "",
  description:
    "Disha Uniyal is a product designer working across health, fintech, AI shopping and mixed reality — from research to a working prototype.",
  url: "https://www.dishauniyal.in",
};

export const about = {
  heading: "Nice to meet you!",
  // TODO: rewrite in your own words
  paragraphs: [
    "I’m a product designer who takes ideas from research all the way to a working prototype. I’ve designed for health, fintech, AI shopping and mixed reality.",
    "I’m drawn to problems where people are stressed, unsure or short on time. I design for the hardest moment first, keep screens calm, and make sure people always stay in control.",
  ],
  // Your experience. Logos live in public/logos/.
  // Tools shown in the toolkit folder on About
  education: [{ school: "Guru Gobind Singh Indraprastha University (USDI)", course: "UI/UX & Product Design", dates: "2023 – Present" }],
  tools: ["Figma", "Illustrator", "Photoshop", "After Effects", "Rhino"],
  experience: [
    {
      title: "Product Design Intern",
      company: "Khwaaish",
      place: "Internship",
      dates: "Jun – Aug 2026",
      logo: "logos/khwaaish.png",
    },
    {
      title: "Research Intern",
      company: "Ecora Designs",
      place: "Delhi, India",
      dates: "Mar 2025",
      logo: "logos/ecora.png",
    },
  ] as { title: string; company: string; place: string; dates: string; logo?: string }[],
  // Real recommendations only — the section hides itself while this is empty.
  testimonials: [] as { name: string; role: string; photo?: string; quote: string; date: string }[],
  shelf: {
    // TODO: three books you love (title + link)
    books: [
      { title: "Design of the 20th Century", href: "https://www.google.com/search?q=Design+of+the+20th+Century+Taschen+Fiell" },
      { title: "How Design Makes Us Think", href: "https://www.google.com/search?q=How+Design+Makes+Us+Think+Sarah+Hyndman" },
      { title: "Eames", href: "https://www.google.com/search?q=Eames+Gloria+Koenig+Taschen" },
    ],
  },
};
