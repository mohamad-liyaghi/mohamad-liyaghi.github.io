/**
 * The open source projects on the site, strongest first. Numbers are from the
 * GitHub API on 2026-12-06. Words about each one live in src/copy/<lang>.ts
 * under projects.items[slug].
 */
import type { IconName } from "../components/icons";

export type Shot = { src: string; wide?: string };
/** A box-and-arrow drawing of the architecture, from the project's README. */
export type Diagram = {
  nodes: { id: string; label: string; x: number; y: number; core?: boolean }[];
  edges: string[];
  note: string;
};

export type Project = {
  slug: string;
  name: string;
  repo: string;
  live?: string;
  year: string;
  stars: number;
  forks: number;
  /** Used by the stack filter on the projects index. */
  kind: "typescript" | "django" | "fastapi";
  stack: { name: string; icon: IconName | null }[];
  shots: Shot[];
  diagram?: Diagram;
};

const n = (id: string, label: string, x: number, y: number, core = false) => ({ id, label, x, y, core });

export const PROJECTS: Project[] = [
  {
    slug: "orchestrator",
    name: "Orchestrator",
    repo: "https://github.com/mohamad-liyaghi/web-orchestrator",
    live: "/web-orchestrator/",
    year: "2026",
    stars: 1,
    forks: 0,
    kind: "typescript",
    stack: [
      { name: "TypeScript", icon: "s-typescript" },
      { name: "MediaPipe", icon: "i-hand" },
      { name: "Tone.js", icon: "i-play" },
      { name: "On-device", icon: "i-shield-check" },
    ],
    shots: [{ src: "/media/orchestrator-1440.webp", wide: "/media/orchestrator-800.webp" }],
    diagram: {
      nodes: [n("cam", "Camera", 26, 110), n("track", "MediaPipe", 218, 110, true), n("notes", "Chords, notes", 410, 34), n("mouth", "Mouth = breath", 410, 110), n("audio", "Tone.js audio", 410, 186)],
      edges: ["M150 130 H211", "M342 130 H376 V54 H403", "M342 130 H403", "M342 130 H376 V206 H403"],
      note: "Runs on your device · nothing is uploaded",
    },
  },
  {
    slug: "foodanywhere",
    name: "FoodAnywhere",
    repo: "https://github.com/mohamad-liyaghi/FoodAnywhere",
    year: "2024",
    stars: 40,
    forks: 3,
    kind: "django",
    stack: [
      { name: "Django", icon: "s-django" },
      { name: "PostGIS", icon: "s-postgresql" },
      { name: "Celery", icon: "s-celery" },
      { name: "Redis", icon: "s-redis" },
      { name: "Kubernetes", icon: "s-kubernetes" },
      { name: "Grafana", icon: "s-grafana" },
      { name: "OpenTelemetry", icon: "s-opentelemetry" },
    ],
    shots: [
      { src: "/media/foodanywhere-grafana-1400.webp", wide: "/media/foodanywhere-grafana-800.webp" },
      { src: "/media/foodanywhere-metrics-1400.webp", wide: "/media/foodanywhere-metrics-800.webp" },
      { src: "/media/foodanywhere-jaeger-1400.webp", wide: "/media/foodanywhere-jaeger-800.webp" },
      { src: "/media/foodanywhere-loki-1400.webp", wide: "/media/foodanywhere-loki-800.webp" },
    ],
    diagram: {
      nodes: [n("c", "Client", 26, 110), n("api", "Django API", 218, 110, true), n("db", "PostGIS", 410, 34), n("q", "Celery + Redis", 410, 110), n("obs", "Grafana, Jaeger", 410, 186)],
      edges: ["M150 130 H211", "M342 130 H376 V54 H403", "M342 130 H403", "M342 130 H376 V206 H403"],
      note: "Users · Locations · Restaurants · Carts · Orders",
    },
  },
  {
    slug: "fast-commerce",
    name: "fast-commerce",
    repo: "https://github.com/mohamad-liyaghi/fast-commerce",
    year: "2023",
    stars: 22,
    forks: 2,
    kind: "fastapi",
    stack: [
      { name: "FastAPI", icon: "s-fastapi" },
      { name: "SQLAlchemy", icon: "s-sqlalchemy" },
      { name: "PostgreSQL", icon: "s-postgresql" },
      { name: "Celery", icon: "s-celery" },
      { name: "Redis", icon: "s-redis" },
      { name: "Kubernetes", icon: "s-kubernetes" },
    ],
    shots: [],
    diagram: {
      nodes: [n("c", "Client", 26, 110), n("api", "FastAPI", 218, 110, true), n("db", "PostgreSQL", 410, 34), n("r", "Redis", 410, 110), n("w", "Celery", 410, 186)],
      edges: ["M150 130 H211", "M342 130 H376 V54 H403", "M342 130 H403", "M342 130 H376 V206 H403", "M472 186 V157"],
      note: "Auth · Vendors · Products · Orders · Payments",
    },
  },
  {
    slug: "academymaster",
    name: "AcademyMaster",
    repo: "https://github.com/mohamad-liyaghi/AcademyMaster",
    year: "2023",
    stars: 21,
    forks: 2,
    kind: "django",
    stack: [
      { name: "Django REST", icon: "s-django" },
      { name: "PostgreSQL", icon: "s-postgresql" },
      { name: "Elasticsearch", icon: "s-elasticsearch" },
      { name: "Celery", icon: "s-celery" },
      { name: "Redis", icon: "s-redis" },
      { name: "Docker", icon: "s-docker" },
    ],
    shots: [],
    diagram: {
      nodes: [n("c", "Client", 26, 110), n("api", "DRF API", 218, 110, true), n("db", "PostgreSQL", 410, 34), n("es", "Elasticsearch", 410, 110), n("b", "Celery beat", 410, 186)],
      edges: ["M150 130 H211", "M342 130 H376 V54 H403", "M342 130 H403", "M342 130 H376 V206 H403"],
      note: "Courses · Teachers · Enrolments · Activities",
    },
  },
  {
    slug: "tsuna-streaming",
    name: "Tsuna-Streaming",
    repo: "https://github.com/mohamad-liyaghi/Tsuna-Streaming",
    year: "2023",
    stars: 16,
    forks: 0,
    kind: "django",
    stack: [
      { name: "Django REST", icon: "s-django" },
      { name: "PostgreSQL", icon: "s-postgresql" },
      { name: "Redis", icon: "s-redis" },
      { name: "Celery", icon: "s-celery" },
      { name: "Docker", icon: "s-docker" },
    ],
    shots: [],
    diagram: {
      nodes: [n("c", "Client", 26, 110), n("api", "DRF API", 154, 110, true), n("r", "Redis cache", 282, 34), n("db", "PostgreSQL", 410, 34), n("w", "Celery", 282, 186)],
      edges: ["M150 130 H147", "M278 130 H280 V54 H275", "M406 54 H403", "M278 130 H280 V206 H275", "M406 206 H408 V54 H403"],
      note: "Channels · Videos · Music · Votes · Comments",
    },
  },
  {
    slug: "fastquora",
    name: "FastQuora",
    repo: "https://github.com/mohamad-liyaghi/FastQuora",
    year: "2024",
    stars: 11,
    forks: 0,
    kind: "fastapi",
    stack: [
      { name: "FastAPI", icon: "s-fastapi" },
      { name: "Elasticsearch", icon: "s-elasticsearch" },
      { name: "Redis", icon: "s-redis" },
      { name: "PostgreSQL", icon: "s-postgresql" },
      { name: "OpenTelemetry", icon: "s-opentelemetry" },
      { name: "GitHub Actions", icon: "s-githubactions" },
    ],
    shots: [
      { src: "/media/fastquora-jaeger-1400.webp" },
      { src: "/media/fastquora-structure.webp" },
      { src: "/media/fastquora-tests.webp" },
    ],
    diagram: {
      nodes: [n("c", "Client", 26, 110), n("api", "FastAPI", 154, 110, true), n("es", "Elasticsearch", 282, 34), n("r", "Redis", 282, 110), n("db", "PostgreSQL", 410, 110), n("j", "Jaeger", 282, 186)],
      edges: ["M150 130 H147", "M278 130 H280 V54 H275", "M278 130 H275", "M406 130 H403", "M278 130 H280 V206 H275"],
      note: "129 tests pass in 1.47 s",
    },
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
