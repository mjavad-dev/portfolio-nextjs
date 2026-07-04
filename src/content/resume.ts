/**
 * Single source of truth for all site content.
 * Everything here comes from the provided resume.
 */

export type Role = {
  title: string;
  org: string;
  location: string;
  period: { from: string; to: string | "ongoing" };
  stack: string[];
  highlights: string[];
  url?: string;
};

export type Cert = {
  name: string;
  issuer: string;
  url: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type Link = {
  label: string;
  href: string;
  display: string;
};

export const site = {
  // change this to your real domain when deploying
  domain: "mjrezaei.dev",
  version: "v1.00",
  build: "001",
  /** city for the status bar */
  city: "Tehran",
  /** ISO timezone for live clock */
  timezone: "Asia/Tehran",
  /** when the site content was last refreshed */
  updatedAt: "Apr 2026",
} as const;

export const person = {
  fullName: "Mohammad Javad Rezaei",
  /** how the name is set in the hero — last word renders italic in serif */
  display: { first: "Mohammad Javad", last: "Rezaei" },
  /** short descriptor for the hero block */
  descriptor: "tech enthusiast",
  /** when the professional journey started — used to compute years */
  careerStart: "2022-03-01",
  availability: "available for work",
  currentLocation: "Tehran, Iran",
  /**
   * Multi-line hero subtitle in the same monospace style as the screenshot.
   * Built strictly from resume data: web · product · security.
   */
  tagline: [
    "tech enthusiast · four years across web,",
    "product, and security. currently in tehran —",
    "freelance, bug bounties, and finishing a law degree.",
  ],
  bio: [
    {
      text: "I'm a self-taught developer who's been quietly *building, breaking, and fixing things* on the web for about **four years** — starting in HTML, CSS, and JavaScript with a soft spot for clean front-ends, then drifting into PHP, Python, and SQL when the data started asking interesting questions.",
    },
    {
      text: "These days I split time between **bug bounty work** on HackerOne and Bugcrowd, working through Yashar Shahinzadeh's OWASP course, and finishing an integrated master's in International Law at Imam Sadiq University. Before that, I spent three years freelancing on web projects end-to-end and did a Product Management bootcamp at Quera — writing PRDs, defining MVPs, and learning to argue for things with **data instead of vibes**.",
    },
    {
      text: "I like atomic design, sensible commits, and shipping the smallest thing that actually solves the problem.",
    },
  ],
} as const;

export const links: Link[] = [
  {
    label: "email",
    href: "mailto:mjrezaei.contact@gmail.com",
    display: "mjrezaei.contact@gmail.com",
  },
  {
    label: "phone",
    href: "tel:+989120651233",
    display: "+98 912 065 1233",
  },
  {
    label: "quera",
    href: "https://quera.org/certificate/Efh7q5c",
    display: "quera.org/Efh7q5c",
  },
];

export const experience: Role[] = [
  {
    title: "Bug Bounty Hunter",
    org: "HackerOne · Bugcrowd",
    location: "Remote",
    period: { from: "2024", to: "ongoing" },
    stack: ["OWASP", "Web Pentesting", "Burp"],
    highlights: [
      "Active in public and private bug bounty programs.",
      "Working through Yashar Shahinzadeh's OWASP web security course.",
    ],
  },
  {
    title: "Product Management Intern",
    org: "Quera",
    location: "Tehran, Iran",
    period: { from: "Dec 2024", to: "Mar 2025" },
    stack: ["PRD", "User Stories", "MVP", "Roadmaps"],
    highlights: [
      "Intensive PM bootcamp built around real product scenarios.",
      "Wrote PRDs, defined user stories, prioritized by user and business impact.",
      "Led case studies on market analysis, MVP definition, and roadmap planning.",
    ],
    url: "https://quera.org/certificate/Efh7q5c",
  },
  {
    title: "Freelance Web Designer",
    org: "Self-employed",
    location: "Remote",
    period: { from: "Mar 2022", to: "Dec 2024" },
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "SEO"],
    highlights: [
      "Worked directly with clients to gather requirements and ship web solutions.",
      "Owned end-to-end delivery: scope, build, hand-off.",
      "Iterated on feedback and applied SEO and performance basics.",
    ],
  },
];

export const education = [
  {
    degree: "Integrated Master's, International Law",
    school: "Imam Sadiq University",
    period: { from: "Sep 2020", to: "Sep 2027" },
  },
] as const;

export const skills: SkillGroup[] = [
  {
    label: "web",
    items: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Python", "Git"],
  },
  {
    label: "craft",
    items: [
      "Responsive Design",
      "UI/UX Principles",
      "SEO Fundamentals",
      "Atomic Design",
    ],
  },
  {
    label: "product",
    items: [
      "Product Management",
      "PRD",
      "User Stories",
      "MVP Definition",
      "Roadmap Planning",
      "KPI & OKR Tracking",
      "Stakeholder Management",
      "Market Research",
      "Go-To-Market",
    ],
  },
  {
    label: "data",
    items: ["SQL", "Metabase", "Data-Driven Decisions"],
  },
  {
    label: "security",
    items: ["Bug Bounty", "OWASP Top 10", "Web Pentesting"],
  },
];

export const certifications: Cert[] = [
  {
    name: "Front-End Development",
    issuer: "Quera",
    url: "https://quera.org/certificate/yplKh1h",
  },
  {
    name: "PHP Programming",
    issuer: "Quera",
    url: "https://quera.org/certificate/vtRggX4",
  },
  {
    name: "Web Design & Programming",
    issuer: "Quera",
    url: "https://quera.org/media/public/certificate/d5989ee3fcc5491e978ccee81397cbef.p",
  },
  {
    name: "SEO Fundamentals",
    issuer: "Quera",
    url: "https://quera.org/media/public/certificate/b6f07d90610e469ea1a9cc540425ab28.p",
  },
  {
    name: "Product Management",
    issuer: "Quera",
    url: "https://quera.org/certificate/Efh7q5c",
  },
];

/**
 * Compute years of experience from careerStart up to today.
 * Floored to a whole number — no rounding up.
 */
export function yearsOfExperience(now: Date = new Date()): number {
  const start = new Date(person.careerStart);
  const ms = now.getTime() - start.getTime();
  return Math.max(0, Math.floor(ms / (1000 * 60 * 60 * 24 * 365.25)));
}

/** Format the live status-bar time in the configured city's timezone. */
export function formatCityTime(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: site.timezone,
  }).format(date);
}
