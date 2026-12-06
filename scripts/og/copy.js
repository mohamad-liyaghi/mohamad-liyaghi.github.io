/*
  Words on the share cards (public/og/og-<lang>.png), one entry per site
  language. In `line2`, *stars* mark the phrase drawn in the accent. `alt` is
  the image's alt text, for og:image:alt and twitter:image:alt in that
  language. No domain anywhere, so a move never needs a re-render.

  A classic script: og.html loads it from file:// and build.mjs imports it.
*/
globalThis.OG_COPY = {
  en: {
    dir: "ltr",
    name: "Mohamad Liyaghi",
    role: "Software Engineer, AI at <b>Zebracat</b>",
    line1: "Backend and AI engineer.",
    line2: "Still shipping *every week.*",
    alt: "Mohamad Liyaghi, backend and AI engineer at Zebracat. Beside the headline “Still shipping every week”, three of his screens: the Orchestrator web app, a Grafana dashboard and an article cover.",
  },
  fa: {
    dir: "rtl",
    name: "محمد لیاقی",
    role: "مهندس نرم‌افزار، هوش مصنوعی در <b>Zebracat</b>",
    line1: "مهندس بک‌اند و\u00a0هوش مصنوعی.",
    line2: "هنوز *هر هفته* چیزی منتشر می‌کنم.",
    alt: "محمد لیاقی، مهندس بک‌اند و هوش مصنوعی در Zebracat. کنار عنوان «هنوز هر هفته چیزی منتشر می‌کنم»، سه صفحه از کارهایش: اپ وب Orchestrator، یک داشبورد Grafana و جلد یک مقاله.",
  },
  ar: {
    dir: "rtl",
    name: "محمد لياقي",
    role: "مهندس برمجيات، ذكاء اصطناعي في <b>Zebracat</b>",
    line1: "مهندس أنظمة خلفية وذكاء اصطناعي.",
    line2: "وما زلت أُطلق جديدًا *كل أسبوع.*",
    alt: "محمد لياقي، مهندس أنظمة خلفية وذكاء اصطناعي في Zebracat. بجانب العنوان «وما زلت أُطلق جديدًا كل أسبوع»، ثلاث شاشات من أعماله: تطبيق الويب Orchestrator ولوحة Grafana وغلاف مقال.",
  },
  tr: {
    dir: "ltr",
    name: "Mohamad Liyaghi",
    role: "<b>Zebracat</b>’te Yazılım Mühendisi, Yapay Zekâ",
    line1: "Backend ve yapay zekâ mühendisi.",
    line2: "Hâlâ *her hafta* yeni bir şey yayında.",
    alt: "Mohamad Liyaghi, Zebracat’te backend ve yapay zekâ mühendisi. “Hâlâ her hafta yeni bir şey yayında” başlığının yanında üç ekranı: Orchestrator web uygulaması, bir Grafana panosu ve bir makale kapağı.",
  },
  de: {
    dir: "ltr",
    name: "Mohamad Liyaghi",
    role: "Software Engineer, KI bei <b>Zebracat</b>",
    line1: "Backend- und\u00a0KI-Entwickler.",
    line2: "Und ich liefere *jede Woche.*",
    alt: "Mohamad Liyaghi, Backend- und KI-Entwickler bei Zebracat. Neben der Überschrift „Und ich liefere jede Woche“ drei seiner Bildschirme: die Web-App Orchestrator, ein Grafana-Dashboard und ein Artikel-Cover.",
  },
  fr: {
    dir: "ltr",
    name: "Mohamad Liyaghi",
    role: "Ingénieur logiciel, IA chez <b>Zebracat</b>",
    line1: "Ingénieur backend et IA.",
    line2: "Je livre encore *chaque semaine.*",
    alt: "Mohamad Liyaghi, ingénieur backend et IA chez Zebracat. À côté du titre « Je livre encore chaque semaine », trois de ses écrans : l’application web Orchestrator, un tableau de bord Grafana et la couverture d’un article.",
  },
  es: {
    dir: "ltr",
    name: "Mohamad Liyaghi",
    role: "Ingeniero de software, IA en <b>Zebracat</b>",
    line1: "Ingeniero backend y\u00a0de\u00a0IA.",
    line2: "Sigo lanzando algo *cada semana.*",
    alt: "Mohamad Liyaghi, ingeniero backend y de IA en Zebracat. Junto al titular «Sigo lanzando algo cada semana», tres de sus pantallas: la aplicación web Orchestrator, un panel de Grafana y la portada de un artículo.",
  },
  ru: {
    dir: "ltr",
    name: "Мохамад Лияги",
    role: "Инженер-программист, AI в <b>Zebracat</b>",
    line1: "Бэкенд- и\u00a0AI-инженер.",
    line2: "И\u00a0всё ещё выпускаю *каждую неделю.*",
    alt: "Мохамад Лияги, бэкенд- и AI-инженер в Zebracat. Рядом с заголовком «И всё ещё выпускаю каждую неделю» три его экрана: веб-приложение Orchestrator, дашборд Grafana и обложка статьи.",
  },
};
