import type { Copy } from "./en";
import { plural } from "./plural";

const pl = (n: string, one: string, other: string) => plural("de", n, { one, other });

export const de: Copy = {
  name: "Mohamad Liyaghi",
  skip: "Zum Inhalt springen",

  nav: {
    label: "Hauptmenü",
    home: "Start",
    work: "Werdegang",
    projects: "Projekte",
    articles: "Artikel",
    contact: "Kontakt",
    resume: "Lebenslauf",
  },
  lang: {
    button: (name: string) => `Sprache: ${name}`,
    menu: "Sprache wählen",
    footer: "Sprachen",
  },
  theme: { toLight: "Zum hellen Design wechseln", toDark: "Zum dunklen Design wechseln" },

  common: {
    sep: " · ",
    list: (items: string[]) => new Intl.ListFormat("de", { type: "conjunction" }).format(items),
    minRead: (n: string) => `${n} Min. Lesezeit`,
    minShort: (n: string) => `${n} Min.`,
    chapter: (n: string) => `Kapitel ${n}`,
    latest: "Neu",
    now: "heute",
    range: (from: string, to: string) => `${from} – ${to}`,
    duration: (years: number, months: number) =>
      [years ? `${years} J.` : "", months ? `${months} Mon.` : ""].filter(Boolean).join(" "),
    remote: "Remote",
    stars: (n: string) => pl(n, "# Stern", "# Sterne"),
    forks: (n: string) => pl(n, "# Fork", "# Forks"),
    source: "Code",
    seeAll: "Alle ansehen",
    notWritten: "Noch nicht geschrieben",
    copy: "Kopieren",
    copied: "Kopiert",
    copiedStatus: "E-Mail-Adresse kopiert",
    breadcrumb: "Navigationspfad",
  },

  hero: {
    pill: { before: "Software Engineer (KI) bei", org: "Zebracat" },
    title1: "Backend- und KI-Entwickler.",
    title2: "Jede Woche",
    title2em: "etwas Neues",
    title2end: ".",
    sub: {
      before: "Ich bin ",
      after:
        ". Bei Zebracat, einem KI-Videoprodukt, arbeite ich am Backend und an den KI-Funktionen und betreue die Open-Source-Entwicklertools. Fast jede Woche veröffentliche ich außerdem einen Artikel über eine Gewohnheit, die Entwickler ablegen sollten.",
    },
    ctaWork: "Werdegang ansehen",
    ctaArticles: "Artikel lesen",
    note: (years: string) => `${years} Jahre Python, etwas Go`,
    resumePdf: "Lebenslauf (PDF)",
    show: {
      label: "Zum Einstieg: was ich mache und was man sich zuerst ansehen sollte",
      featured: "Open Source im Fokus",
      doH: "Was ich mache",
      do: {
        backend: { t: "Backend-APIs", d: "Services und APIs in Python und Go, gebaut mit Django und FastAPI." },
        ai: { t: "KI-Funktionen", d: "LLM-Funktionen, die auch in Produktion bestehen: Retrieval, Tool Calling, strukturierte Ausgaben und Evaluation." },
        data: { t: "Suche, Jobs und Daten", d: "PostgreSQL, Redis und Elasticsearch, dazu Celery für alles, was länger dauert." },
        ship: { t: "Deployment und Betrieb", d: "Docker, Kubernetes und CI, dazu Tracing und Dashboards, um den Betrieb im Blick zu behalten." },
      },
      stars: (stars: string, repos: string) => `${pl(stars, "# Stern", "# Sterne")} in ${pl(repos, "# Repository", "# Repositorys")}`,
      contrib: (n: string) => `${pl(n, "# Beitrag", "# Beiträge")} im letzten Jahr`,
      latest: "Neuester Artikel",
      articles: (n: string) => `${n} Artikel veröffentlicht`,
      oss: "Open Source bei Zebracat",
      ossH: "Die öffentlichen Entwicklertools von Zebracat, gebaut für Coding-Agents",
      prs: (opened: string, merged: string) => `${pl(opened, "# Pull Request", "# Pull Requests")}, ${merged} gemergt`,
    },
  },

  stats: {
    years: "Jahre Softwareentwicklung",
    stars: "Sterne auf GitHub",
    repos: "öffentliche Repositorys",
    articles: "veröffentlichte Artikel",
    contributions: "Beiträge im letzten Jahr",
  },

  work: {
    eyebrow: "Werdegang",
    h2: { a: "Fünf Jahre,", b: "zwei Kapitel." },
    lede: "Drei Jahre Kundenprojekte, dann ein Produktunternehmen. Beides hat mir beigebracht, ein Feature vom Datenmodell bis zum Deployment selbst zu verantworten.",
    roles: {
      zebracat: {
        role: "Software Engineer (KI)",
        org: "Zebracat · KI-Videogenerierung",
        body: "Zebracat entwickelt Software, die mit KI Videos erstellt. Ich arbeite am Backend und an den KI-Funktionen des Produkts und an der Web-App, wenn ein Feature beide Seiten braucht. Außerdem habe ich die Open-Source-Entwicklertools geschrieben und betreue sie.",
        chips: ["Backend-Services und APIs", "KI-Funktionen", "Web-App"],
      },
      freelance: {
        role: "Full-Stack-Entwickler",
        org: "Freiberuflich · SaaS- und Web-Produkte",
        body: "Für Kunden habe ich SaaS- und Web-Produkte gebaut, meist Django oder FastAPI hinter React. In der Regel habe ich ein Produkt vom ersten Commit bis in die Produktion gebracht und danach weiter gepflegt. Authentifizierung und Datenhaltung lagen bei mir.",
        chips: [],
      },
    },
    resume: {
      title: "Lebenslauf",
      sub: "Eine Seite, auf Englisch und Persisch. B.Sc. Informatik.",
      pdfEn: "PDF auf Englisch",
      pdfFa: "PDF auf Persisch",
      online: "Online lesen",
      onlineFa: "Persisch, online",
    },
    more: "Werdegang und Lebenslauf",
    page: {
      eyebrow: "Werdegang und über mich",
      h1: { a: "Backend- und KI-Entwickler,", b: "seit fünf Jahren." },
      lede: "Ich schreibe Backends in Python und Go und bringe KI-Funktionen in Produkte, die Menschen benutzen. Die Open-Source-Tools drumherum betreue ich auch. Diese Seite ist die ausführliche Fassung meines Lebenslaufs.",
      timelineH: "Berufserfahrung",
      toolsH: { a: "Open Source im Job.", b: "Vier öffentliche Tools, die ich betreue." },
      toolsLede: "Die Entwicklertools von Zebracat sind öffentlich auf GitHub. Ich habe sie geschrieben und prüfe und veröffentliche jede Änderung.",
      stackH: { a: "Stack.", b: "Womit ich arbeite, wenn es ernst wird." },
      aboutH: { a: "Über mich.", b: "Mit Django angefangen, wegen der kniffligen Probleme geblieben." },
    },
  },

  oss: {
    eyebrow: "Open Source bei Zebracat",
    h2: { a: "Gebaut für Coding-Agents,", b: "und mit ihnen gebaut." },
    lede: "Ich habe die öffentlichen Entwicklertools von Zebracat geschrieben und betreue sie. Ihre ersten Nutzer sind Agents: Jeder CLI-Befehl kann in JSON antworten, beide SDKs werden aus der API-Spezifikation generiert, und die Skills laufen in vier Coding-Agents.",
    proof: {
      releases: (n: string) => pl(n, "CLI-Release seit Juni 2026", "CLI-Releases seit Juni 2026"),
      prs: (n: string, merged: string) => `${pl(n, "Pull Request", "Pull Requests")} an die vier Repositorys, ${merged} gemergt`,
      agents: (n: string) => pl(n, "Coding-Agent, in dem die Skills laufen", "Coding-Agents, in denen die Skills laufen"),
      ops: (n: string) => pl(n, "API-Operation in jedem generierten SDK", "API-Operationen in jedem generierten SDK"),
    },
    tools: {
      cli: {
        summary: "Videos im Terminal, in der CI oder direkt aus einem Coding-Agent erstellen, bearbeiten, übersetzen und veröffentlichen. Jeder Befehl kann in JSON antworten.",
        facts: ["--json bei jedem Befehl, mit stabilen Exit-Codes", "Skripte und Agents bleiben nie an einer Rückfrage hängen", "Installation per curl oder npm; jeder Download wird gegen die Release-Prüfsummen geprüft"],
      },
      python: {
        summary: "Das offizielle Python-SDK, generiert aus der OpenAPI-Spezifikation der API und auf PyPI veröffentlicht.",
        facts: ["Aus der OpenAPI-Spezifikation generiert, Operation für Operation", "Auf PyPI als zebracat"],
      },
      node: {
        summary: "Das offizielle SDK für TypeScript und Node, aus derselben Spezifikation generiert und auf npm veröffentlicht.",
        facts: ["Aus derselben OpenAPI-Spezifikation generiert", "Auf npm als @zebracat/sdk", "Aus der CI veröffentlicht, mit npm Trusted Publishing"],
      },
      skills: {
        summary: "Agent-Skills und MCP-Server-Konfiguration, damit Claude Code, Cursor, Codex und Gemini CLI ein Video planen und dann erstellen können.",
        facts: ["Sieben Skills, die ein Video planen und dann erstellen", "MCP-Server-Konfiguration mit einer server.json für die MCP Registry", "Installierbar als Claude-Code-Plugin oder Gemini-CLI-Erweiterung"],
      },
    },
    how: {
      h: "Ich arbeite jeden Tag mit Coding-Agents.",
      p: "Den Code schreiben Agents. Ich schreibe die Spezifikation und die Checks, reviewe das Ergebnis und entscheide, was live geht. Über diese Arbeitsweise schreibe ich auch Artikel.",
      upstream: "Upstream: Pull Requests, die den MCP-Server dort eintragen, wo Agents suchen",
      read: "Zwei Artikel über meine Arbeitsweise",
    },
  },

  projects: {
    eyebrow: "Projekte",
    h2: { a: "Selbst gebaut,", b: "um zu verstehen, wie es funktioniert." },
    lede: "Backends mit Suche, Hintergrundjobs und Tracing und ein Instrument, das man mit den Händen spielt. Alles ist Open Source.",
    play: "Im Browser spielen",
    details: "So funktioniert es",
    all: "Alle Projekte",
    more: {
      title: "Alles andere ist auf GitHub.",
      repos: "öffentliche Repositorys",
      stars: "Sterne",
      followers: "Follower",
      first: "erster Commit",
    },
    items: {
      orchestrator: {
        tagline: "Ein Browser-Instrument, das man mit den Händen spielt",
        summary:
          "Ein Instrument im Browser, das man mit Händen und Mund spielt. Hand-Tracking macht aus Fingerpositionen Akkorde und Töne, und der offene Mund wirkt wie ein Blaswandler. Tracking und Audio laufen auf deinem Gerät, nichts wird hochgeladen.",
        body: [
          "Seite öffnen, auf Start drücken und die Hände heben. Im Modus Chords wählen die Finger der linken Hand den Akkord, die rechte Hand formt ihn: Je höher, desto lauter, und ihre Finger bestimmen das Voicing. Im Modus Melody wählt die Höhe der Fingerspitze einzelne Töne, und der offene Mund spielt sie.",
          "MediaPipe erkennt Hände und Gesicht, Tone.js erzeugt den Klang, beides auf deinem Gerät. Es gibt kein Konto, kein Backend und keine Analytics, und weder Bild noch Ton verlassen den Browser.",
        ],
        features: [
          "52 gesampelte und synthetische Instrumente in 11 Familien",
          "Modi Chords, Melody und Theremin für die zweite Hand",
          "Eine Geste halten, um stummzuschalten, das Instrument zu wechseln oder den Beat zu starten",
          "Eine Live-Leiste zeigt Tonart, Akkord, Töne und Tempo beim Spielen",
        ],
        shots: ["Die Startseite von Orchestrator: „Play music out of thin air“, mit einer erkannten Hand, die einen Ton wählt."],
        diagram: "So funktioniert Orchestrator: Die Kamera speist das Hand-Tracking von MediaPipe, das Akkorde und Töne wählt, den Mund als Atem liest und Tone.js ansteuert.",
        seo: {
          title: "Orchestrator: Musik mit den Händen im Browser spielen",
          description:
            "Ein Browser-Instrument in TypeScript von Mohamad Liyaghi: MediaPipe-Hand-Tracking wählt Akkorde und Töne, Tone.js spielt 52 Instrumente, alles lokal.",
        },
      },
      foodanywhere: {
        tagline: "Ein Backend für Essenslieferungen mit Tracing und Dashboards",
        summary:
          "Ein Backend für Essenslieferungen. PostGIS findet Restaurants in der Nähe des Kunden, Celery erledigt die langsamen Jobs. Das Repository bringt außerdem Jaeger-Traces und Grafana-Dashboards für Kubernetes mit.",
        body: [
          "Anbieter registrieren Restaurants und pflegen ihre Speisekarten; Kunden finden Restaurants in ihrer Nähe, füllen den Warenkorb und bestellen. Die App ist aufgeteilt in Nutzer, aktive Sitzungen, Standorte, Restaurants, Produkte, Warenkörbe, Bestellungen und Transaktionen.",
          "Sie läuft auf Docker und Kubernetes. Node Exporter, Promtail und Loki liefern an Grafana, und OpenTelemetry-Traces gehen an Jaeger, sodass man sieht, warum eine Anfrage langsam war.",
        ],
        features: [
          "Umkreissuche nach Restaurants mit PostgreSQL und PostGIS",
          "JWT-Authentifizierung und eine Übersicht der aktiven Sitzungen pro Nutzer",
          "Celery-Worker mit Redis als Broker und Cache",
          "Grafana, Loki und Jaeger für den Kubernetes-Cluster eingerichtet",
        ],
        shots: [
          "Das Node-Exporter-Dashboard in Grafana: CPU, Speicher, Netzwerk und Festplatten des Clusters.",
          "OpenTelemetry-Anfragemetriken von FoodAnywhere als Grafana-Diagramm.",
          "Ein Jaeger-Trace einer FoodAnywhere-Anfrage über alle Spans.",
          "Anwendungslogs, von Loki gesammelt und in Grafana durchsucht.",
        ],
        diagram: "Architektur von FoodAnywhere: Clients rufen eine Django-API auf, dahinter PostGIS, Celery mit Redis sowie Grafana und Jaeger fürs Monitoring.",
        seo: {
          title: "FoodAnywhere: Django-Backend für Lieferdienste mit PostGIS",
          description:
            "Open-Source-Backend in Django von Mohamad Liyaghi: Umkreissuche mit PostGIS, Celery und Redis, Kubernetes, Grafana, Loki und Tracing mit Jaeger.",
        },
      },
      "fast-commerce": {
        tagline: "Eine Marktplatz-API mit FastAPI",
        summary:
          "Eine Marktplatz-API, auf der Händler Produkte anbieten und Kunden bestellen und bezahlen. SQLAlchemy und Alembic kümmern sich um die Daten, Celery und Redis um die Hintergrundjobs.",
        body: [
          "Nutzer registrieren sich und können sich als Händler bewerben. Freigeschaltete Händler legen Produkte an, Kunden bestellen und bezahlen. Jeder Teil (Auth, Nutzer, Händler, Produkte, Bestellungen, Zahlungen) ist ein eigenes Modul.",
          "Das Backend nutzt FastAPI mit SQLAlchemy und Alembic auf PostgreSQL, Celery und Redis für Hintergrundjobs und läuft mit Docker oder Kubernetes. Ein React-Frontend liegt im selben Repository.",
        ],
        features: [
          "Händlerbewerbung mit Freigabeschritt",
          "Bestellungen und Zahlungen als getrennte Module",
          "Alembic-Migrationen für jede Schemaänderung",
          "Manifeste für Docker Compose und Kubernetes",
        ],
        shots: [],
        diagram: "Architektur von fast-commerce: Clients rufen einen FastAPI-Service auf, dahinter PostgreSQL, Redis und Celery-Worker.",
        seo: {
          title: "fast-commerce: Marktplatz-API mit FastAPI und Python",
          description:
            "Ein Open-Source-Marktplatz mit FastAPI von Mohamad Liyaghi: Händler, Produkte, Bestellungen und Zahlungen mit PostgreSQL, SQLAlchemy, Celery und Redis.",
        },
      },
      academymaster: {
        tagline: "Eine API zur Verwaltung einer Akademie mit Django REST",
        summary:
          "Eine API zur Verwaltung einer Akademie. Sie verwaltet Kurse, Lehrkräfte, Einschreibungen und Aktivitäten der Studierenden, und jede Rolle hat eigene Rechte. Elasticsearch übernimmt die Suche, Celery die geplanten Jobs.",
        body: [
          "AcademyMaster verwaltet Kurse, Lehrkräfte, Einschreibungen und Aktivitäten der Studierenden einer Bildungseinrichtung, mit unterschiedlichen Rechten für Admins, Lehrkräfte und Studierende.",
          "Gebaut mit Django und Django REST Framework auf PostgreSQL, mit Redis, Celery und Celery beat für geplante Jobs und Elasticsearch für die Suche, alles in Docker.",
        ],
        features: [
          "Rollenbasierte Rechte für Admins, Lehrkräfte und Studierende",
          "Kurssuche mit Elasticsearch",
          "Geplante Jobs mit Celery beat",
          "Läuft mit Docker Compose",
        ],
        shots: [],
        diagram: "Architektur von AcademyMaster: Clients rufen eine Django-REST-API auf, dahinter PostgreSQL, Elasticsearch und Celery beat.",
        seo: {
          title: "AcademyMaster: Django-REST-API für Bildungseinrichtungen",
          description:
            "Ein Open-Source-Projekt mit Django REST Framework von Mohamad Liyaghi: Kurse, Lehrkräfte und Einschreibungen, Suche mit Elasticsearch und Celery beat.",
        },
      },
      "tsuna-streaming": {
        tagline: "Ein Streaming-Backend für Video und Musik",
        summary:
          "Ein Streaming-Backend für Video und Musik. Kanalinhaber fügen Admins mit eigenen Rechten hinzu, Premium-Konten haben höhere Limits. Aufrufe und Stimmen werden im Cache gezählt und dann mit der Datenbank synchronisiert.",
        body: [
          "Nutzer erstellen Kanäle, laden Videos und Musik hoch, folgen Kanälen, stimmen ab und kommentieren. Kanalinhaber können Admins mit bestimmten Rechten hinzufügen, und Premium-Konten bekommen mehr Kanäle und größere Uploads.",
          "Aufrufe und Stimmen werden zuerst in Redis gezählt und von Celery regelmäßig nach PostgreSQL synchronisiert, damit beliebte Inhalte die Datenbank nicht überlasten.",
        ],
        features: [
          "Kanal-Admins mit fein abgestuften Rechten",
          "Normale und Premium-Konten mit unterschiedlichen Limits",
          "Aufruf- und Stimmenzähler in Redis, von Celery synchronisiert",
          "Django REST Framework, PostgreSQL und Docker",
        ],
        shots: [],
        diagram: "Architektur von Tsuna-Streaming: Clients rufen eine Django-REST-API auf, die Aufrufe in einem Redis-Cache zählt; Celery synchronisiert sie nach PostgreSQL.",
        seo: {
          title: "Tsuna-Streaming: Streaming-API für Video und Musik in Django",
          description:
            "Ein Open-Source-Streaming-Backend von Mohamad Liyaghi mit Django REST: Kanäle, Admins, Premium-Konten und Redis-Zähler, synchronisiert mit Celery.",
        },
      },
      fastquora: {
        tagline: "Eine Frage-Antwort-API mit FastAPI",
        summary:
          "Eine Frage-Antwort-API. Elasticsearch übernimmt die Suche. Stimmen landen zuerst in Redis, ein Hintergrundjob schreibt sie nach Postgres.",
        body: [
          "Nutzer stellen Fragen, beantworten sie und bewerten Antworten, und die Suche findet Fragen per Stichwort. Der Code folgt dem Repository-Pattern, mit Controllern über den Repositorys.",
          "FastAPI läuft auf PostgreSQL, mit Elasticsearch für die Suche und Redis für die Stimmen. OpenTelemetry schickt Traces an Jaeger, und GitHub Actions führt die Tests bei jedem Pull Request aus.",
        ],
        features: [
          "Volltextsuche über Fragen mit Elasticsearch",
          "Stimmen in Redis gepuffert und im Hintergrund nach Postgres geschrieben",
          "Traces in Jaeger über OpenTelemetry",
          "129 Tests, die bei jedem Pull Request laufen",
        ],
        shots: [
          "Jaeger-Ansicht der Request-Traces von FastQuora.",
          "Die Projektstruktur von FastQuora: Router, Controller und Repositorys.",
          "Der Testlauf: 129 Tests in 1,47 Sekunden bestanden.",
        ],
        diagram: "Architektur von FastQuora: Clients rufen einen FastAPI-Service auf, der Elasticsearch, Redis und PostgreSQL nutzt, mit Traces in Jaeger.",
        seo: {
          title: "FastQuora: Q&A-API mit FastAPI und Elasticsearch",
          description:
            "Ein Open-Source-Projekt mit FastAPI von Mohamad Liyaghi: Fragen, Antworten und Votes, Suche mit Elasticsearch, Redis, OpenTelemetry und Jaeger.",
        },
      },
    },
    page: {
      eyebrow: "Projekte",
      h1: { a: "Open-Source-Projekte,", b: "gebaut, um zu verstehen." },
      lede: "Backends mit Django und FastAPI, mit Suche, Hintergrundjobs, Caching und Tracing, dazu ein Browser-Instrument. Der Code liegt jeweils auf GitHub.",
      filterLabel: "Nach Stack filtern",
      all: "Alle",
      kinds: { typescript: "TypeScript", django: "Django", fastapi: "FastAPI" },
      featured: "Highlight",
    },
    detail: {
      what: "Was es macht",
      how: "So funktioniert es",
      shots: "Screenshots",
      architecture: "Architektur",
      stack: "Stack",
      repo: "Code auf GitHub",
      live: "Live-Demo öffnen",
      next: "Nächstes Projekt",
      year: "Jahr",
      back: "Alle Projekte",
    },
  },

  activity: {
    eyebrow: "Aktivität",
    h2: { a: "Ein Jahr auf GitHub,", b: "ein Fenster pro Tag." },
    total: (n: string) => pl(n, "# Beitrag", "# Beiträge"),
    sub: (days: string) => `im letzten Jahr, an ${days} von 365 Tagen. Aus meinem öffentlichen GitHub-Kalender.`,
    label: (from: string, to: string, n: string, days: string) =>
      `Mein GitHub-Beitragskalender vom ${from} bis ${to}: ${n} Beiträge, aktiv an ${days} Tagen.`,
    tip: (date: string, n: string) => `${date} · ${n}`,
    foot: "Ein Fenster pro Tag, heller an aktiveren Tagen.",
    less: "Weniger",
    more: "Mehr",
    milestones: {
      cli: "Repository zebracat-cli angelegt",
      firstArticle: "Erster „Stop“-Artikel",
      orchestrator: "Repository Orchestrator angelegt",
      sdks: "Python- und Node-SDK werden öffentlich",
      latestArticle: (n: string) => `Artikel ${n} veröffentlicht`,
    },
    busiest: (n: string) => `Aktivster Monat: ${n}`,
    upstream: { h: "Pull Requests an andere Projekte", open: "Offen", merged: "Gemergt", all: "Alle öffentlichen Pull Requests" },
  },

  articles: {
    eyebrow: "Artikel",
    h2: { a: "Einer pro Woche.", b: "Jeder Titel beginnt mit" },
    h2em: "Stop",
    h2end: ".",
    lede: (n: string, hours: string) =>
      `Bisher ${n} Artikel, etwa ${hours} Stunden Lesestoff. Jeder nimmt sich eine Gewohnheit vor, die Entwickler übernommen haben, und zeigt, was man stattdessen tun kann. Die Artikel sind auf Englisch.`,
    read: "Artikel lesen",
    seriesH: "Die Reihe zu AI Engineering",
    seriesP: "Seit Oktober 2026 lese ich jede Woche ein Kapitel aus Chip Huyens AI Engineering und schreibe zu jedem einen Artikel.",
    progress: (n: string, total: string) => `${n} von ${total} Kapiteln`,
    reelLabel: "Reihe zu AI Engineering, neueste zuerst",
    earlierH: "Frühere Artikel",
    all: (n: string) => `Alle ${n} Artikel`,
    onMedium: "Medium",
    mediumAll: "Auf Medium folgen",
    page: {
      eyebrow: "Artikel",
      h1: { a: "Artikel über KI-Engineering", b: "und Gewohnheiten, die man ablegen sollte." },
      lede: "Ich schreibe fast jede Woche auf Medium, auf Englisch. Jeder Titel beginnt mit „Stop“, weil es in jedem Artikel um etwas geht, das Entwickler aus Gewohnheit tun, und darum, was ich stattdessen mache.",
      filterLabel: "Anzeigen",
      filters: { all: "Alle", series: "Reihe AI Engineering", earlier: "Frühere" },
      chaptersH: "Die Reihe, Kapitel für Kapitel",
      chaptersLede: "Ein Artikel pro Kapitel von Chip Huyens AI Engineering. Blasse Kapitel sind noch nicht geschrieben.",
      listH: "Alle Artikel",
    },
    detail: {
      readOnMedium: "Auf Medium lesen",
      cta: "Den vollständigen Artikel gibt es kostenlos auf Medium.",
      summaryH: "Kurz gesagt",
      published: "Veröffentlicht",
      reading: "Lesezeit",
      series: "Reihe",
      seriesName: "AI Engineering",
      prev: "Neuer",
      next: "Älter",
      moreH: "Weitere Artikel",
      back: "Alle Artikel",
      coverAlt: (title: string) => `Cover von ${title}`,
    },
    summaries: {
      "2341b33a56fd":
        "Ein Erstattungsassistent, trainiert auf 10.000 gelösten Tickets, verspricht immer noch Geld, das nie ankommt. Im Artikel geht es um Abdeckung: die Fälle finden, die in den Daten fehlen, Uneinigkeiten sammeln, bevor man weiter labelt, und die fehlende Vielfalt selbst erzeugen.",
      "6e3a1eddb2f0":
        "Lies vor dem Fine-Tuning die Anfrage, die gescheitert ist. Der Artikel klärt, was das Modell lernen soll, erklärt, warum ein Modell, das auf die GPU passt, trotzdem den Speicher sprengen kann und was LoRA trainiert, und wählt das Experiment, mit dem man anfängt.",
      "0882a234d209":
        "Ein LLM mit den eigenen Dokumenten zu verbinden ist erst der Anfang. Dieser lange Leitfaden behandelt Indexierung und Abfrage, Stichwort- und semantische Suche, Chunking, Reranking und das Umschreiben von Anfragen. Er zeigt auch, wie Tools, Planung und Gedächtnis aus RAG einen Agenten machen.",
      "777c617782c9":
        "Bessere Prompts entstehen nicht durch Zauberwörter. Ich gehe durch, wie sich In-Context-Learning, System-Prompts und Kontextlänge verhalten und warum eine klare Anweisung den cleveren Trick schlägt. Dazu kommen Prompts in Produktion: versionieren, testen und absichern.",
      "136ffd1dffec":
        "Das beste Modell im Leaderboard kann für dein Produkt trotzdem das falsche sein. Der Artikel baut einen Evaluierungstrichter, der Faktentreue, Sicherheit, Befolgen von Anweisungen, Kosten und Latenz prüft, und zeigt, wann eine API, offene Gewichte oder eigenes Hosting passt.",
      "29408c043349":
        "Perplexity, pass@k, Ähnlichkeitsmaße, KI-Juroren und paarweise Rankings messen jeweils etwas anderes. Zu jedem Maß erkläre ich, was es aussagt und wo es in die Irre führt. Die glatteste Antwort ist nicht immer die richtige.",
      d23b7bad6bf6:
        "Gleicher Prompt, andere Antwort. Trainingsdaten, Modellgröße, Post-Training und Sampling bestimmen, was ein LLM schreibt. Der Artikel erklärt jeden dieser Punkte und was temperature, top-k und top-p verändern.",
      "21b200d65fec":
        "Eine Demo, die zehn Fragen beantwortet, ist kein Produkt. Der Artikel zeigt, wie Foundation-Modelle, Evaluierung, Prompts, RAG, Fine-Tuning und Infrastruktur zusammenpassen und warum die letzten 10 % die meiste Arbeit sind.",
      fe52fd14ed22:
        "Workers waren einmal Skripte vor einem Server. Mit Bindings und Service Bindings ist Cloudflare eine Plattform, auf der man eine ganze Anwendung bauen kann. Der Artikel zeigt auch, wann die Ausführung an der Edge langsamer macht, und enthält eine Checkliste für den Produktivgang.",
      f95653b9c3ff:
        "Entwickler können Umsatz lesen wie jedes andere System. Mehr Features bedeuten nicht mehr Geld. Der Artikel zeigt, wo Aktivierung und Fehler in den Zahlen auftauchen, und nennt vier Kennzahlen, die man im Blick behalten sollte.",
      "9fb50db04d74":
        "Wenn Coding-Agents den Großteil des Codes schreiben, verschiebt sich die Arbeit des Entwicklers zu Review, Richtung und Urteil. Ein kurzer Text darüber, nicht der langsamste Schritt im eigenen Team zu werden.",
      "4f65530837b7":
        "Fünfzehn Gewohnheiten für die Arbeit mit Coding-Agents, als Entwickler und nicht als Zuschauer. Es geht darum, Kontext zu geben, Grenzen zu setzen, das Ergebnis zu prüfen und die Codebasis in der eigenen Hand zu behalten.",
      "3891150cbc97":
        "Ein offenes Modell ist nicht automatisch ein Rückschritt. Der Artikel erklärt, wie Model Routing funktioniert und wann ein kleineres offenes Modell die richtige Wahl ist, damit jede Anfrage bei dem Modell landet, das zu ihr passt.",
      c7a5240723cb:
        "Embeddings legen Text in einem Vektorraum ab. Verstehen tun sie ihn nicht. Der Artikel erklärt, was Ähnlichkeit misst und warum sie auf vorhersehbare Weise versagt, damit man Vektorsuche nutzen kann, ohne ihr blind zu vertrauen.",
    },
  },

  stack: {
    eyebrow: "Stack",
    h2: { a: "Womit ich arbeite,", b: "wenn es ernst wird." },
    groups: { languages: "Sprachen", backend: "Backend", ai: "KI", data: "Daten", infra: "Infrastruktur", frontend: "Frontend" },
  },

  about: {
    eyebrow: "Über mich",
    h2: { a: "Mit Django angefangen.", b: "Wegen der kniffligen Probleme geblieben." },
    bio: {
      a: "Ich habe mit Django angefangen, drei Jahre freiberuflich gearbeitet und bin 2024 zu Zebracat gekommen. ",
      b: "Ich schreibe seit fünf Jahren Python, vor allem Django- und FastAPI-Services mit Hintergrundjobs, Suche und genug Tracing, um herauszufinden, warum etwas kaputtgegangen ist. Dazu etwas Go.",
    },
    nowLabel: "Gerade",
    now: "Ich lese Chip Huyens AI Engineering, ein Kapitel pro Woche, und schreibe zu jedem einen Artikel.",
    facts: [
      { b: "B.Sc. Informatik", s: "Studium" },
      { b: "Persisch, Englisch", s: "Gesprochene Sprachen" },
      { b: "Python, Go, TypeScript", s: "Programmiersprachen" },
    ],
    portraitAlt: "Porträt von Mohamad Liyaghi",
    caption: "Software Engineer · Backend und KI",
  },

  contact: {
    eyebrow: "Kontakt",
    h2: { a: "Am besten erreichst du mich", b: "per E-Mail." },
    socials: { github: "GitHub", linkedin: "LinkedIn", medium: "Medium", telegram: "Telegram" },
    page: {
      h1: { a: "Schreib mir.", b: "Am besten per E-Mail." },
      lede: "Du hast eine Frage zu etwas, das ich gebaut oder geschrieben habe, oder ein Projekt, zu dem ich passen könnte? Schreib mir eine E-Mail. Ich lese alles und antworte meist innerhalb weniger Tage.",
      elsewhereH: "Anderswo",
      cvH: "Lebenslauf",
      cvP: "Eine Seite, auf Englisch und Persisch, als PDF oder Webseite.",
    },
  },

  footer: {
    rights: (year: string) => `© ${year} Mohamad Liyaghi`,
    synced: (date: string) => `Artikel am ${date} von Medium synchronisiert`,
    build: (sha: string) => `Build ${sha}`,
    source: "Quellcode",
    pages: "Seiten",
  },

  notFound: {
    eyebrow: "404",
    h1: "Diese Seite gibt es hier nicht.",
    body: "Vielleicht ist sie umgezogen, oder der Link war falsch. Diese Seiten gibt es:",
    home: "Zur Startseite",
  },

  seo: {
    home: {
      title: "Mohamad Liyaghi · Backend- und KI-Entwickler (Python, Go)",
      description:
        "Mohamad Liyaghi, Backend- und KI-Entwickler bei Zebracat. Python, Go, Django, FastAPI und LLMs, Open-Source-Projekte und fast jede Woche ein neuer Artikel.",
    },
    work: {
      title: "Berufserfahrung und Lebenslauf · Mohamad Liyaghi",
      description:
        "Fünf Jahre Backend-Entwicklung, vor allem in Python: KI-Funktionen bei Zebracat, dessen Open-Source-CLI und SDKs und drei Jahre Kundenprojekte mit Django.",
    },
    projects: {
      title: "Open-Source-Projekte: Django und FastAPI · Mohamad Liyaghi",
      description:
        "Backends, offen auf GitHub gebaut, mit Django, FastAPI, PostGIS, Elasticsearch und Celery, dazu Orchestrator, ein Instrument für den Browser.",
    },
    articles: {
      title: "Artikel über KI-Engineering und LLMs · Mohamad Liyaghi",
      description:
        "Wöchentliche Artikel (auf Englisch) über KI-Engineering, LLM-Evaluierung, RAG, Prompts und Fine-Tuning, und Gewohnheiten, die Entwickler ablegen sollten.",
    },
    contact: {
      title: "Kontakt · Mohamad Liyaghi, Backend- und KI-Entwickler",
      description:
        "Per E-Mail erreichst du Mohamad Liyaghi am schnellsten, für Backend-, Python-, Go- oder KI-Projekte. Außerdem auf GitHub, LinkedIn, Medium und Telegram.",
    },
    notFound: { title: "Seite nicht gefunden · Mohamad Liyaghi" },
    articleSuffix: " · Mohamad Liyaghi",
    articleDescription: (summary: string) => summary,
    ogImageAlt: "Mohamad Liyaghi, Backend- und KI-Entwickler: die Überschrift neben drei Fenstern mit seiner Arbeit.",
    jobTitle: "Software Engineer (KI)",
    personDescription: "Backend- und KI-Entwickler mit Python und Go. Software Engineer (KI) bei Zebracat.",
  },
};
