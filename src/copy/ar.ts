import type { Copy } from "./en";
import { plural } from "./plural";

/**
 * Arabic counts: 3–10 take the plural, everything else the singular (with the
 * accusative ending on masculine nouns for 11–99). The digit always shows.
 * Numbers are Western digits (the locale is ar-u-nu-latn in src/i18n.ts), as
 * most of the copy sits next to Latin product names and code.
 */
const pl = (n: string, one: string, few: string, many = one) =>
  plural("ar", n, { zero: `# ${one}`, one: `# ${one}`, two: `# ${one}`, few: `# ${few}`, many: `# ${many}`, other: `# ${one}` });
/** Left-to-right mark: keeps a leading "@" or "$" on the left of a Latin name inside Arabic text. */
const LRM = "\u200E";
/** Right-to-left mark: the proof strip sets each item in <bdi>, which would otherwise read a line that starts with a Latin name as left to right. */
const RLM = "\u200F";

export const ar: Copy = {
  name: "Mohamad Liyaghi",
  skip: "انتقل إلى المحتوى",

  nav: {
    label: "القائمة الرئيسية",
    home: "الرئيسية",
    work: "الخبرة",
    projects: "المشاريع",
    articles: "المقالات",
    contact: "تواصل",
    resume: "السيرة الذاتية",
  },
  lang: {
    button: (name: string) => `اللغة: ${name}`,
    menu: "اختر اللغة",
    footer: "اللغات",
  },
  theme: { toLight: "التبديل إلى المظهر الفاتح", toDark: "التبديل إلى المظهر الداكن" },

  common: {
    sep: " · ",
    list: (items: string[]) => new Intl.ListFormat("ar", { type: "conjunction" }).format(items),
    minRead: (n: string) => `${pl(n, "دقيقة", "دقائق")} قراءة`,
    minShort: (n: string) => pl(n, "دقيقة", "دقائق"),
    chapter: (n: string) => `الفصل ${n}`,
    latest: "الأحدث",
    now: "الآن",
    range: (from: string, to: string) => `${from} – ${to}`,
    duration: (years: number, months: number) =>
      [
        years === 1 ? "سنة" : years === 2 ? "سنتان" : years ? pl(String(years), "سنة", "سنوات") : "",
        months === 1 ? "شهر" : months === 2 ? "شهران" : months ? pl(String(months), "شهر", "أشهر", "شهرًا") : "",
      ]
        .filter(Boolean)
        .join(" و"),
    remote: "عن بُعد",
    stars: (n: string) => pl(n, "نجمة", "نجوم"),
    forks: (n: string) => pl(n, "تفريعة", "تفريعات"),
    source: "الكود",
    seeAll: "عرض الكل",
    notWritten: "لم تُكتب بعد",
    copy: "نسخ",
    copied: "تم النسخ",
    copiedStatus: "تم نسخ عنوان البريد الإلكتروني",
    breadcrumb: "مسار التنقل",
  },

  hero: {
    pill: { before: "مهندس برمجيات للذكاء الاصطناعي في", org: "Zebracat" },
    title1: "مهندس باك إند وذكاء اصطناعي.",
    title2: "وما زلت أُطلق جديدًا",
    title2em: "كل أسبوع",
    title2end: ".",
    sub: {
      before: "أنا ",
      after:
        ". أعمل على الباك إند وميزات الذكاء الاصطناعي في Zebracat، وهو منتج لإنشاء الفيديو بالذكاء الاصطناعي، وأتولى صيانة أدواته مفتوحة المصدر للمطورين، وأنشر في معظم الأسابيع مقالة عن عادة يحسن بالمهندسين التخلي عنها.",
    },
    ctaWork: "اطّلع على أعمالي",
    ctaArticles: "اقرأ المقالات",
    note: (years: string) => `${pl(years, "سنة", "سنوات")} مع Python وGo`,
    resumePdf: "السيرة الذاتية (PDF)",
    stageLabel:
      "ثلاثة نماذج من أعماله: آلة Orchestrator الموسيقية في المتصفح، ولوحة Grafana لمشروع FoodAnywhere، وغلاف أحدث مقالة.",
    chipStars: (n: string) => pl(n, "نجمة", "نجوم"),
    chipStarsSub: (n: string) => `في ${pl(n, "مستودع", "مستودعات", "مستودعًا")}`,
    chipContribSub: "مساهمة هذا العام",
  },

  proof: {
    label: "أين يظهر العمل للعلن",
    pypi: `${RLM}zebracat على PyPI`,
    npm: `${RLM}${LRM}@zebracat/sdk على npm`,
    releases: "إصدارات zebracat-cli",
  },

  stats: {
    years: "سنوات في بناء البرمجيات",
    stars: "نجمة على GitHub",
    repos: "مستودعًا عامًا",
    articles: "مقالة منشورة",
    contributions: "مساهمة في العام الأخير",
  },

  work: {
    eyebrow: "الخبرة",
    h2: { a: "خمس سنوات،", b: "وفصلان." },
    lede: "اليوم في شركة منتجات، وقبلها ثلاث سنوات من العمل لحساب العملاء. علّمتني التجربتان أن أتحمّل مسؤولية الميزة من نموذج البيانات حتى النشر.",
    roles: {
      zebracat: {
        role: "مهندس برمجيات، ذكاء اصطناعي",
        org: "Zebracat · إنشاء الفيديو بالذكاء الاصطناعي",
        body: "تطوّر Zebracat برنامجًا لإنشاء الفيديو بالذكاء الاصطناعي. أعمل على الباك إند وميزات الذكاء الاصطناعي في المنتج، وعلى تطبيق الويب حين تحتاج الميزة إلى الطرفين. كتبت أيضًا أدوات المطورين مفتوحة المصدر الخاصة به وأتولى صيانتها.",
        chips: ["خدمات الباك إند وواجهات API", "ميزات الذكاء الاصطناعي", "تطبيق الويب"],
      },
      freelance: {
        role: "مطوّر Full-stack",
        org: "عمل حر · منتجات SaaS ومنتجات ويب للمستخدمين",
        body: "مشاريع للعملاء في منتجات SaaS ومنتجات ويب للمستخدمين، غالبًا Django أو FastAPI خلف React. كنت عادةً آخذ المنتج من أول commit حتى بيئة الإنتاج، وأتولى المصادقة وتخزين البيانات، ثم أبقى لصيانته.",
        chips: [],
      },
    },
    resume: {
      title: "السيرة الذاتية",
      sub: "صفحة واحدة بالإنجليزية والفارسية. بكالوريوس في علوم الحاسوب.",
      pdfEn: "PDF بالإنجليزية",
      pdfFa: "PDF بالفارسية",
      online: "اقرأها على الويب",
      onlineFa: "بالفارسية على الويب",
    },
    more: "الخبرة والسيرة الذاتية",
    page: {
      eyebrow: "الخبرة ونبذة عني",
      h1: { a: "مهندس باك إند وذكاء اصطناعي،", b: "منذ خمس سنوات." },
      lede: "أبني أنظمة الباك إند بلغتي Python وGo، وأدمج ميزات الذكاء الاصطناعي في منتجات حقيقية، وأحافظ على الأدوات مفتوحة المصدر من حولها في حالة جيدة. هذه الصفحة هي النسخة المفصّلة من سيرتي الذاتية.",
      timelineH: "الخبرة العملية",
      toolsH: { a: "المصدر المفتوح في العمل.", b: "أربع أدوات عامة أتولى صيانتها." },
      toolsLede: "أدوات المطورين من Zebracat متاحة للعموم على GitHub. أنا من كتبها، وأراجع كل تغيير فيها وأصدره بنفسي.",
      stackH: { a: "الأدوات.", b: "ما ألجأ إليه حين يكون العمل جادًا." },
      aboutH: { a: "نبذة عني.", b: "بدأت مع Django، وبقيت من أجل الأجزاء الصعبة." },
    },
  },

  oss: {
    eyebrow: "المصدر المفتوح في العمل",
    h2: { a: "أدوات المطورين من Zebracat", b: "متاحة للعموم، وأنا من يتولى صيانتها." },
    tools: {
      cli: {
        summary: "إنشاء الفيديو وتحريره وترجمته ونشره من الطرفية أو من CI، مع مخرجات JSON لوكلاء البرمجة.",
        facts: [
          "يعمل في الطرفية أو في CI أو داخل وكيل برمجة",
          "مدخلات JSON ومخرجات JSON، مع رموز خروج ثابتة",
          "يتحقق المثبّت من كل تنزيل بمقارنته بمجاميع التحقق الخاصة بالإصدار",
        ],
      },
      python: {
        summary: "حزمة SDK الرسمية للغة Python، مولّدة من مواصفة OpenAPI الخاصة بالـ API ومنشورة على PyPI.",
        facts: ["مولّدة من مواصفة OpenAPI الخاصة بالـ API", "منشورة على PyPI باسم zebracat"],
      },
      node: {
        summary: "حزمة SDK الرسمية لـ TypeScript وNode، مولّدة من المواصفة نفسها ومنشورة على npm.",
        facts: ["مولّدة من مواصفة OpenAPI نفسها", `منشورة على npm باسم ${LRM}@zebracat/sdk`, "تُصدر من CI عبر npm trusted publishing"],
      },
      skills: {
        summary: "مهارات للوكلاء وإعداد خادم MCP، لكي تتمكن Claude Code وCursor وCodex وGemini CLI من تخطيط الفيديو وإنشائه.",
        facts: ["مهارات تخطط للفيديو ثم تنشئه", "إعدادات خادم MCP مرفقة"],
      },
    },
    prs: (opened: string) => `${pl(opened, "طلب دمج", "طلبات دمج")} إلى هذه المستودعات الأربعة`,
    merged: (n: string) => `${n} منها مدموجة`,
    prsShort: (n: string) => pl(n, "طلب دمج", "طلبات دمج"),
  },

  projects: {
    eyebrow: "المشاريع",
    h2: { a: "أشياء بنيتها", b: "لأفهم كيف تعمل." },
    lede: "أنظمة باك إند فيها بحث ومهام في الخلفية وتتبّع، وآلة موسيقية تعزف عليها بيديك. كلها مفتوحة المصدر.",
    play: "اعزف في المتصفح",
    details: "كيف تعمل",
    all: "كل المشاريع",
    more: {
      title: "كل ما عدا ذلك على GitHub.",
      repos: "مستودعًا عامًا",
      stars: "نجمة",
      followers: "متابِعًا",
      first: "أول commit",
    },
    items: {
      orchestrator: {
        tagline: "آلة موسيقية في المتصفح تعزف عليها بيديك",
        summary:
          "آلة موسيقية في المتصفح تعزف عليها بيديك وفمك. يحوّل تتبّع اليدين مواضع الأصابع إلى أوتار ونغمات، ويعمل فمك المفتوح كأداة تحكم بالنَّفَس. يجري التتبّع والصوت على جهازك، ولا يُرفع أي شيء.",
        body: [
          "افتح الصفحة، واضغط Start، وارفع يديك. في وضع Chords تختار أصابع يدك اليسرى الوتر وتشكّله يدك اليمنى: كلما ارتفعت علا الصوت، وتختار أصابعها توزيع النغمات. في وضع Melody يختار ارتفاع طرف إصبعك نغمات منفردة ويعزفها فمك المفتوح.",
          "يتتبّع MediaPipe اليدين والوجه ويصنع Tone.js الصوت، وكلاهما على جهازك. لا حساب ولا باك إند ولا تحليلات، ولا تغادر أي صورة أو صوت المتصفح.",
        ],
        features: [
          "52 آلة مسجّلة ومركّبة في 11 عائلة",
          "أوضاع Chords وMelody والثيرمين لليد الثانية",
          "ثبّت إيماءة لكتم الصوت أو تغيير الآلة أو بدء الإيقاع",
          "شريط حيّ يعرض المقام والوتر والنغمات والإيقاع أثناء العزف",
        ],
        shots: ["صفحة بداية Orchestrator: «Play music out of thin air»، ويد متتبَّعة تختار نغمة."],
        diagram: "كيف يعمل Orchestrator: الكاميرا تغذّي تتبّع اليدين في MediaPipe، الذي يختار الأوتار والنغمات ويقرأ الفم كنَفَس ويقود صوت Tone.js.",
        seo: {
          title: "Orchestrator: اعزف الموسيقى بيديك في المتصفح",
          description:
            "آلة موسيقية في المتصفح بلغة TypeScript من Mohamad Liyaghi: تتبّع اليدين عبر MediaPipe يختار الأوتار والنغمات، وTone.js يعزف 52 آلة على جهازك.",
        },
      },
      foodanywhere: {
        tagline: "باك إند لتوصيل الطعام مع التتبّع ولوحات المراقبة",
        summary:
          "باك إند لخدمة توصيل طعام. يجد PostGIS المطاعم القريبة من العميل، وينفّذ Celery المهام البطيئة، ويأتي المستودع مع تتبّع Jaeger ولوحات Grafana لـ Kubernetes.",
        body: [
          "يسجّل البائعون مطاعمهم ويديرون قوائم الطعام؛ ويجد العملاء المطاعم القريبة منهم، ويملؤون السلة، ويطلبون. ينقسم التطبيق إلى المستخدمين والجلسات النشطة والمواقع والمطاعم والمنتجات والسلال والطلبات والمعاملات.",
          "يعمل على Docker وKubernetes. تغذّي Node Exporter وPromtail وLoki لوحة Grafana، وتذهب تتبّعات OpenTelemetry إلى Jaeger، فترى لماذا كان الطلب بطيئًا.",
        ],
        features: [
          "البحث عن المطاعم القريبة باستخدام PostgreSQL وPostGIS",
          "مصادقة JWT وسجل للجلسات النشطة لكل مستخدم",
          "عمّال Celery مع Redis وسيطًا وذاكرة تخزين مؤقت",
          "Grafana وLoki وJaeger مُعدّة لعنقود Kubernetes",
        ],
        shots: [
          "لوحة Node Exporter في Grafana: لوحات المعالج والذاكرة والشبكة والقرص للعنقود.",
          "مقاييس طلبات FoodAnywhere من OpenTelemetry في رسم بياني على Grafana.",
          "تتبّع Jaeger لطلب واحد في FoodAnywhere عبر كل مراحله.",
          "سجلات التطبيق التي جمعها Loki، مع البحث فيها عبر Grafana.",
        ],
        diagram: "بنية FoodAnywhere: يستدعي العملاء واجهة API مبنية بـ Django، وخلفها PostGIS وCelery مع Redis، وGrafana وJaeger للمراقبة.",
        seo: {
          title: "FoodAnywhere: باك إند توصيل طعام بـ Django وPostGIS",
          description:
            "باك إند مفتوح المصدر بـ Django من Mohamad Liyaghi: بحث جغرافي بـ PostGIS، وCelery وRedis، وKubernetes، وGrafana وLoki، وتتبّع عبر Jaeger.",
        },
      },
      "fast-commerce": {
        tagline: "واجهة API لمتجر متعدد البائعين بـ FastAPI",
        summary:
          "واجهة API لمتجر متعدد البائعين، يعرض فيه البائعون منتجاتهم ويطلب العملاء ويدفعون. SQLAlchemy وAlembic للبيانات، وCelery وRedis للعمل في الخلفية.",
        body: [
          "يسجّل المستخدمون ويمكنهم التقدّم ليصبحوا بائعين. يضيف البائعون المعتمدون المنتجات، ويقدّم العملاء الطلبات ويدفعون ثمنها. كل جزء (المصادقة، المستخدمون، البائعون، المنتجات، الطلبات، المدفوعات) وحدة مستقلة.",
          "يستخدم الباك إند FastAPI مع SQLAlchemy وAlembic على PostgreSQL، وCelery وRedis للعمل في الخلفية، ويعمل عبر Docker أو Kubernetes. وفي المستودع نفسه واجهة أمامية بـ React.",
        ],
        features: [
          "طلبات الانضمام كبائع مع خطوة موافقة",
          "الطلبات والمدفوعات في وحدات منفصلة",
          "ترحيلات Alembic لكل تغيير في المخطط",
          "ملفات Docker Compose وKubernetes",
        ],
        shots: [],
        diagram: "بنية fast-commerce: يستدعي العملاء خدمة FastAPI، وخلفها PostgreSQL وRedis وعمّال Celery.",
        seo: {
          title: "fast-commerce: واجهة API لمتجر إلكتروني بـ FastAPI وPython",
          description:
            "متجر متعدد البائعين مفتوح المصدر بـ FastAPI من Mohamad Liyaghi: بائعون ومنتجات وطلبات ومدفوعات على PostgreSQL وSQLAlchemy وCelery وRedis.",
        },
      },
      academymaster: {
        tagline: "واجهة API لإدارة أكاديمية بـ Django REST",
        summary:
          "واجهة API لإدارة أكاديمية: الدورات والمدرّسون والتسجيلات ونشاط الطلاب، مع صلاحيات حسب الدور. Elasticsearch للبحث، وCelery للمهام المجدولة.",
        body: [
          "يدير AcademyMaster دورات مؤسسة تعليمية ومدرّسيها وتسجيلاتها ونشاط طلابها، مع مستويات وصول مختلفة للمشرفين والمدرّسين والطلاب.",
          "مبني بـ Django وDjango REST Framework على PostgreSQL، مع Redis وCelery وCelery beat للمهام المجدولة وElasticsearch للبحث، وكله داخل Docker.",
        ],
        features: [
          "صلاحيات حسب الدور للمشرفين والمدرّسين والطلاب",
          "البحث في الدورات عبر Elasticsearch",
          "مهام مجدولة عبر Celery beat",
          "يعمل عبر Docker Compose",
        ],
        shots: [],
        diagram: "بنية AcademyMaster: يستدعي العملاء واجهة Django REST، وخلفها PostgreSQL وElasticsearch وCelery beat.",
        seo: {
          title: "AcademyMaster: واجهة Django REST API لإدارة أكاديمية",
          description:
            "مشروع مفتوح المصدر بـ Django REST Framework من Mohamad Liyaghi: دورات ومدرّسون وتسجيلات، مع بحث Elasticsearch ومهام Celery beat.",
        },
      },
      "tsuna-streaming": {
        tagline: "باك إند لبث الفيديو والموسيقى",
        summary:
          "باك إند لبث الفيديو والموسيقى: قنوات لها مشرفون وصلاحيات، وحسابات مميزة، وعدّادات للمشاهدات والأصوات تعيش في الذاكرة المؤقتة وتُزامَن مع قاعدة البيانات.",
        body: [
          "ينشئ المستخدمون القنوات، ويرفعون الفيديو والموسيقى، ويتابعون القنوات، ويصوّتون ويعلّقون. يمكن لمالك القناة إضافة مشرفين بصلاحيات محددة، وتحصل الحسابات المميزة على قنوات أكثر وملفات أكبر.",
          "تُحسب المشاهدات والأصوات أولًا في Redis، ثم ينقلها Celery إلى PostgreSQL وفق جدول، حتى لا يُرهق المحتوى الرائج قاعدة البيانات.",
        ],
        features: [
          "مشرفو قنوات بصلاحيات دقيقة",
          "حسابات عادية ومميزة بحدود مختلفة",
          "عدّادات المشاهدات والأصوات في Redis، يزامنها Celery",
          "Django REST Framework وPostgreSQL وDocker",
        ],
        shots: [],
        diagram: "بنية Tsuna-Streaming: يستدعي العملاء واجهة Django REST تعدّ المشاهدات في ذاكرة Redis المؤقتة، ويزامنها Celery مع PostgreSQL.",
        seo: {
          title: "Tsuna-Streaming: واجهة API لبث الفيديو والموسيقى بـ Django",
          description:
            "باك إند بث مفتوح المصدر من Mohamad Liyaghi بـ Django REST: قنوات ومشرفون وحسابات مميزة وعدّادات Redis يزامنها Celery.",
        },
      },
      fastquora: {
        tagline: "واجهة API للأسئلة والأجوبة بـ FastAPI",
        summary:
          "واجهة API للأسئلة والأجوبة. يتولى Elasticsearch البحث. تذهب الأصوات أولًا إلى Redis، ثم تكتبها مهمة في الخلفية إلى Postgres.",
        body: [
          "يطرح المستخدمون الأسئلة ويجيبون عنها ويصوّتون على الإجابات، ويجد البحث الأسئلة بالكلمات المفتاحية. يتبع الكود نمط repository، مع وحدات تحكم فوق المستودعات.",
          "يعمل FastAPI على PostgreSQL، مع Elasticsearch للبحث وRedis للأصوات. يرسل OpenTelemetry التتبّعات إلى Jaeger، وتشغّل GitHub Actions الاختبارات مع كل طلب دمج.",
        ],
        features: [
          "بحث نصي كامل في الأسئلة عبر Elasticsearch",
          "أصوات تتجمّع في Redis وتُكتب إلى Postgres في الخلفية",
          "تتبّعات في Jaeger عبر OpenTelemetry",
          "129 اختبارًا تعمل مع كل طلب دمج",
        ],
        shots: [
          "عرض Jaeger لتتبّعات طلبات FastQuora.",
          "هيكل مشروع FastQuora: الموجّهات ووحدات التحكم والمستودعات.",
          "تشغيل الاختبارات: نجح 129 اختبارًا في 1.47 ثانية.",
        ],
        diagram: "بنية FastQuora: يستدعي العملاء خدمة FastAPI تستخدم Elasticsearch وRedis وPostgreSQL، مع التتبّعات في Jaeger.",
        seo: {
          title: "FastQuora: واجهة API للأسئلة والأجوبة بـ FastAPI",
          description:
            "مشروع مفتوح المصدر بـ FastAPI من Mohamad Liyaghi: أسئلة وأجوبة وتصويت، وبحث عبر Elasticsearch، وRedis وOpenTelemetry وJaeger.",
        },
      },
    },
    page: {
      eyebrow: "المشاريع",
      h1: { a: "مشاريع مفتوحة المصدر،", b: "بنيتها لأفهم كيف تعمل الأشياء." },
      lede: "أنظمة باك إند بـ Django وFastAPI فيها بحث ومهام في الخلفية وتخزين مؤقت وتتبّع، وآلة موسيقية في المتصفح. كود كل منها على GitHub.",
      filterLabel: "تصفية حسب التقنية",
      all: "الكل",
      kinds: { typescript: "TypeScript", django: "Django", fastapi: "FastAPI" },
      featured: "مميز",
    },
    detail: {
      what: "ماذا يفعل",
      how: "كيف يعمل",
      shots: "لقطات الشاشة",
      architecture: "البنية",
      stack: "التقنيات",
      repo: "الكود على GitHub",
      live: "افتح النسخة الحية",
      next: "المشروع التالي",
      year: "السنة",
      back: "كل المشاريع",
    },
  },

  activity: {
    eyebrow: "النشاط",
    h2: { a: "عام على GitHub،", b: "نافذة لكل يوم." },
    total: (n: string) => pl(n, "مساهمة", "مساهمات"),
    sub: (days: string) => `في العام الأخير، خلال ${pl(days, "يوم", "أيام", "يومًا")} من 365. من تقويمي العام على GitHub.`,
    label: (from: string, to: string, n: string, days: string) =>
      `تقويم مساهماتي على GitHub من ${from} إلى ${to}: ${pl(n, "مساهمة", "مساهمات")}، ونشاط في ${pl(days, "يوم", "أيام", "يومًا")}.`,
    tip: (date: string, n: string) => `${date} · ${n}`,
    foot: "نافذة لكل يوم، وتزداد إضاءةً في الأيام الأكثر نشاطًا.",
    less: "أقل",
    more: "أكثر",
    milestones: {
      cli: "إنشاء مستودع zebracat-cli",
      firstArticle: "أول مقالة «Stop»",
      orchestrator: "إنشاء مستودع Orchestrator",
      sdks: "إتاحة حزمتي SDK لـ Python وNode للعموم",
      latestArticle: (n: string) => `نشر المقالة رقم ${n}`,
    },
    busiest: (n: string) => `الشهر الأكثر نشاطًا: ${n}`,
    upstream: { h: "طلبات دمج إلى مشاريع أخرى", open: "مفتوح", merged: "مدموج", all: "كل طلبات الدمج العامة" },
  },

  articles: {
    eyebrow: "المقالات",
    h2: { a: "مقالة كل أسبوع.", b: "كل عنوان يبدأ بكلمة" },
    h2em: "Stop",
    h2end: ".",
    lede: (n: string, hours: string) =>
      `${pl(n, "مقالة", "مقالات")} حتى الآن، نحو ${pl(hours, "ساعة", "ساعات")} من القراءة. تتناول كل مقالة عادة اكتسبها المهندسون وتبيّن ما يُفعل بدلًا منها. المقالات مكتوبة بالإنجليزية.`,
    read: "اقرأ المقالة",
    seriesH: "سلسلة AI Engineering",
    seriesP: "منذ أكتوبر 2026 أقرأ كتاب AI Engineering لـ Chip Huyen بمعدل فصل كل أسبوع، وأكتب مقالة عن كل فصل.",
    progress: (n: string, total: string) => `${n} من ${pl(total, "فصل", "فصول", "فصلًا")}`,
    reelLabel: "سلسلة AI Engineering، من الأحدث إلى الأقدم",
    earlierH: "مقالات سابقة",
    all: (n: string) => `كل المقالات (${n})`,
    onMedium: "Medium",
    mediumAll: "تابعني على Medium",
    page: {
      eyebrow: "المقالات",
      h1: { a: "مقالات عن هندسة الذكاء الاصطناعي،", b: "والعادات التي تستحق التخلي عنها." },
      lede: "أكتب بالإنجليزية على Medium في معظم الأسابيع. كل عنوان يبدأ بكلمة «Stop»: تتناول كل مقالة شيئًا يفعله المهندسون تلقائيًا وتبيّن ما يُفعل بدلًا منه.",
      filterLabel: "عرض",
      filters: { all: "الكل", series: "سلسلة AI Engineering", earlier: "السابقة" },
      chaptersH: "السلسلة فصلًا فصلًا",
      chaptersLede: "مقالة لكل فصل من كتاب AI Engineering لـ Chip Huyen. الفصول الباهتة لم تُكتب بعد.",
      listH: "كل المقالات",
    },
    detail: {
      readOnMedium: "اقرأ على Medium",
      cta: "المقالة كاملة على Medium، وقراءتها مجانية.",
      summaryH: "باختصار",
      published: "تاريخ النشر",
      reading: "مدة القراءة",
      series: "السلسلة",
      seriesName: "AI Engineering",
      prev: "الأحدث",
      next: "الأقدم",
      moreH: "مقالات أخرى",
      back: "كل المقالات",
      coverAlt: (title: string) => `غلاف مقالة ${title}`,
    },
    summaries: {
      "2341b33a56fd":
        "مساعد للمبالغ المستردة دُرّب على 10,000 تذكرة محلولة ما زال يعِد بأموال لا تُحوَّل أبدًا. تشرح المقالة كيف تجد الحالات الغائبة عن بياناتك، وتجمع حالات الخلاف قبل مزيد من التصنيفات، وتولّد التنوع الذي تحتاجه.",
      "6e3a1eddb2f0":
        "قبل الضبط الدقيق، اقرأ الطلب الذي فشل. تشرح المقالة ما الذي يجب أن يتعلمه النموذج فعلًا، ولماذا قد تنفد ذاكرة نموذج يتسع لوحدة GPU لديك، وما الذي يدرّبه LoRA، وأي تجربة تستحق أن تبدأ بها.",
      "0882a234d209":
        "ربط LLM بمستنداتك هو البداية، لا النظام. دليل مطوّل عن الفهرسة والاستعلام، والبحث بالكلمات المفتاحية مقابل البحث الدلالي، وتقسيم النص، وإعادة الترتيب، وإعادة صياغة الاستعلام، وكيف تحوّل الأدوات والتخطيط والذاكرة RAG إلى وكيل.",
      "777c617782c9":
        "البرومبت الأفضل لا يأتي من كلمات سحرية. كيف يتصرف التعلّم داخل السياق وبرومبت النظام وطول السياق فعلًا، ولماذا تتفوق التعليمات الواضحة على الحيل الذكية، وكيف تدير إصدارات البرومبت وتختبره وتحميه في بيئة الإنتاج.",
      "136ffd1dffec":
        "النموذج الأول في لوحة الترتيب قد يكون الخيار الخطأ لمنتجك. كيف تبني قمعًا للتقييم يفحص صحة المعلومات والأمان واتباع التعليمات والتكلفة وزمن الاستجابة، ومتى تختار API أو أوزانًا مفتوحة أو استضافة ذاتية.",
      "29408c043349":
        "الحيرة (perplexity) و‏pass@k ومقاييس التشابه والحكّام الآليون والترتيب الثنائي يقيس كل منها شيئًا مختلفًا. ماذا يخبرك كل مقياس، وأين يضللك، ولماذا لا تكون الإجابة الأكثر صقلًا هي الصحيحة دائمًا.",
      "d23b7bad6bf6":
        "البرومبت نفسه، وإجابة مختلفة. لماذا تحدد بيانات التدريب وحجم النموذج وما بعد التدريب وأسلوب أخذ العينات ما يكتبه LLM، وما الذي تغيّره فعلًا temperature و‏top-k و‏top-p.",
      "21b200d65fec":
        "عرض تجريبي يجيب عن عشرة أسئلة ليس منتجًا. كيف تتكامل النماذج الأساسية والتقييم والبرومبت وRAG والضبط الدقيق والبنية التحتية، ولماذا تمثل الـ10% الأخيرة معظم العمل.",
      fe52fd14ed22:
        "لم تعد Workers مجرد سكربتات أمام خادم. كيف تحوّل الـ bindings والـ service bindings منصة Cloudflare إلى منصة تطبيقات، ومتى يجعل التشغيل على الحافة الأمور أبطأ، وقائمة تحقق قبل الإنتاج.",
      f95653b9c3ff:
        "الإيرادات نظام يستطيع المهندسون قراءته أيضًا. لماذا لا تعني الميزات الأكثر مالًا أكثر، وكيف يظهر التفعيل والأخطاء في الأرقام، والمقاييس الأربعة التي تستحق أن تبقى أمام عينيك.",
      "9fb50db04d74":
        "حين يكتب وكلاء البرمجة معظم الكود، ينتقل عمل المهندس إلى المراجعة والتوجيه والحكم. نص قصير عن ألا تصبح أبطأ خطوة في فريقك.",
      "4f65530837b7":
        "خمس عشرة عادة للعمل مع وكلاء البرمجة كمهندس لا كمتفرج: كيف تعطي السياق، وتضع الحدود، وتتحقق من المخرجات، وتُبقي قاعدة الكود ملكك.",
      "3891150cbc97":
        "النماذج المفتوحة ليست خطوة إلى الوراء بالضرورة. كيف يعمل توجيه النماذج، ومتى يكون نموذج مفتوح أصغر هو الخيار الصحيح، وكيف ترسل كل طلب إلى النموذج الذي يناسبه.",
      c7a5240723cb:
        "التضمينات (embeddings) تضع النص في فضاء متجهي؛ لكنها لا تفهمه. ماذا يقيس التشابه فعلًا، ولماذا يخطئ بطرق متوقعة، وكيف تستخدم البحث المتجهي دون أن تثق به ثقة عمياء.",
    },
  },

  stack: {
    eyebrow: "الأدوات",
    h2: { a: "ما ألجأ إليه", b: "حين يكون العمل جادًا." },
    groups: { languages: "اللغات", backend: "الباك إند", ai: "الذكاء الاصطناعي", data: "البيانات", infra: "البنية التحتية", frontend: "الواجهة الأمامية" },
  },

  about: {
    eyebrow: "نبذة عني",
    h2: { a: "بدأت مع Django.", b: "وبقيت من أجل الأجزاء الصعبة." },
    bio: {
      a: "بدأت مع Django، وعملت مستقلًا ثلاث سنوات، وانضممت إلى Zebracat عام 2024. ",
      b: "أكتب Python منذ خمس سنوات، معظمها خدمات Django وFastAPI مع مهام في الخلفية وبحث وما يكفي من التتبّع لمعرفة سبب تعطّل شيء ما. وقليل من Go أيضًا.",
    },
    nowLabel: "حاليًا",
    now: "أقرأ كتاب AI Engineering لـ Chip Huyen، فصلًا كل أسبوع، وأكتب مقالة عن كل فصل.",
    facts: [
      { b: "بكالوريوس علوم الحاسوب", s: "التعليم" },
      { b: "الفارسية، الإنجليزية", s: "اللغات المحكية" },
      { b: "Python، Go، TypeScript", s: "لغات البرمجة" },
    ],
    portraitAlt: "صورة شخصية لـ Mohamad Liyaghi",
    caption: "مهندس برمجيات · باك إند وذكاء اصطناعي",
  },

  contact: {
    eyebrow: "تواصل",
    h2: { a: "البريد الإلكتروني", b: "أفضل طريقة للتواصل معي." },
    socials: { github: "GitHub", linkedin: "LinkedIn", medium: "Medium", telegram: "Telegram" },
    page: {
      h1: { a: "لنتواصل.", b: "البريد الإلكتروني أفضل طريقة." },
      lede: "لديك سؤال عن شيء بنيته أو كتبته، أو عمل تراني مناسبًا له؟ أرسل لي بريدًا إلكترونيًا. أقرأ كل الرسائل وأرد عادةً خلال أيام قليلة.",
      elsewhereH: "في أماكن أخرى",
      cvH: "السيرة الذاتية",
      cvP: "صفحة واحدة بالإنجليزية والفارسية، بصيغة PDF أو صفحة ويب.",
    },
  },

  footer: {
    rights: (year: string) => `© ${year} Mohamad Liyaghi`,
    synced: (date: string) => `مزامنة المقالات من Medium في ${date}`,
    build: (sha: string) => `الإصدار ${sha}`,
    source: "الكود المصدري",
    pages: "الصفحات",
  },

  notFound: {
    eyebrow: "404",
    h1: "هذه الصفحة غير موجودة هنا.",
    body: "ربما نُقلت، أو كان الرابط خاطئًا. هذه هي الصفحات الموجودة:",
    home: "الذهاب إلى الصفحة الرئيسية",
  },

  seo: {
    home: {
      title: "Mohamad Liyaghi · مهندس باك إند وذكاء اصطناعي (Python وGo)",
      description:
        "Mohamad Liyaghi، مهندس باك إند وذكاء اصطناعي في Zebracat. خبرة في Python وGo وDjango وFastAPI وLLM، ومشاريع مفتوحة المصدر، ومقالة جديدة كل أسبوع تقريبًا.",
    },
    work: {
      title: "الخبرة والسيرة الذاتية · Mohamad Liyaghi، مهندس باك إند",
      description:
        "خمس سنوات في تطوير الباك إند بـ Python وGo: ميزات الذكاء الاصطناعي في Zebracat، وأدوات CLI وSDK مفتوحة المصدر، وثلاث سنوات من مشاريع Django وFastAPI.",
    },
    projects: {
      title: "مشاريع Django وFastAPI مفتوحة المصدر · Mohamad Liyaghi",
      description:
        "أنظمة باك إند مفتوحة المصدر بـ Django وFastAPI وPostGIS وElasticsearch وCelery، وOrchestrator، آلة موسيقية في المتصفح تعزف عليها بيديك.",
    },
    articles: {
      title: "مقالات عن هندسة الذكاء الاصطناعي وLLM · Mohamad Liyaghi",
      description:
        "مقالات أسبوعية (بالإنجليزية) عن هندسة الذكاء الاصطناعي وتقييم نماذج LLM وRAG والبرومبت والضبط الدقيق، والعادات التي على مهندسي الباك إند تركها.",
    },
    contact: {
      title: "تواصل مع Mohamad Liyaghi · مهندس باك إند وذكاء اصطناعي",
      description:
        "البريد الإلكتروني أسرع طريقة للتواصل مع Mohamad Liyaghi بشأن أعمال الباك إند وPython وGo والذكاء الاصطناعي. وهو موجود أيضًا على GitHub وLinkedIn وMedium.",
    },
    notFound: { title: "الصفحة غير موجودة · Mohamad Liyaghi" },
    articleSuffix: " · Mohamad Liyaghi",
    articleDescription: (summary: string) => summary,
    ogImageAlt: "Mohamad Liyaghi، مهندس باك إند وذكاء اصطناعي: العنوان بجوار ثلاث نوافذ من أعماله.",
    jobTitle: "مهندس برمجيات، ذكاء اصطناعي",
    personDescription: "مهندس باك إند وذكاء اصطناعي يعمل بـ Python وGo. مهندس برمجيات للذكاء الاصطناعي في Zebracat.",
  },
};
