/**
 * Language-neutral facts. Every sentence a person reads lives in src/copy/*.
 * Nothing goes in here that a stranger can't check on GitHub, Medium or the
 * résumé.
 */
import type { IconName } from "../components/icons";

export const PROFILE = {
  name: "Mohamad Liyaghi",
  email: "liaghimohamad69@gmail.com",
  company: "Zebracat",
  companyUrl: "https://www.zebracat.ai",
  github: "https://github.com/mohamad-liyaghi",
  githubLogin: "mohamad-liyaghi",
  linkedin: "https://www.linkedin.com/in/mohamad-liyaghi/",
  medium: "https://medium.com/@el_mohamad",
  mediumFeed: "https://medium.com/feed/@el_mohamad",
  telegram: "https://t.me/El_mohamad",
  repo: "https://github.com/mohamad-liyaghi/mohamad-liyaghi.github.io",
  zebracatOrg: "https://github.com/zebracatai",
  /** First year of paid work, for "years building software". */
  since: 2021,
} as const;

export const RESUME = {
  pdfEn: "/Mohamad_Liyaghi_CV.pdf",
  pdfFa: "/Mohamad_Liyaghi_CV_FA.pdf",
  viewEn: "/cv.html",
  viewFa: "/cv-fa.html",
} as const;

export type SocialId = "github" | "linkedin" | "medium" | "telegram";
export const SOCIALS: { id: SocialId; href: string; handle: string; icon: IconName }[] = [
  { id: "github", href: PROFILE.github, handle: "mohamad-liyaghi", icon: "s-github" },
  { id: "linkedin", href: PROFILE.linkedin, handle: "in/mohamad-liyaghi", icon: "s-linkedin" },
  { id: "medium", href: PROFILE.medium, handle: "@el_mohamad", icon: "s-medium" },
  { id: "telegram", href: PROFILE.telegram, handle: "@El_mohamad", icon: "s-telegram" },
];

export type RoleId = "zebracat" | "freelance";
/** Months as YYYY-MM; `to: null` is the current role. */
export const ROLES: { id: RoleId; from: string; to: string | null; stack: { name: string; icon: IconName | null }[] }[] = [
  {
    id: "zebracat",
    from: "2024-09",
    to: null,
    stack: [
      { name: "Python", icon: "s-python" },
      { name: "Go", icon: "s-go" },
      { name: "TypeScript", icon: "s-typescript" },
      { name: "FastAPI", icon: "s-fastapi" },
      { name: "PostgreSQL", icon: "s-postgresql" },
      { name: "Docker", icon: "s-docker" },
    ],
  },
  {
    id: "freelance",
    from: "2021-06",
    to: "2024-09",
    stack: [
      { name: "Django", icon: "s-django" },
      { name: "FastAPI", icon: "s-fastapi" },
      { name: "React", icon: "s-react" },
      { name: "PostgreSQL", icon: "s-postgresql" },
      { name: "Docker", icon: "s-docker" },
      { name: "Nginx", icon: "s-nginx" },
    ],
  },
];

export type ToolId = "cli" | "python" | "node" | "skills";
/** Zebracat's public developer tools, which he wrote and maintains. */
export const TOOLS: {
  id: ToolId;
  name: string;
  icon: IconName;
  where: string;
  href: string;
  /** Latest published version (GitHub tags, 2026-12-06). */
  version: string;
  install: string[];
  agents?: string[];
}[] = [
  {
    id: "cli",
    name: "zebracat-cli",
    icon: "s-go",
    where: "Go · GitHub Releases",
    href: "https://github.com/zebracatai/zebracat-cli",
    version: "v0.7.0",
    install: ["curl -fsSL https://cli.zebracat.ai | bash", 'zebracat create "a 20-second video on why cats knock things off tables"'],
  },
  {
    id: "python",
    name: "zebracat-python",
    icon: "s-python",
    where: "Python · PyPI",
    href: "https://github.com/zebracatai/zebracat-python",
    version: "v0.1.0",
    install: ["pip install zebracat"],
  },
  {
    id: "node",
    name: "zebracat-node",
    icon: "s-typescript",
    where: "TypeScript · npm",
    href: "https://github.com/zebracatai/zebracat-node",
    version: "v0.1.1",
    install: ["npm install @zebracat/sdk"],
  },
  {
    id: "skills",
    name: "skills",
    icon: "s-gnubash",
    where: "Agent skills · MCP",
    href: "https://github.com/zebracatai/skills",
    version: "v1.3.1",
    install: [],
    agents: ["Claude Code", "Cursor", "Codex", "Gemini CLI"],
  },
];
/**
 * Public numbers behind the tools (GitHub API, 2026-12-06): pull requests he
 * opened on the four repositories, CLI releases since the first one in June
 * 2026, and the API operations both generated SDKs cover.
 */
export const TOOL_PRS = { opened: 40, merged: 31, cliReleases: 17, sdkOps: 104 } as const;

/** His articles on working with coding agents, by Medium id. */
export const AGENT_ARTICLES = ["4f65530837b7", "9fb50db04d74"] as const;

/** Recent pull requests to other people's projects. */
export const UPSTREAM: { title: string; repo: string; href: string; date: string; state: "open" | "merged" }[] = [
  {
    title: "Add Zebracat remote MCP server",
    repo: "docker/mcp-registry",
    href: "https://github.com/docker/mcp-registry/pull/8295",
    date: "2026-12-05",
    state: "open",
  },
  {
    title: "Add Zebracat",
    repo: "punkpeye/awesome-remote-mcp-servers",
    href: "https://github.com/punkpeye/awesome-remote-mcp-servers/pull/6929",
    date: "2026-12-02",
    state: "open",
  },
];

export type StackGroupId = "languages" | "backend" | "ai" | "data" | "infra" | "frontend";
export const STACK: { id: StackGroupId; icon: IconName; items: { name: string; icon: IconName | null }[] }[] = [
  {
    id: "languages",
    icon: "i-braces",
    items: [
      { name: "Python", icon: "s-python" },
      { name: "Go", icon: "s-go" },
      { name: "TypeScript", icon: "s-typescript" },
      { name: "SQL", icon: null },
      { name: "Bash", icon: "s-gnubash" },
    ],
  },
  {
    id: "backend",
    icon: "i-server",
    items: [
      { name: "Django", icon: "s-django" },
      { name: "Django REST", icon: "s-django" },
      { name: "FastAPI", icon: "s-fastapi" },
      { name: "Celery", icon: "s-celery" },
      { name: "asyncio", icon: null },
      { name: "WebSockets", icon: null },
      { name: "Pytest", icon: "s-pytest" },
    ],
  },
  {
    id: "ai",
    icon: "i-bot",
    items: [
      { name: "LLM APIs", icon: null },
      { name: "Structured output", icon: null },
      { name: "Tool calling", icon: null },
      { name: "RAG", icon: null },
      { name: "Vector search", icon: null },
      { name: "Evaluation", icon: null },
      { name: "MCP", icon: null },
    ],
  },
  {
    id: "data",
    icon: "i-database",
    items: [
      { name: "PostgreSQL", icon: "s-postgresql" },
      { name: "PostGIS", icon: "s-postgresql" },
      { name: "Redis", icon: "s-redis" },
      { name: "Elasticsearch", icon: "s-elasticsearch" },
      { name: "MongoDB", icon: "s-mongodb" },
    ],
  },
  {
    id: "infra",
    icon: "i-cloud",
    items: [
      { name: "Docker", icon: "s-docker" },
      { name: "Kubernetes", icon: "s-kubernetes" },
      { name: "GitHub Actions", icon: "s-githubactions" },
      { name: "AWS", icon: "s-amazonwebservices" },
      { name: "Nginx", icon: "s-nginx" },
      { name: "OpenTelemetry", icon: "s-opentelemetry" },
      { name: "Prometheus", icon: "s-prometheus" },
      { name: "Grafana", icon: "s-grafana" },
      { name: "Sentry", icon: "s-sentry" },
    ],
  },
  {
    id: "frontend",
    icon: "i-layers",
    items: [
      { name: "React", icon: "s-react" },
      { name: "TypeScript", icon: "s-typescript" },
      { name: "Tailwind CSS", icon: "s-tailwindcss" },
    ],
  },
];

export type MilestoneId = "cli" | "firstArticle" | "orchestrator" | "sdks" | "latestArticle";
/** Dates pinned on the contribution wall. The latest article comes from the archive. */
export const MILESTONES: { id: MilestoneId; date: string }[] = [
  { id: "cli", date: "2026-06-25" },
  { id: "firstArticle", date: "2026-07-04" },
  { id: "orchestrator", date: "2026-11-10" },
  { id: "sdks", date: "2026-11-21" },
];
