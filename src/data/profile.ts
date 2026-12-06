/**
 * Language-neutral facts. Every sentence a person reads lives in src/copy/*.
 * Nothing goes in here that a stranger can't check.
 */
export type Lang = "en" | "fa";

export const PROFILE = {
  email: "liaghimohamad69@gmail.com",
  companyUrl: "https://www.zebracat.ai",
  github: "https://github.com/mohamad-liyaghi",
  linkedin: "https://www.linkedin.com/in/mohamad-liyaghi/",
  medium: "https://medium.com/@el_mohamad",
  mediumFeed: "https://medium.com/feed/@el_mohamad",
  telegram: "https://t.me/El_mohamad",
  repo: "https://github.com/mohamad-liyaghi/mohamad-liyaghi.github.io",
} as const;

export const RESUME = {
  pdfEn: "/Mohamad_Liyaghi_CV.pdf",
  pdfFa: "/Mohamad_Liyaghi_CV_FA.pdf",
  viewEn: "/cv.html",
  viewFa: "/cv-fa.html",
} as const;

export type SocialId = "github" | "linkedin" | "medium" | "telegram";
export const SOCIALS: { id: SocialId; href: string }[] = [
  { id: "github", href: PROFILE.github },
  { id: "linkedin", href: PROFILE.linkedin },
  { id: "medium", href: PROFILE.medium },
  { id: "telegram", href: PROFILE.telegram },
];

export type RoleId = "zebracat" | "freelance";
/** Months as YYYY-MM; `to: null` is the current role. */
export const ROLES: { id: RoleId; href: string | null; from: string; to: string | null }[] = [
  { id: "zebracat", href: PROFILE.companyUrl, from: "2024-09", to: null },
  { id: "freelance", href: null, from: "2021-06", to: "2024-09" },
];

export type ProjectId = "orchestrator" | "rubika" | "survival" | "fastquora" | "foodanywhere" | "fastcommerce";
/**
 * Newest first, by the year the repository was created. Names, years and
 * tech stay in Latin script on both pages. `play` is a path on this site.
 */
export const PROJECTS: { id: ProjectId; name: string; year: string; tech: string; source: string; play?: string }[] = [
  {
    id: "orchestrator",
    name: "Orchestrator",
    year: "2026",
    tech: "TypeScript",
    source: "https://github.com/mohamad-liyaghi/web-orchestrator",
    play: "/web-orchestrator/",
  },
  {
    id: "rubika",
    name: "Telegram to Rubika uploader",
    year: "2026",
    tech: "Go",
    source: "https://github.com/mohamad-liyaghi/telegram-to-rubika-uploader",
  },
  {
    id: "survival",
    name: "Iran Survival Pack",
    year: "2026",
    tech: "Shell, Docker",
    source: "https://github.com/mohamad-liyaghi/iran-survival-pack",
  },
  {
    id: "fastquora",
    name: "FastQuora",
    year: "2024",
    tech: "FastAPI",
    source: "https://github.com/mohamad-liyaghi/FastQuora",
  },
  {
    id: "foodanywhere",
    name: "FoodAnywhere",
    year: "2024",
    tech: "Django",
    source: "https://github.com/mohamad-liyaghi/FoodAnywhere",
  },
  {
    id: "fastcommerce",
    name: "Fast Commerce",
    year: "2023",
    tech: "FastAPI",
    source: "https://github.com/mohamad-liyaghi/fast-commerce",
  },
];
