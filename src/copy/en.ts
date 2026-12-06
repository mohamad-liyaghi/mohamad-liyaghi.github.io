/**
 * Every string a visitor reads, in English. This file is the source: the
 * Copy type is derived from it, so every other language must have exactly
 * these keys or the typecheck fails. Names of products, repositories and
 * technologies stay in Latin script in every language.
 */
type Two = { a: string; b: string };

export const en = {
  name: "Mohamad Liyaghi",
  skip: "Skip to content",

  nav: {
    label: "Main",
    home: "Home",
    work: "Work",
    projects: "Projects",
    articles: "Articles",
    contact: "Contact",
    resume: "Résumé",
  },
  lang: {
    button: (name: string) => `Language: ${name}`,
    menu: "Choose a language",
    footer: "Languages",
  },
  theme: { toLight: "Switch to light theme", toDark: "Switch to dark theme" },

  common: {
    sep: " · ",
    list: (items: string[]) => new Intl.ListFormat("en", { type: "conjunction" }).format(items),
    minRead: (n: string) => `${n} min read`,
    minShort: (n: string) => `${n} min`,
    chapter: (n: string) => `Chapter ${n}`,
    latest: "Latest",
    now: "now",
    range: (from: string, to: string) => `${from} – ${to}`,
    duration: (years: number, months: number) =>
      [years ? `${years} yr${years > 1 ? "s" : ""}` : "", months ? `${months} mo${months > 1 ? "s" : ""}` : ""]
        .filter(Boolean)
        .join(" "),
    remote: "Remote",
    stars: (n: string) => `${n} stars`,
    forks: (n: string) => `${n} forks`,
    source: "Source",
    seeAll: "See all",
    notWritten: "Not written yet",
    copy: "Copy",
    copied: "Copied",
    copiedStatus: "Email address copied",
    breadcrumb: "Breadcrumb",
  },

  hero: {
    pill: { before: "Software Engineer, AI at", org: "Zebracat" },
    title1: "Backend and AI engineer.",
    title2: "Still shipping",
    title2em: "every week",
    title2end: ".",
    sub: {
      before: "I’m ",
      after:
        ". At Zebracat, an AI video product, I work on the backend and the AI features, and I maintain its open-source developer tools. Most weeks I also publish an article about a habit engineers should drop.",
    },
    ctaWork: "See the work",
    ctaArticles: "Read the articles",
    note: (years: string) => `${years} years of Python, some Go`,
    resumePdf: "Résumé (PDF)",
    show: {
      label: "Where to start: what I do, and the work to see first",
      featured: "Featured open source",
      doH: "What I do",
      do: {
        backend: { t: "Backend APIs", d: "Services and APIs in Python and Go, built with Django and FastAPI." },
        ai: { t: "AI features", d: "LLM features that hold up in production, with retrieval, tool calling, structured output and evaluation." },
        data: { t: "Search, jobs and data", d: "PostgreSQL, Redis and Elasticsearch, with Celery running the slow work." },
        ship: { t: "Shipping it", d: "Docker, Kubernetes and CI, with tracing and dashboards to watch it run." },
      },
      stars: (stars: string, repos: string) => `${stars} stars across ${repos} repositories`,
      contrib: (n: string) => `${n} contributions in the last year`,
      latest: "Latest article",
      articles: (n: string) => `${n} articles published`,
      oss: "Open source at work",
      ossH: "Zebracat’s public developer tools, built for coding agents",
      prs: (opened: string, merged: string) => `${opened} pull requests, ${merged} merged`,
    },
  },

  stats: {
    years: "years building software",
    stars: "GitHub stars",
    repos: "public repositories",
    articles: "articles published",
    contributions: "contributions in the last year",
  },

  work: {
    eyebrow: "Work",
    h2: { a: "Five years,", b: "two chapters." } as Two,
    lede: "Three years of client work, then a product company. Both taught me to own a feature from the data model to the deploy.",
    roles: {
      zebracat: {
        role: "Software Engineer, AI",
        org: "Zebracat · AI video generation",
        body: "Zebracat makes AI video generation software. I work on the product’s backend and AI features, and on the web app when a feature needs both ends. I also wrote and maintain its open-source developer tools.",
        chips: ["Backend services and APIs", "AI features", "Web app"],
      },
      freelance: {
        role: "Full-stack developer",
        org: "Freelance · SaaS and consumer web products",
        body: "I built SaaS and consumer web products for clients, mostly Django or FastAPI behind React. I usually took a product from the first commit to production and then stayed to maintain it. Authentication and data storage were mine.",
        chips: [] as string[],
      },
    },
    resume: {
      title: "Résumé",
      sub: "One page, in English and Persian. B.Sc. Computer Science.",
      pdfEn: "English PDF",
      pdfFa: "Persian PDF",
      online: "Read online",
      onlineFa: "Persian, online",
    },
    more: "Work and résumé",
    page: {
      eyebrow: "Work and about",
      h1: { a: "Backend and AI engineer,", b: "five years in." } as Two,
      lede: "I write backends in Python and Go and put AI features into products people use. I also maintain the open-source tools around them. This page is the long version of my résumé.",
      timelineH: "Experience",
      toolsH: { a: "Open source at work.", b: "Four public tools I maintain." } as Two,
      toolsLede: "Zebracat’s developer tools are public on GitHub. I wrote them and I review and release every change.",
      stackH: { a: "Stack.", b: "What I’ve shipped with." } as Two,
      aboutH: { a: "About.", b: "Started with Django, stayed for the hard parts." } as Two,
    },
  },

  oss: {
    eyebrow: "Open source at work",
    h2: { a: "Built for coding agents,", b: "and built with them." } as Two,
    lede: "I wrote and maintain Zebracat’s public developer tools, and agents are their first users. Every CLI command can answer in JSON, both SDKs are generated from the API spec, and the skills plug into four coding agents.",
    proof: {
      releases: (_n: string) => "CLI releases since June 2026",
      prs: (_n: string, merged: string) => `pull requests to the four repos, ${merged} merged`,
      agents: (_n: string) => "coding agents the skills work with",
      ops: (_n: string) => "API operations in each generated SDK",
    },
    tools: {
      cli: {
        summary: "Make, edit, translate and publish videos from a terminal, from CI or from inside a coding agent. Every command can answer in JSON.",
        facts: [
          "--json on every command, with stable exit codes",
          "Scripts and agents never hit a prompt",
          "Installs with curl or npm and checks every download against the release checksums",
        ],
      },
      python: {
        summary: "The official Python SDK, generated from the API’s OpenAPI spec and published on PyPI.",
        facts: ["Generated from the OpenAPI spec, operation for operation", "Published on PyPI as zebracat"],
      },
      node: {
        summary: "The official TypeScript and Node SDK, generated from the same spec and published on npm.",
        facts: ["Generated from the same OpenAPI spec", "Published on npm as @zebracat/sdk", "Released from CI with npm trusted publishing"],
      },
      skills: {
        summary: "Agent skills and MCP server setup, so Claude Code, Cursor, Codex and Gemini CLI can plan a video and then make it.",
        facts: ["Seven skills that plan a video, then make it", "MCP server config, with a server.json for the MCP Registry", "Installs as a Claude Code plugin or a Gemini CLI extension"],
      },
    },
    how: {
      h: "I build with coding agents every day.",
      p: "Agents write the code. I write the spec, the checks and the review, and I decide what ships. I write about how that works, so the habits are public too.",
      upstream: "Upstream: the MCP server, listed where agents look",
      read: "Two articles on how I work",
    },
  },

  projects: {
    eyebrow: "Projects",
    h2: { a: "Things I built", b: "to find out how they work." } as Two,
    lede: "Backends with search, background jobs and tracing, and one instrument you play with your hands. All of it is open source.",
    play: "Play it in the browser",
    details: "How it works",
    all: "All projects",
    more: {
      title: "Everything else is on GitHub.",
      repos: "public repositories",
      stars: "stars",
      followers: "followers",
      first: "first commit",
    },
    items: {
      orchestrator: {
        tagline: "A browser instrument you play with your hands",
        summary:
          "A browser instrument you play with your hands and your mouth. Hand tracking turns finger positions into chords and notes, and your open mouth works like a breath controller. Tracking and audio run on your device and nothing is uploaded.",
        body: [
          "Open the page, press Start and raise your hands. In Chords mode your left hand’s fingers pick the chord and your right hand shapes it: higher is louder, and its fingers choose the voicing. In Melody mode your fingertip height picks single notes and your open mouth plays them.",
          "MediaPipe tracks the hands and face and Tone.js makes the sound, both on your device. There is no account, no backend and no analytics, and no video or sound leaves the browser.",
        ],
        features: [
          "52 sampled and synthesized instruments in 11 families",
          "Chords, Melody and theremin-style modes for the second hand",
          "Hold a gesture to mute, switch instrument or start the beat",
          "A live strip shows the key, chord, notes and tempo as you play",
        ],
        shots: ["The Orchestrator start page: “Play music out of thin air”, with a tracked hand choosing a note."],
        diagram: "How Orchestrator works: the camera feeds MediaPipe hand tracking, which picks chords and notes, reads the mouth as breath, and drives Tone.js audio.",
        seo: {
          title: "Orchestrator: play music with your hands in the browser",
          description:
            "A TypeScript browser instrument by Mohamad Liyaghi: MediaPipe hand tracking picks chords and notes, Tone.js plays 52 instruments, all on your device.",
        },
      },
      foodanywhere: {
        tagline: "A food delivery backend with tracing and dashboards",
        summary:
          "A food delivery backend. PostGIS finds restaurants near the customer and Celery runs the slow jobs. The repo also ships with Jaeger tracing and Grafana dashboards for Kubernetes.",
        body: [
          "Vendors register restaurants and manage their menus; customers find restaurants near them, fill a cart and place an order. The app is split into users, active sessions, locations, restaurants, products, carts, orders and transactions.",
          "It runs on Docker and Kubernetes. Node Exporter, Promtail and Loki feed Grafana, and OpenTelemetry traces go to Jaeger, so you can see why a request was slow.",
        ],
        features: [
          "Nearby-restaurant search with PostgreSQL and PostGIS",
          "JWT auth and a record of each user’s active sessions",
          "Celery workers with Redis as broker and cache",
          "Grafana, Loki and Jaeger set up for the Kubernetes cluster",
        ],
        shots: [
          "The Node Exporter dashboard in Grafana: CPU, memory, network and disk panels for the cluster.",
          "OpenTelemetry request metrics for FoodAnywhere, graphed in Grafana.",
          "A Jaeger trace of one FoodAnywhere request across its spans.",
          "Application logs collected by Loki and searched in Grafana.",
        ],
        diagram: "FoodAnywhere architecture: clients call a Django API backed by PostGIS, Celery with Redis, and Grafana and Jaeger for monitoring.",
        seo: {
          title: "FoodAnywhere: Django food delivery backend with PostGIS",
          description:
            "An open source Django backend by Mohamad Liyaghi: PostGIS nearby search, Celery and Redis, Kubernetes, Grafana, Loki and Jaeger tracing.",
        },
      },
      "fast-commerce": {
        tagline: "A marketplace API in FastAPI",
        summary:
          "A marketplace API where vendors list products and customers order and pay. SQLAlchemy and Alembic handle the data; Celery and Redis run the background work.",
        body: [
          "Users sign up and can apply to become vendors. Approved vendors add products, and customers place orders and pay for them. Each part (auth, users, vendors, products, orders, payments) is its own module.",
          "The backend uses FastAPI with SQLAlchemy and Alembic on PostgreSQL, Celery and Redis for background work, and runs with Docker or Kubernetes. A React frontend sits in the same repository.",
        ],
        features: [
          "Vendor applications with an approval step",
          "Orders and payments as separate modules",
          "Alembic migrations for every schema change",
          "Docker Compose and Kubernetes manifests",
        ],
        shots: [] as string[],
        diagram: "fast-commerce architecture: clients call a FastAPI service backed by PostgreSQL, Redis and Celery workers.",
        seo: {
          title: "fast-commerce: a FastAPI marketplace API in Python",
          description:
            "An open source FastAPI marketplace by Mohamad Liyaghi: vendors, products, orders and payments on PostgreSQL, SQLAlchemy, Celery and Redis.",
        },
      },
      academymaster: {
        tagline: "An academy management API in Django REST",
        summary:
          "An API for running an academy. It handles courses, teachers, enrolments and student activity, and each role gets its own access level. Elasticsearch does the search and Celery the scheduled work.",
        body: [
          "AcademyMaster manages an academic institution’s courses, teachers, enrolments and student activity, with different access levels for admins, teachers and students.",
          "It is built with Django and Django REST Framework on PostgreSQL, with Redis, Celery and Celery beat for scheduled jobs and Elasticsearch for search, all in Docker.",
        ],
        features: [
          "Role-based access for admins, teachers and students",
          "Course search with Elasticsearch",
          "Scheduled jobs with Celery beat",
          "Runs with Docker Compose",
        ],
        shots: [] as string[],
        diagram: "AcademyMaster architecture: clients call a Django REST API backed by PostgreSQL, Elasticsearch and Celery beat.",
        seo: {
          title: "AcademyMaster: a Django REST API for running an academy",
          description:
            "An open source Django REST Framework project by Mohamad Liyaghi: courses, teachers and enrolments, with Elasticsearch search and Celery beat.",
        },
      },
      "tsuna-streaming": {
        tagline: "A streaming backend for video and music",
        summary:
          "A streaming backend for video and music. Channel owners add admins with their own permissions, and premium accounts get higher limits. View and vote counts sit in the cache before they sync to the database.",
        body: [
          "Users create channels, upload videos and music, follow channels, vote and comment. Channel owners can add admins with specific permissions, and premium accounts get more channels and larger uploads.",
          "Views and votes are counted in Redis first and synced to PostgreSQL by Celery on a schedule, so busy content doesn’t hammer the database.",
        ],
        features: [
          "Channel admins with fine-grained permissions",
          "Normal and premium accounts with different limits",
          "View and vote counters in Redis, synced by Celery",
          "Django REST Framework, PostgreSQL and Docker",
        ],
        shots: [] as string[],
        diagram: "Tsuna-Streaming architecture: clients call a Django REST API that counts views in a Redis cache, which Celery syncs to PostgreSQL.",
        seo: {
          title: "Tsuna-Streaming: a Django video and music streaming API",
          description:
            "An open source streaming backend by Mohamad Liyaghi in Django REST: channels, admins, premium accounts, and Redis counters synced by Celery.",
        },
      },
      fastquora: {
        tagline: "A question and answer API in FastAPI",
        summary:
          "A question and answer API. Elasticsearch handles search. Votes go to Redis first and a background task writes them to Postgres.",
        body: [
          "Users ask questions, answer them and vote on answers, and search finds questions by keyword. The code follows the repository pattern, with controllers on top of repositories.",
          "FastAPI runs on PostgreSQL with Elasticsearch for search and Redis for votes. OpenTelemetry sends traces to Jaeger, and GitHub Actions runs the tests on every pull request.",
        ],
        features: [
          "Full-text search over questions with Elasticsearch",
          "Votes buffered in Redis and written to Postgres in the background",
          "Traces in Jaeger through OpenTelemetry",
          "129 tests that run on every pull request",
        ],
        shots: [
          "A Jaeger view of FastQuora request traces.",
          "The FastQuora project layout: routers, controllers and repositories.",
          "The test run: 129 tests passed in 1.47 seconds.",
        ],
        diagram: "FastQuora architecture: clients call a FastAPI service that uses Elasticsearch, Redis and PostgreSQL, with traces in Jaeger.",
        seo: {
          title: "FastQuora: a Q&A API in FastAPI with Elasticsearch",
          description:
            "An open source FastAPI project by Mohamad Liyaghi: questions, answers and votes, Elasticsearch search, Redis, OpenTelemetry and Jaeger.",
        },
      },
    },
    page: {
      eyebrow: "Projects",
      h1: { a: "Open source projects,", b: "built to learn how things work." } as Two,
      lede: "Django and FastAPI backends with search, background jobs, caching and tracing, and one browser instrument. Every one has its code on GitHub.",
      filterLabel: "Filter by stack",
      all: "All",
      kinds: { typescript: "TypeScript", django: "Django", fastapi: "FastAPI" },
      featured: "Featured",
    },
    detail: {
      what: "What it does",
      how: "How it works",
      shots: "Screenshots",
      architecture: "Architecture",
      stack: "Stack",
      repo: "Source on GitHub",
      live: "Open the live demo",
      next: "Next project",
      year: "Year",
      back: "All projects",
    },
  },

  activity: {
    eyebrow: "Activity",
    h2: { a: "A year on GitHub,", b: "one window a day." } as Two,
    total: (n: string) => `${n} contributions`,
    sub: (days: string) => `in the last year, on ${days} of 365 days. From my public GitHub calendar.`,
    label: (from: string, to: string, n: string, days: string) =>
      `My GitHub contribution calendar from ${from} to ${to}: ${n} contributions, active on ${days} days.`,
    tip: (date: string, n: string) => `${date} · ${n}`,
    foot: "One window per day, brighter for busier days.",
    less: "Less",
    more: "More",
    milestones: {
      cli: "zebracat-cli repository created",
      firstArticle: "First “Stop” article",
      orchestrator: "Orchestrator repository created",
      sdks: "Python and Node SDKs go public",
      latestArticle: (n: string) => `Article ${n} published`,
    },
    busiest: (n: string) => `Busiest month: ${n}`,
    upstream: { h: "Pull requests upstream", open: "Open", merged: "Merged", all: "All public pull requests" },
  },

  articles: {
    eyebrow: "Articles",
    h2: { a: "One a week.", b: "Every title starts with" },
    h2em: "Stop",
    h2end: ".",
    lede: (n: string, hours: string) =>
      `${n} articles so far, about ${hours} hours of reading. Each one takes a habit engineers picked up and shows what to do instead.`,
    read: "Read the article",
    seriesH: "The AI Engineering series",
    seriesP: "Since October 2026 I’ve been reading Chip Huyen’s AI Engineering a chapter a week and writing an article for each one.",
    progress: (n: string, total: string) => `${n} of ${total} chapters`,
    reelLabel: "AI Engineering series, newest first",
    earlierH: "Earlier articles",
    all: (n: string) => `All ${n} articles`,
    onMedium: "Medium",
    mediumAll: "Follow on Medium",
    page: {
      eyebrow: "Articles",
      h1: { a: "Articles on AI engineering,", b: "and the habits worth dropping." } as Two,
      lede: "I write on Medium most weeks. Every title starts with “Stop” because each article is about something engineers do by default, and what I’d do instead.",
      filterLabel: "Show",
      filters: { all: "All", series: "AI Engineering series", earlier: "Earlier" },
      chaptersH: "The series, chapter by chapter",
      chaptersLede: "One article per chapter of Chip Huyen’s AI Engineering. Dimmed chapters are not written yet.",
      listH: "Every article",
    },
    detail: {
      readOnMedium: "Read on Medium",
      cta: "The full article is on Medium, free to read.",
      summaryH: "In short",
      published: "Published",
      reading: "Reading time",
      series: "Series",
      seriesName: "AI Engineering",
      prev: "Newer",
      next: "Older",
      moreH: "More articles",
      back: "All articles",
      coverAlt: (title: string) => `Cover of ${title}`,
    },
    /** A short original summary per article, keyed by the Medium id. New articles fall back to their Medium subtitle. */
    summaries: {
      "2341b33a56fd":
        "A refund assistant trained on 10,000 resolved tickets still promises money that never moves. The article is about coverage: finding the cases your data is missing, collecting disagreements before you add more labels, and generating the variation you lack.",
      "6e3a1eddb2f0":
        "Before you fine-tune, read the request that failed. The article works out what the model needs to learn, explains why a model that fits on your GPU can still run out of memory and what LoRA trains, and picks the experiment to run first.",
      "0882a234d209":
        "Connecting an LLM to your documents is only the start. This long guide covers indexing and querying, keyword and semantic search, chunking, reranking and query rewriting. It also shows how tools, planning and memory turn RAG into an agent.",
      "777c617782c9":
        "Better prompts don’t come from magic words. I go through how in-context learning, system prompts and context length behave, and why a clear instruction beats a clever trick. It also covers prompts in production: how to version them, test them and defend them.",
      "136ffd1dffec":
        "The top model on a leaderboard can still be the wrong one for your product. The article builds an evaluation funnel that checks factuality, safety, instruction following, cost and latency, and covers when to use an API, open weights or your own hosting.",
      "29408c043349":
        "Perplexity, pass@k, similarity scores, AI judges and pairwise rankings each measure something different. For each one I explain what it tells you and where it misleads you. The polished answer is not always the correct one.",
      "d23b7bad6bf6":
        "Same prompt, different answer. Training data, model size, post-training and sampling decide what an LLM writes. The article explains each of them, and what temperature, top-k and top-p change.",
      "21b200d65fec":
        "A demo that answers ten questions is not a product. It shows how foundation models, evaluation, prompts, RAG, fine-tuning and infrastructure fit together, and why the last 10% is most of the work.",
      fe52fd14ed22:
        "Workers used to be scripts in front of a server. With bindings and service bindings, Cloudflare is now a platform you can build a whole application on. The article also covers when running at the edge makes things slower, and has a checklist to run before production.",
      f95653b9c3ff:
        "Engineers can read revenue the way they read any other system. More features don’t mean more money. The article shows where activation and errors appear in the numbers and picks four metrics to keep in view.",
      "9fb50db04d74":
        "When coding agents write most of the code, the engineer’s job moves to review, direction and judgment. A short piece on not becoming the slowest step in your own team.",
      "4f65530837b7":
        "Fifteen habits for working with coding agents as an engineer and not a spectator. They cover giving context, setting limits, checking the output and keeping the codebase yours.",
      "3891150cbc97":
        "An open model is not a step down by default. The article explains how model routing works and when a smaller open model is the right call, so that each request goes to a model that fits it.",
      c7a5240723cb:
        "Embeddings place text in a vector space. They don’t understand it. The article explains what similarity measures and why it fails in predictable ways, so you can use vector search without trusting it blindly.",
    },
  },

  stack: {
    eyebrow: "Stack",
    h2: { a: "The stack", b: "I’ve shipped with." } as Two,
    groups: { languages: "Languages", backend: "Backend", ai: "AI", data: "Data", infra: "Infrastructure", frontend: "Frontend" },
  },

  about: {
    eyebrow: "About",
    h2: { a: "Started with Django.", b: "Stayed for the hard parts." } as Two,
    bio: {
      a: "I started with Django, freelanced for three years, and joined Zebracat in 2024. ",
      b: "I’ve written Python for five years, mostly Django and FastAPI services with background jobs, search, and enough tracing to find out why something broke. Some Go too.",
    },
    nowLabel: "Now",
    now: "Reading Chip Huyen’s AI Engineering, a chapter a week, and writing an article for each one.",
    facts: [
      { b: "B.Sc. Computer Science", s: "Education" },
      { b: "Persian, English", s: "Spoken languages" },
      { b: "Python, Go, TypeScript", s: "Written languages" },
    ],
    portraitAlt: "Portrait of Mohamad Liyaghi",
    caption: "Software engineer · Backend and AI",
  },

  contact: {
    eyebrow: "Contact",
    h2: { a: "Email is the best way", b: "to reach me." } as Two,
    socials: { github: "GitHub", linkedin: "LinkedIn", medium: "Medium", telegram: "Telegram" },
    page: {
      h1: { a: "Get in touch.", b: "Email is the best way." } as Two,
      lede: "If you have a question about something I built or wrote, or work you think I’d be right for, send an email. I read everything and usually reply within a few days.",
      elsewhereH: "Elsewhere",
      cvH: "Résumé",
      cvP: "One page, in English and Persian, as PDF or a web page.",
    },
  },

  footer: {
    rights: (year: string) => `© ${year} Mohamad Liyaghi`,
    synced: (date: string) => `Articles synced from Medium on ${date}`,
    build: (sha: string) => `Build ${sha}`,
    source: "Source",
    pages: "Pages",
  },

  notFound: {
    eyebrow: "404",
    h1: "This page isn’t here.",
    body: "It may have moved, or the link was wrong. These are the places that exist:",
    home: "Go to the home page",
  },

  seo: {
    home: {
      title: "Mohamad Liyaghi · Backend and AI Engineer (Python, Go)",
      description:
        "Mohamad Liyaghi, backend and AI engineer at Zebracat. Python, Go, Django, FastAPI and LLM work, open source projects and a new article most weeks.",
    },
    work: {
      title: "Work and résumé · Mohamad Liyaghi, backend engineer",
      description:
        "Five years of backend work, mostly in Python: AI features at Zebracat, its open-source CLI and SDKs, and three years of Django and FastAPI client work.",
    },
    projects: {
      title: "Open source Django and FastAPI projects · Mohamad Liyaghi",
      description:
        "Backends I built in the open with Django, FastAPI, PostGIS, Elasticsearch and Celery, plus Orchestrator, a browser instrument played with your hands.",
    },
    articles: {
      title: "Articles on AI engineering and LLMs · Mohamad Liyaghi",
      description:
        "Weekly articles by Mohammad Liyaghi on AI engineering, LLM evaluation, RAG, prompts and fine-tuning, and the habits backend engineers should drop.",
    },
    contact: {
      title: "Contact Mohamad Liyaghi · Backend and AI engineer",
      description:
        "Email is the fastest way to reach Mohamad Liyaghi about backend, Python, Go or AI engineering work. He is also on GitHub, LinkedIn, Medium and Telegram.",
    },
    notFound: { title: "Page not found · Mohamad Liyaghi" },
    /** Article pages: the title gets this suffix when it fits in 60 characters. */
    articleSuffix: " · Mohamad Liyaghi",
    articleDescription: (summary: string) => summary,
    ogImageAlt: "Mohamad Liyaghi, backend and AI engineer: the headline beside three windows of his work.",
    jobTitle: "Software Engineer, AI",
    personDescription: "Backend and AI engineer working in Python and Go. Software Engineer, AI at Zebracat.",
  },
};

export type Copy = typeof en;
