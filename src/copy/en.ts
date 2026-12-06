import { RESUME } from "../data/profile";
import type { Copy } from "./types";

export const en: Copy = {
  lang: "en",
  dir: "ltr",
  locale: "en-US",
  ogLocale: "en_US",
  home: "/en/",

  head: {
    title: "Mohamad Liyaghi · Software engineer, weekly essays",
    description:
      "Software engineer at Zebracat. Most weeks I publish an essay about one engineering habit worth dropping. The full list, my open source code and how to reach me.",
    ogImageAlt: "The word Stop in large type beside five essay titles by Mohamad Liyaghi.",
  },

  name: "Mohamad Liyaghi",
  skip: "Skip to content",
  navLabel: "Sections",
  nav: { essays: "Essays", work: "Work", code: "Code", contact: "Contact" },
  otherLang: { text: "فارسی", lang: "fa", href: "/fa/" },
  theme: {
    toDark: { before: "Switch to ", word: "Dark", after: " theme" },
    toLight: { before: "Switch to ", word: "Light", after: " theme" },
  },

  sep: " · ",
  range: (from, to) => `${from} to ${to}`,
  rangeOpen: (from) => `${from} to now`,

  intro: [
    "I’m a software engineer at ",
    "Zebracat",
    ", working on the backend and AI features of an AI video product. Most weeks I also publish an essay about one habit engineers would be better off dropping. Every title starts with the same word.",
  ],

  essays: {
    heading: "Essays",
    stem: "Stop",
    note: (count) => [`${count} essays so far. I publish a new one most weeks on `, "Medium", "."],
    count: (count) => `${count} essays`,
    latest: "Latest",
    minutesLong: (n) => `${n} min read`,
    minutesShort: (n) => `${n} min`,
    all: "All essays on Medium",
  },

  work: {
    heading: "Work",
    roles: {
      zebracat: {
        role: "Software Engineer, AI",
        org: "Zebracat",
        body: "Zebracat makes AI video generation software. I work on the product’s backend and AI features, and on the web app when a feature needs both ends.",
      },
      freelance: {
        role: "Full-stack developer",
        org: "Freelance",
        body: "Client work on SaaS and consumer web products, mostly Django or FastAPI behind React. I usually took a product from the first commit to production and then stayed to maintain it.",
      },
    },
    resume: "Résumé",
    resumeLinks: [
      { text: "English PDF", href: RESUME.pdfEn },
      { text: "Read online", href: RESUME.viewEn },
      { text: "Persian PDF", href: RESUME.pdfFa },
    ],
  },

  code: {
    heading: "Code",
    lede: "Open source, newest first.",
    play: "Play it",
    source: "Source",
    more: "More on GitHub",
    projects: {
      orchestrator:
        "A browser instrument you play with your hands and your mouth. Hand tracking turns finger positions into chords and notes, and your open mouth works like a breath controller. Tracking and audio run on your device and nothing is uploaded.",
      rubika:
        "Takes files of up to 2 GB from a Telegram bot and sends them to everyone who has started your Rubika bot. I built it for people in Iran, so nobody spends VPN traffic downloading a file and uploading it again.",
      survival:
        "Video calls, team chat, file sharing, Git hosting and a container registry that you run on one server inside Iran. It installs from Iranian mirrors, so setup doesn’t depend on services that are blocked.",
      fastquora:
        "A question and answer API. Elasticsearch handles search. Votes go to Redis first and a background task writes them to Postgres.",
      foodanywhere:
        "A food delivery backend. PostGIS finds restaurants near the customer, Celery runs the slow jobs, and the repo ships with Jaeger traces and Grafana dashboards for Kubernetes.",
      fastcommerce:
        "A marketplace API where vendors list products and customers order and pay. SQLAlchemy and Alembic for the data, Celery and Redis for background work.",
    },
  },

  contact: {
    heading: "Contact",
    about:
      "I started with Django, freelanced for three years, and joined Zebracat in 2024. Since October 2026 I’ve been reading Chip Huyen’s AI Engineering a chapter a week and writing an essay for each one. I speak Persian and English.",
    emailLine: "Email is the best way to reach me.",
    copy: "Copy",
    copied: "Copied",
    copiedStatus: "Email address copied",
    socials: { github: "GitHub", linkedin: "LinkedIn", medium: "Medium", telegram: "Telegram" },
    portraitAlt: "Mohamad Liyaghi",
  },

  colophon: {
    rights: (year) => `© ${year} Mohamad Liyaghi`,
    synced: (date) => `Essays synced from Medium on ${date}`,
    build: (sha) => `Build ${sha}`,
    source: "Source",
  },

  notFound: {
    pageTitle: "Page not found · Mohamad Liyaghi",
    title: "Looking for This Page",
    body: "It isn’t here. It may have moved, or the link was wrong.",
    link: "Go to the essays",
  },
};
