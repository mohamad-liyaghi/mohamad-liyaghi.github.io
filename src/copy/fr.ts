import type { Copy } from "./en";
import { plural } from "./plural";

const pl = (n: string, one: string, other: string) => plural("fr", n, { one, other });

export const fr: Copy = {
  name: "Mohamad Liyaghi",
  skip: "Aller au contenu",

  nav: {
    label: "Principal",
    home: "Accueil",
    work: "Parcours",
    projects: "Projets",
    articles: "Articles",
    contact: "Contact",
    resume: "CV",
  },
  lang: {
    button: (name: string) => `Langue : ${name}`,
    menu: "Choisir une langue",
    footer: "Langues",
  },
  theme: { toLight: "Passer au thème clair", toDark: "Passer au thème sombre" },

  common: {
    sep: " · ",
    list: (items: string[]) => new Intl.ListFormat("fr", { type: "conjunction" }).format(items),
    minRead: (n: string) => `${n} min de lecture`,
    minShort: (n: string) => `${n} min`,
    chapter: (n: string) => `Chapitre ${n}`,
    latest: "Le plus récent",
    now: "aujourd’hui",
    range: (from: string, to: string) => `${from} – ${to}`,
    duration: (years: number, months: number) =>
      [years ? `${years} an${years > 1 ? "s" : ""}` : "", months ? `${months} mois` : ""].filter(Boolean).join(" "),
    remote: "Télétravail",
    stars: (n: string) => pl(n, "# étoile", "# étoiles"),
    forks: (n: string) => pl(n, "# fork", "# forks"),
    source: "Code",
    seeAll: "Tout voir",
    notWritten: "Pas encore écrit",
    copy: "Copier",
    copied: "Copié",
    copiedStatus: "Adresse e-mail copiée",
    breadcrumb: "Fil d’Ariane",
  },

  hero: {
    pill: { before: "Ingénieur logiciel IA chez", org: "Zebracat" },
    title1: "Ingénieur backend et IA.",
    title2: "Je livre toujours,",
    title2em: "chaque semaine",
    title2end: ".",
    sub: {
      before: "Je suis ",
      after:
        ". Je travaille sur le backend et les fonctionnalités d’IA de Zebracat, un produit vidéo basé sur l’IA, je maintiens ses outils open source pour développeurs et je publie presque chaque semaine un article sur une habitude que les ingénieurs feraient mieux d’abandonner.",
    },
    ctaWork: "Voir le parcours",
    ctaArticles: "Lire les articles",
    note: (years: string) => `${years} ans de Python et de Go`,
    resumePdf: "CV (PDF)",
    show: {
      label: "Par où commencer : ce que je fais, et le travail à voir en premier",
      featured: "Open source à la une",
      doH: "Ce que je fais",
      do: {
        backend: { t: "API backend", d: "Services et API en Python et en Go, avec Django et FastAPI." },
        ai: { t: "Fonctionnalités IA", d: "Des fonctionnalités LLM qui tiennent en production : récupération (RAG), appels d’outils, sorties structurées et évaluation." },
        data: { t: "Recherche, tâches et données", d: "PostgreSQL, Redis et Elasticsearch, avec Celery pour le travail lent." },
        ship: { t: "Mise en production", d: "Docker, Kubernetes et CI, avec du tracing et des tableaux de bord pour voir tout tourner." },
      },
      stars: (stars: string, repos: string) => `${pl(stars, "# étoile", "# étoiles")} sur ${pl(repos, "# dépôt", "# dépôts")}`,
      contrib: (n: string) => `${pl(n, "# contribution", "# contributions")} sur la dernière année`,
      latest: "Dernier article",
      articles: (n: string) => pl(n, "# article publié", "# articles publiés"),
      oss: "L’open source au travail",
      ossH: "Les outils publics de Zebracat pour les développeurs, conçus pour les agents de code",
      prs: (opened: string, merged: string) => `${pl(opened, "# pull request", "# pull requests")}, dont ${merged} fusionnées`,
    },
  },

  stats: {
    years: "ans à développer des logiciels",
    stars: "étoiles sur GitHub",
    repos: "dépôts publics",
    articles: "articles publiés",
    contributions: "contributions sur un an",
  },

  work: {
    eyebrow: "Parcours",
    h2: { a: "Cinq ans,", b: "deux chapitres." },
    lede: "Une entreprise produit aujourd’hui, trois ans de missions pour des clients avant cela. Les deux m’ont appris à porter une fonctionnalité du modèle de données jusqu’au déploiement.",
    roles: {
      zebracat: {
        role: "Ingénieur logiciel IA",
        org: "Zebracat · génération de vidéos par IA",
        body: "Zebracat édite un logiciel de génération de vidéos par IA. Je travaille sur le backend et les fonctionnalités d’IA du produit, et sur l’application web quand une fonctionnalité touche les deux. J’ai aussi écrit ses outils open source pour développeurs, que je maintiens.",
        chips: ["Services backend et API", "Fonctionnalités d’IA", "Application web"],
      },
      freelance: {
        role: "Développeur full-stack",
        org: "Freelance · produits SaaS et web grand public",
        body: "Des missions sur des produits SaaS et web grand public, surtout Django ou FastAPI derrière React. Je menais souvent un produit du premier commit jusqu’à la production, j’étais responsable de l’authentification et du stockage des données, puis je restais pour le maintenir.",
        chips: [],
      },
    },
    resume: {
      title: "CV",
      sub: "Une page, en anglais et en persan. Licence en informatique.",
      pdfEn: "PDF en anglais",
      pdfFa: "PDF en persan",
      online: "Lire en ligne",
      onlineFa: "En persan, en ligne",
    },
    more: "Parcours et CV",
    page: {
      eyebrow: "Parcours et profil",
      h1: { a: "Ingénieur backend et IA,", b: "depuis cinq ans." },
      lede: "Je construis des backends en Python et en Go, j’intègre des fonctionnalités d’IA dans de vrais produits et je garde en bon état les outils open source qui les entourent. Cette page est la version longue de mon CV.",
      timelineH: "Expérience",
      toolsH: { a: "L’open source au travail.", b: "Quatre outils publics que je maintiens." },
      toolsLede: "Les outils pour développeurs de Zebracat sont publics sur GitHub. Je les ai écrits, et je relis et publie chaque modification.",
      stackH: { a: "Stack.", b: "Ce que j’utilise quand le travail est sérieux." },
      aboutH: { a: "À propos.", b: "J’ai commencé avec Django, je suis resté pour les parties difficiles." },
    },
  },

  oss: {
    eyebrow: "L’open source au travail",
    h2: { a: "Conçus pour les agents de code,", b: "et construits avec eux." },
    lede: "J’ai écrit les outils publics de Zebracat pour les développeurs et je les maintiens, et leurs premiers utilisateurs sont des agents : chaque commande de la CLI peut répondre en JSON, les deux SDK sont générés depuis la spécification de l’API, et les skills se branchent sur quatre agents de code.",
    proof: {
      releases: (n: string) => pl(n, "version de la CLI depuis juin 2026", "versions de la CLI depuis juin 2026"),
      prs: (n: string, merged: string) => `${pl(n, "pull request", "pull requests")} sur les quatre dépôts, dont ${merged} fusionnées`,
      agents: (n: string) => pl(n, "agent de code compatible avec les skills", "agents de code compatibles avec les skills"),
      ops: (n: string) => pl(n, "opération d’API dans chaque SDK généré", "opérations d’API dans chaque SDK généré"),
    },
    tools: {
      cli: {
        summary: "Créer, monter, traduire et publier des vidéos depuis un terminal, depuis la CI ou depuis un agent de code. Chaque commande peut répondre en JSON.",
        facts: ["--json sur chaque commande, avec des codes de sortie stables", "Les scripts et les agents ne tombent jamais sur une question", "S’installe avec curl ou npm et vérifie chaque téléchargement avec les sommes de contrôle de la version"],
      },
      python: {
        summary: "Le SDK Python officiel, généré à partir de la spécification OpenAPI de l’API et publié sur PyPI.",
        facts: ["Généré depuis la spécification OpenAPI, opération par opération", "Publié sur PyPI sous le nom zebracat"],
      },
      node: {
        summary: "Le SDK officiel pour TypeScript et Node, généré à partir de la même spécification et publié sur npm.",
        facts: ["Généré à partir de la même spécification OpenAPI", "Publié sur npm sous le nom @zebracat/sdk", "Publié depuis la CI avec npm trusted publishing"],
      },
      skills: {
        summary: "Des skills pour agents et la configuration du serveur MCP, pour que Claude Code, Cursor, Codex et Gemini CLI puissent planifier une vidéo, puis la créer.",
        facts: ["Sept skills qui planifient une vidéo, puis la créent", "Configuration du serveur MCP, avec un server.json pour le MCP Registry", "S’installe comme plugin Claude Code ou extension Gemini CLI"],
      },
    },
    how: {
      h: "Je développe avec des agents de code tous les jours.",
      p: "Les agents écrivent le code. J’écris la spécification, les vérifications et la revue, et je décide de ce qui part en production. J’écris aussi sur cette façon de travailler, pour que les habitudes soient publiques elles aussi.",
      upstream: "En amont : le serveur MCP, référencé là où les agents cherchent",
      read: "Deux articles sur ma façon de travailler",
    },
  },

  projects: {
    eyebrow: "Projets",
    h2: { a: "Ce que j’ai construit", b: "pour comprendre comment ça marche." },
    lede: "Des backends avec recherche, tâches de fond et traçage, et un instrument qui se joue avec les mains. Tout est open source.",
    play: "Jouer dans le navigateur",
    details: "Comment ça marche",
    all: "Tous les projets",
    more: {
      title: "Tout le reste est sur GitHub.",
      repos: "dépôts publics",
      stars: "étoiles",
      followers: "abonnés",
      first: "premier commit",
    },
    items: {
      orchestrator: {
        tagline: "Un instrument dans le navigateur qui se joue avec les mains",
        summary:
          "Un instrument dans le navigateur qui se joue avec les mains et la bouche. Le suivi des mains transforme la position des doigts en accords et en notes, et la bouche ouverte agit comme un contrôleur de souffle. Le suivi et le son tournent sur votre appareil, rien n’est envoyé.",
        body: [
          "Ouvrez la page, appuyez sur Start et levez les mains. En mode Chords, les doigts de la main gauche choisissent l’accord et la main droite le façonne : plus elle est haute, plus c’est fort, et ses doigts choisissent le voicing. En mode Melody, la hauteur du bout du doigt choisit les notes et la bouche ouverte les joue.",
          "MediaPipe suit les mains et le visage, Tone.js produit le son, les deux sur votre appareil. Pas de compte, pas de backend, pas d’analytics, et aucune image ni aucun son ne quitte le navigateur.",
        ],
        features: [
          "52 instruments échantillonnés et synthétiques, en 11 familles",
          "Modes Chords, Melody et thérémine pour la seconde main",
          "Maintenir un geste pour couper le son, changer d’instrument ou lancer le rythme",
          "Un bandeau en direct affiche la tonalité, l’accord, les notes et le tempo pendant le jeu",
        ],
        shots: ["La page d’accueil d’Orchestrator : « Play music out of thin air », avec une main suivie qui choisit une note."],
        diagram: "Fonctionnement d’Orchestrator : la caméra alimente le suivi des mains de MediaPipe, qui choisit accords et notes, lit la bouche comme un souffle et pilote le son de Tone.js.",
        seo: {
          title: "Orchestrator : jouer de la musique avec les mains, en ligne",
          description:
            "Un instrument web en TypeScript par Mohamad Liyaghi : le suivi des mains MediaPipe choisit accords et notes, Tone.js joue 52 instruments, en local.",
        },
      },
      foodanywhere: {
        tagline: "Un backend de livraison de repas, avec traçage et tableaux de bord",
        summary:
          "Un backend de livraison de repas. PostGIS trouve les restaurants proches du client, Celery exécute les tâches lentes, et le dépôt fournit des traces Jaeger et des tableaux de bord Grafana pour Kubernetes.",
        body: [
          "Les restaurateurs inscrivent leurs restaurants et gèrent leurs menus ; les clients trouvent les restaurants proches, remplissent un panier et passent commande. L’application est découpée en utilisateurs, sessions actives, adresses, restaurants, produits, paniers, commandes et transactions.",
          "Elle tourne sur Docker et Kubernetes. Node Exporter, Promtail et Loki alimentent Grafana, et les traces OpenTelemetry partent vers Jaeger, pour comprendre pourquoi une requête a été lente.",
        ],
        features: [
          "Recherche de restaurants à proximité avec PostgreSQL et PostGIS",
          "Authentification JWT et historique des sessions actives de chaque utilisateur",
          "Workers Celery avec Redis comme broker et cache",
          "Grafana, Loki et Jaeger configurés pour le cluster Kubernetes",
        ],
        shots: [
          "Le tableau de bord Node Exporter dans Grafana : processeur, mémoire, réseau et disques du cluster.",
          "Les métriques de requêtes OpenTelemetry de FoodAnywhere, affichées dans Grafana.",
          "Une trace Jaeger d’une requête FoodAnywhere, avec tous ses spans.",
          "Les logs de l’application collectés par Loki et consultés dans Grafana.",
        ],
        diagram: "Architecture de FoodAnywhere : les clients appellent une API Django qui s’appuie sur PostGIS, Celery avec Redis, et Grafana et Jaeger pour la supervision.",
        seo: {
          title: "FoodAnywhere : backend Django de livraison avec PostGIS",
          description:
            "Un backend Django open source de Mohamad Liyaghi : recherche de proximité avec PostGIS, Celery et Redis, Kubernetes, Grafana, Loki et traçage Jaeger.",
        },
      },
      "fast-commerce": {
        tagline: "Une API de marketplace en FastAPI",
        summary:
          "Une API de marketplace où les vendeurs publient leurs produits et où les clients commandent et paient. SQLAlchemy et Alembic pour les données, Celery et Redis pour les tâches de fond.",
        body: [
          "Les utilisateurs s’inscrivent et peuvent demander à devenir vendeurs. Les vendeurs validés ajoutent des produits, les clients passent commande et paient. Chaque partie (authentification, utilisateurs, vendeurs, produits, commandes, paiements) est un module à part.",
          "Le backend utilise FastAPI avec SQLAlchemy et Alembic sur PostgreSQL, Celery et Redis pour les tâches de fond, et tourne avec Docker ou Kubernetes. Un frontend React se trouve dans le même dépôt.",
        ],
        features: [
          "Candidature des vendeurs avec une étape de validation",
          "Commandes et paiements dans des modules séparés",
          "Migrations Alembic pour chaque changement de schéma",
          "Manifestes Docker Compose et Kubernetes",
        ],
        shots: [],
        diagram: "Architecture de fast-commerce : les clients appellent un service FastAPI qui s’appuie sur PostgreSQL, Redis et des workers Celery.",
        seo: {
          title: "fast-commerce : une API de marketplace en FastAPI (Python)",
          description:
            "Une marketplace open source en FastAPI par Mohamad Liyaghi : vendeurs, produits, commandes et paiements sur PostgreSQL, SQLAlchemy, Celery et Redis.",
        },
      },
      academymaster: {
        tagline: "Une API de gestion d’école en Django REST",
        summary:
          "Une API de gestion d’école : cours, enseignants, inscriptions et activité des étudiants, avec des droits selon le rôle. Elasticsearch pour la recherche, Celery pour les tâches planifiées.",
        body: [
          "AcademyMaster gère les cours, les enseignants, les inscriptions et l’activité des étudiants d’un établissement, avec des droits différents pour les administrateurs, les enseignants et les étudiants.",
          "Il est construit avec Django et Django REST Framework sur PostgreSQL, avec Redis, Celery et Celery beat pour les tâches planifiées et Elasticsearch pour la recherche, le tout dans Docker.",
        ],
        features: [
          "Droits par rôle pour administrateurs, enseignants et étudiants",
          "Recherche de cours avec Elasticsearch",
          "Tâches planifiées avec Celery beat",
          "Fonctionne avec Docker Compose",
        ],
        shots: [],
        diagram: "Architecture d’AcademyMaster : les clients appellent une API Django REST qui s’appuie sur PostgreSQL, Elasticsearch et Celery beat.",
        seo: {
          title: "AcademyMaster : une API Django REST pour gérer une école",
          description:
            "Un projet open source en Django REST Framework par Mohamad Liyaghi : cours, enseignants et inscriptions, recherche Elasticsearch et Celery beat.",
        },
      },
      "tsuna-streaming": {
        tagline: "Un backend de streaming vidéo et musique",
        summary:
          "Un backend de streaming vidéo et musique : chaînes avec administrateurs et droits, comptes premium, et compteurs de vues et de votes gardés en cache puis synchronisés avec la base de données.",
        body: [
          "Les utilisateurs créent des chaînes, mettent en ligne vidéos et musique, suivent des chaînes, votent et commentent. Les propriétaires de chaîne peuvent ajouter des administrateurs avec des droits précis, et les comptes premium ont plus de chaînes et des fichiers plus lourds.",
          "Les vues et les votes sont d’abord comptés dans Redis, puis Celery les synchronise régulièrement dans PostgreSQL, pour que les contenus populaires ne saturent pas la base.",
        ],
        features: [
          "Administrateurs de chaîne avec des droits fins",
          "Comptes normaux et premium avec des limites différentes",
          "Compteurs de vues et de votes dans Redis, synchronisés par Celery",
          "Django REST Framework, PostgreSQL et Docker",
        ],
        shots: [],
        diagram: "Architecture de Tsuna-Streaming : les clients appellent une API Django REST qui compte les vues dans un cache Redis, que Celery synchronise dans PostgreSQL.",
        seo: {
          title: "Tsuna-Streaming : une API Django de streaming vidéo et audio",
          description:
            "Un backend de streaming open source par Mohamad Liyaghi en Django REST : chaînes, admins, comptes premium et compteurs Redis synchronisés par Celery.",
        },
      },
      fastquora: {
        tagline: "Une API de questions-réponses en FastAPI",
        summary:
          "Une API de questions-réponses. Elasticsearch gère la recherche. Les votes passent d’abord par Redis, puis une tâche de fond les écrit dans Postgres.",
        body: [
          "Les utilisateurs posent des questions, y répondent et votent pour les réponses, et la recherche trouve les questions par mot-clé. Le code suit le pattern repository, avec des contrôleurs au-dessus des repositories.",
          "FastAPI tourne sur PostgreSQL, avec Elasticsearch pour la recherche et Redis pour les votes. OpenTelemetry envoie les traces à Jaeger, et GitHub Actions lance les tests à chaque pull request.",
        ],
        features: [
          "Recherche plein texte dans les questions avec Elasticsearch",
          "Votes mis en tampon dans Redis et écrits dans Postgres en arrière-plan",
          "Traces dans Jaeger via OpenTelemetry",
          "129 tests lancés à chaque pull request",
        ],
        shots: [
          "Une vue Jaeger des traces de requêtes de FastQuora.",
          "L’organisation du projet FastQuora : routeurs, contrôleurs et repositories.",
          "L’exécution des tests : 129 tests réussis en 1,47 seconde.",
        ],
        diagram: "Architecture de FastQuora : les clients appellent un service FastAPI qui utilise Elasticsearch, Redis et PostgreSQL, avec les traces dans Jaeger.",
        seo: {
          title: "FastQuora : une API de questions-réponses FastAPI",
          description:
            "Un projet FastAPI open source par Mohamad Liyaghi : questions, réponses et votes, recherche Elasticsearch, Redis, OpenTelemetry et Jaeger.",
        },
      },
    },
    page: {
      eyebrow: "Projets",
      h1: { a: "Projets open source,", b: "construits pour comprendre." },
      lede: "Des backends Django et FastAPI avec recherche, tâches de fond, cache et traçage, et un instrument dans le navigateur. Le code de chacun est sur GitHub.",
      filterLabel: "Filtrer par technologie",
      all: "Tous",
      kinds: { typescript: "TypeScript", django: "Django", fastapi: "FastAPI" },
      featured: "À la une",
    },
    detail: {
      what: "Ce qu’il fait",
      how: "Comment ça marche",
      shots: "Captures d’écran",
      architecture: "Architecture",
      stack: "Technologies",
      repo: "Code sur GitHub",
      live: "Ouvrir la démo",
      next: "Projet suivant",
      year: "Année",
      back: "Tous les projets",
    },
  },

  activity: {
    eyebrow: "Activité",
    h2: { a: "Un an sur GitHub,", b: "une fenêtre par jour." },
    total: (n: string) => pl(n, "# contribution", "# contributions"),
    sub: (days: string) => `sur les douze derniers mois, ${days} jours sur 365. D’après mon calendrier GitHub public.`,
    label: (from: string, to: string, n: string, days: string) =>
      `Mon calendrier de contributions GitHub du ${from} au ${to} : ${n} contributions, actif ${days} jours.`,
    tip: (date: string, n: string) => `${date} · ${n}`,
    foot: "Une fenêtre par jour, plus lumineuse les jours chargés.",
    less: "Moins",
    more: "Plus",
    milestones: {
      cli: "Création du dépôt zebracat-cli",
      firstArticle: "Premier article « Stop »",
      orchestrator: "Création du dépôt Orchestrator",
      sdks: "Les SDK Python et Node deviennent publics",
      latestArticle: (n: string) => `Article n° ${n} publié`,
    },
    busiest: (n: string) => `Mois le plus actif : ${n}`,
    upstream: { h: "Pull requests vers d’autres projets", open: "Ouverte", merged: "Fusionnée", all: "Toutes les pull requests publiques" },
  },

  articles: {
    eyebrow: "Articles",
    h2: { a: "Un par semaine.", b: "Chaque titre commence par" },
    h2em: "Stop",
    h2end: ".",
    lede: (n: string, hours: string) =>
      `${n} articles à ce jour, environ ${hours} heures de lecture. Chacun reprend une habitude prise par les ingénieurs et montre quoi faire à la place. Les articles sont en anglais.`,
    read: "Lire l’article",
    seriesH: "La série AI Engineering",
    seriesP: "Depuis octobre 2026, je lis AI Engineering de Chip Huyen à raison d’un chapitre par semaine, et j’écris un article pour chacun.",
    progress: (n: string, total: string) => `${n} chapitres sur ${total}`,
    reelLabel: "Série AI Engineering, du plus récent au plus ancien",
    earlierH: "Articles précédents",
    all: (n: string) => `Les ${n} articles`,
    onMedium: "Medium",
    mediumAll: "Suivre sur Medium",
    page: {
      eyebrow: "Articles",
      h1: { a: "Articles sur l’ingénierie de l’IA,", b: "et les habitudes à abandonner." },
      lede: "J’écris en anglais sur Medium, presque chaque semaine. Chaque titre commence par « Stop » : chaque article prend une chose que les ingénieurs font par défaut et montre quoi faire à la place.",
      filterLabel: "Afficher",
      filters: { all: "Tous", series: "Série AI Engineering", earlier: "Précédents" },
      chaptersH: "La série, chapitre par chapitre",
      chaptersLede: "Un article par chapitre d’AI Engineering de Chip Huyen. Les chapitres estompés ne sont pas encore écrits.",
      listH: "Tous les articles",
    },
    detail: {
      readOnMedium: "Lire sur Medium",
      cta: "L’article complet est sur Medium, en lecture libre.",
      summaryH: "En bref",
      published: "Publié le",
      reading: "Temps de lecture",
      series: "Série",
      seriesName: "AI Engineering",
      prev: "Plus récent",
      next: "Plus ancien",
      moreH: "Autres articles",
      back: "Tous les articles",
      coverAlt: (title: string) => `Couverture de ${title}`,
    },
    summaries: {
      "2341b33a56fd":
        "Un assistant de remboursement entraîné sur 10 000 tickets résolus promet encore de l’argent qui ne part jamais. Comment trouver les cas absents de vos données, recueillir les désaccords avant d’ajouter des labels et générer la variété qu’il vous faut.",
      "6e3a1eddb2f0":
        "Avant de faire du fine-tuning, lisez la requête qui a échoué. Ce que le modèle doit vraiment apprendre, pourquoi un modèle qui tient sur votre GPU peut quand même manquer de mémoire, ce que LoRA entraîne et l’expérience à lancer en premier.",
      "0882a234d209":
        "Brancher un LLM sur vos documents, c’est le début, pas le système. Un long guide sur l’indexation et l’interrogation, la recherche par mots-clés ou sémantique, le découpage, le reranking et la réécriture de requêtes, et comment outils, planification et mémoire font d’un RAG un agent.",
      "777c617782c9":
        "Les bons prompts ne viennent pas de mots magiques. Comment se comportent vraiment l’apprentissage en contexte, les prompts système et la longueur de contexte, pourquoi des consignes claires battent les astuces, et comment versionner, tester et protéger ses prompts en production.",
      "136ffd1dffec":
        "Le meilleur modèle d’un classement peut quand même être le mauvais pour votre produit. Comment construire un entonnoir d’évaluation qui vérifie la factualité, la sécurité, le respect des consignes, le coût et la latence, et quand choisir une API, des poids ouverts ou l’auto-hébergement.",
      "29408c043349":
        "Perplexité, pass@k, scores de similarité, juges IA et classements par paires mesurent chacun autre chose. Ce que chacun vous dit, où il vous trompe, et pourquoi la réponse la plus soignée n’est pas toujours la bonne.",
      "d23b7bad6bf6":
        "Même prompt, réponse différente. Pourquoi les données d’entraînement, la taille du modèle, le post-entraînement et l’échantillonnage décident de ce qu’écrit un LLM, et ce que changent vraiment la température, top-k et top-p.",
      "21b200d65fec":
        "Une démo qui répond à dix questions n’est pas un produit. Comment modèles de fondation, évaluation, prompts, RAG, fine-tuning et infrastructure s’articulent, et pourquoi les derniers 10 % représentent l’essentiel du travail.",
      fe52fd14ed22:
        "Les Workers ne sont plus de simples scripts devant un serveur. Comment les bindings et les service bindings font de Cloudflare une plateforme applicative, quand l’exécution en edge ralentit tout, et une checklist avant la production.",
      f95653b9c3ff:
        "Le chiffre d’affaires est un système que les ingénieurs peuvent lire aussi. Pourquoi plus de fonctionnalités ne veut pas dire plus d’argent, comment l’activation et les erreurs apparaissent dans les chiffres, et les quatre indicateurs à garder en vue.",
      "9fb50db04d74":
        "Quand les agents de code écrivent l’essentiel du code, le métier d’ingénieur se déplace vers la revue, la direction et le jugement. Un texte court pour ne pas devenir l’étape la plus lente de sa propre équipe.",
      "4f65530837b7":
        "Quinze habitudes pour travailler avec des agents de code en ingénieur plutôt qu’en spectateur : comment donner le contexte, poser des limites, vérifier le résultat et garder la main sur la base de code.",
      "3891150cbc97":
        "Les modèles ouverts ne sont pas un choix au rabais par défaut. Comment fonctionne le routage de modèles, quand un modèle ouvert plus petit est le bon choix, et comment envoyer chaque requête au modèle qui lui convient.",
      c7a5240723cb:
        "Les embeddings placent le texte dans un espace vectoriel ; ils ne le comprennent pas. Ce que mesure vraiment la similarité, pourquoi elle échoue de façon prévisible, et comment utiliser la recherche vectorielle sans lui faire une confiance aveugle.",
    },
  },

  stack: {
    eyebrow: "Stack",
    h2: { a: "Ce que j’utilise", b: "quand le travail est sérieux." },
    groups: { languages: "Langages", backend: "Backend", ai: "IA", data: "Données", infra: "Infrastructure", frontend: "Frontend" },
  },

  about: {
    eyebrow: "À propos",
    h2: { a: "J’ai commencé avec Django.", b: "Je suis resté pour les parties difficiles." },
    bio: {
      a: "J’ai commencé avec Django, j’ai été freelance pendant trois ans et j’ai rejoint Zebracat en 2024. ",
      b: "J’écris du Python depuis cinq ans, surtout des services Django et FastAPI avec des tâches de fond, de la recherche et assez de traçage pour comprendre pourquoi quelque chose a cassé. Un peu de Go aussi.",
    },
    nowLabel: "En ce moment",
    now: "Je lis AI Engineering de Chip Huyen, un chapitre par semaine, et j’écris un article pour chacun.",
    facts: [
      { b: "Licence en informatique", s: "Formation" },
      { b: "Persan, anglais", s: "Langues parlées" },
      { b: "Python, Go, TypeScript", s: "Langages de programmation" },
    ],
    portraitAlt: "Portrait de Mohamad Liyaghi",
    caption: "Ingénieur logiciel · Backend et IA",
  },

  contact: {
    eyebrow: "Contact",
    h2: { a: "Le plus simple pour me joindre,", b: "c’est l’e-mail." },
    socials: { github: "GitHub", linkedin: "LinkedIn", medium: "Medium", telegram: "Telegram" },
    page: {
      h1: { a: "Prenons contact.", b: "Le plus simple, c’est l’e-mail." },
      lede: "Une question sur ce que j’ai construit ou écrit, ou un projet pour lequel je serais la bonne personne : écrivez-moi. Je lis tout et je réponds en général sous quelques jours.",
      elsewhereH: "Ailleurs",
      cvH: "CV",
      cvP: "Une page, en anglais et en persan, en PDF ou en page web.",
    },
  },

  footer: {
    rights: (year: string) => `© ${year} Mohamad Liyaghi`,
    synced: (date: string) => `Articles synchronisés depuis Medium le ${date}`,
    build: (sha: string) => `Build ${sha}`,
    source: "Code source",
    pages: "Pages",
  },

  notFound: {
    eyebrow: "404",
    h1: "Cette page n’existe pas.",
    body: "Elle a peut-être été déplacée, ou le lien était erroné. Voici les pages qui existent :",
    home: "Aller à l’accueil",
  },

  seo: {
    home: {
      title: "Mohamad Liyaghi · Développeur backend et IA (Python, Go)",
      description:
        "Mohamad Liyaghi, ingénieur backend et IA chez Zebracat. Python, Go, Django, FastAPI et LLM, projets open source et un article presque chaque semaine.",
    },
    work: {
      title: "Parcours et CV · Mohamad Liyaghi, développeur backend",
      description:
        "Cinq ans de développement backend en Python et Go : IA chez Zebracat, sa CLI et ses SDK open source, et trois ans de missions Django et FastAPI.",
    },
    projects: {
      title: "Projets open source Django et FastAPI · Mohamad Liyaghi",
      description:
        "Des backends construits en open source avec Django, FastAPI, PostGIS, Elasticsearch et Celery, et Orchestrator, un instrument web joué avec les mains.",
    },
    articles: {
      title: "Articles sur l’ingénierie IA et les LLM · Mohamad Liyaghi",
      description:
        "Articles hebdomadaires (en anglais) sur l’ingénierie de l’IA, l’évaluation des LLM, le RAG, les prompts et le fine-tuning, et les habitudes à abandonner.",
    },
    contact: {
      title: "Contacter Mohamad Liyaghi · Ingénieur backend et IA",
      description:
        "Pour un projet backend, Python, Go ou IA, l’e-mail est le moyen le plus rapide de joindre Mohamad Liyaghi. Il est aussi sur GitHub, LinkedIn et Medium.",
    },
    notFound: { title: "Page introuvable · Mohamad Liyaghi" },
    articleSuffix: " · Mohamad Liyaghi",
    articleDescription: (summary: string) => summary,
    ogImageAlt: "Mohamad Liyaghi, ingénieur backend et IA : le titre à côté de trois fenêtres montrant son travail.",
    jobTitle: "Ingénieur logiciel IA",
    personDescription: "Ingénieur backend et IA, en Python et Go. Ingénieur logiciel IA chez Zebracat.",
  },
};
