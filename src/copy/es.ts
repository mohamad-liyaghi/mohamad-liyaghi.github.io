import type { Copy } from "./en";
import { plural } from "./plural";

const pl = (n: string, one: string, other: string) => plural("es", n, { one, other });

export const es: Copy = {
  name: "Mohamad Liyaghi",
  skip: "Saltar al contenido",

  nav: {
    label: "Principal",
    home: "Inicio",
    work: "Trayectoria",
    projects: "Proyectos",
    articles: "Artículos",
    contact: "Contacto",
    resume: "CV",
  },
  lang: {
    button: (name: string) => `Idioma: ${name}`,
    menu: "Elegir idioma",
    footer: "Idiomas",
  },
  theme: { toLight: "Cambiar al tema claro", toDark: "Cambiar al tema oscuro" },

  common: {
    sep: " · ",
    list: (items: string[]) => new Intl.ListFormat("es", { type: "conjunction" }).format(items),
    minRead: (n: string) => `${n} min de lectura`,
    minShort: (n: string) => `${n} min`,
    chapter: (n: string) => `Capítulo ${n}`,
    latest: "Lo último",
    now: "actualidad",
    range: (from: string, to: string) => `${from} – ${to}`,
    duration: (years: number, months: number) =>
      [years ? `${years} año${years > 1 ? "s" : ""}` : "", months ? `${months} mes${months > 1 ? "es" : ""}` : ""]
        .filter(Boolean)
        .join(" "),
    remote: "En remoto",
    stars: (n: string) => pl(n, "# estrella", "# estrellas"),
    forks: (n: string) => pl(n, "# fork", "# forks"),
    source: "Código",
    seeAll: "Ver todo",
    notWritten: "Aún sin escribir",
    copy: "Copiar",
    copied: "Copiado",
    copiedStatus: "Dirección de correo copiada",
    breadcrumb: "Ruta de navegación",
  },

  hero: {
    pill: { before: "Ingeniero de software de IA en", org: "Zebracat" },
    title1: "Ingeniero backend y de IA.",
    title2: "Cada semana,",
    title2em: "algo nuevo",
    title2end: ".",
    sub: {
      before: "Soy ",
      after:
        ". En Zebracat, un producto de vídeo con IA, trabajo en el backend y en las funciones de IA, y mantengo sus herramientas de código abierto para desarrolladores. Casi todas las semanas publico además un artículo sobre un hábito que los ingenieros deberían dejar.",
    },
    ctaWork: "Ver la trayectoria",
    ctaArticles: "Leer los artículos",
    note: (years: string) => `${years} años de Python, algo de Go`,
    resumePdf: "CV (PDF)",
    show: {
      label: "Por dónde empezar: qué hago y qué trabajo ver primero",
      featured: "Código abierto destacado",
      doH: "Qué hago",
      do: {
        backend: { t: "APIs de backend", d: "Servicios y APIs en Python y Go, con Django y FastAPI." },
        ai: { t: "Funciones de IA", d: "Funciones con LLM que aguantan en producción: recuperación (RAG), llamadas a herramientas, salida estructurada y evaluación." },
        data: { t: "Búsqueda, tareas y datos", d: "PostgreSQL, Redis y Elasticsearch, y Celery para las tareas lentas." },
        ship: { t: "Ponerlo en producción", d: "Docker, Kubernetes y CI, con trazas y paneles para verlo funcionar." },
      },
      stars: (stars: string, repos: string) => `${pl(stars, "# estrella", "# estrellas")} en ${pl(repos, "# repositorio", "# repositorios")}`,
      contrib: (n: string) => `${pl(n, "# contribución", "# contribuciones")} en el último año`,
      latest: "Último artículo",
      articles: (n: string) => pl(n, "# artículo publicado", "# artículos publicados"),
      oss: "Código abierto en Zebracat",
      ossH: "Las herramientas públicas de Zebracat para desarrolladores, hechas para agentes de código",
      prs: (opened: string, merged: string) => `${pl(opened, "# pull request", "# pull requests")}, ${merged} fusionadas`,
    },
  },

  stats: {
    years: "años creando software",
    stars: "estrellas en GitHub",
    repos: "repositorios públicos",
    articles: "artículos publicados",
    contributions: "contribuciones en el último año",
  },

  work: {
    eyebrow: "Trayectoria",
    h2: { a: "Cinco años,", b: "dos etapas." },
    lede: "Tres años de proyectos para clientes y después una empresa de producto. Las dos etapas me enseñaron a hacerme cargo de una función desde el modelo de datos hasta el despliegue.",
    roles: {
      zebracat: {
        role: "Ingeniero de software de IA",
        org: "Zebracat · generación de vídeo con IA",
        body: "Zebracat desarrolla software de generación de vídeo con IA. Trabajo en el backend y las funciones de IA del producto, y en la aplicación web cuando una función necesita ambos lados. También escribí y mantengo sus herramientas de código abierto para desarrolladores.",
        chips: ["Servicios backend y APIs", "Funciones de IA", "Aplicación web"],
      },
      freelance: {
        role: "Desarrollador full stack",
        org: "Freelance · productos SaaS y web",
        body: "Desarrollé productos SaaS y web para clientes, sobre todo con Django o FastAPI detrás de React. Solía llevar un producto del primer commit a producción y después me quedaba a mantenerlo. La autenticación y el almacenamiento de datos corrían de mi cuenta.",
        chips: [],
      },
    },
    resume: {
      title: "CV",
      sub: "Una página, en inglés y en persa. Grado en Informática.",
      pdfEn: "PDF en inglés",
      pdfFa: "PDF en persa",
      online: "Leer en línea",
      onlineFa: "En persa, en línea",
    },
    more: "Trayectoria y CV",
    page: {
      eyebrow: "Trayectoria y perfil",
      h1: { a: "Ingeniero backend y de IA,", b: "con cinco años de experiencia." },
      lede: "Escribo backends en Python y Go y llevo funciones de IA a productos que la gente usa. También mantengo las herramientas de código abierto que los rodean. Esta página es la versión larga de mi CV.",
      timelineH: "Experiencia",
      toolsH: { a: "Código abierto en Zebracat.", b: "Cuatro herramientas públicas que mantengo." },
      toolsLede: "Las herramientas para desarrolladores de Zebracat son públicas en GitHub. Las escribí yo y reviso y publico cada cambio.",
      stackH: { a: "Stack.", b: "Lo que uso cuando el trabajo va en serio." },
      aboutH: { a: "Sobre mí.", b: "Empecé con Django y me quedé por los problemas difíciles." },
    },
  },

  oss: {
    eyebrow: "Código abierto en Zebracat",
    h2: { a: "Hechas para agentes de código,", b: "y hechas con ellos." },
    lede: "Escribí y mantengo las herramientas públicas de Zebracat para desarrolladores. Sus primeros usuarios son agentes: cada comando de la CLI puede responder en JSON, los dos SDK se generan a partir de la especificación de la API y las skills funcionan en cuatro agentes de código.",
    proof: {
      releases: (n: string) => pl(n, "versión de la CLI desde junio de 2026", "versiones de la CLI desde junio de 2026"),
      prs: (n: string, merged: string) => `${pl(n, "pull request", "pull requests")} a los cuatro repositorios, ${merged} fusionadas`,
      agents: (n: string) => pl(n, "agente de código donde funcionan las skills", "agentes de código donde funcionan las skills"),
      ops: (n: string) => pl(n, "operación de la API en cada SDK generado", "operaciones de la API en cada SDK generado"),
    },
    tools: {
      cli: {
        summary: "Crea, edita, traduce y publica vídeos desde una terminal, desde CI o desde dentro de un agente de código. Cada comando puede responder en JSON.",
        facts: ["--json en cada comando, con códigos de salida estables", "Los scripts y los agentes nunca se quedan esperando una respuesta", "Se instala con curl o npm y comprueba cada descarga con las sumas de verificación de la versión"],
      },
      python: {
        summary: "El SDK oficial de Python, generado a partir de la especificación OpenAPI de la API y publicado en PyPI.",
        facts: ["Generado a partir de la especificación OpenAPI, operación por operación", "Publicado en PyPI como zebracat"],
      },
      node: {
        summary: "El SDK oficial para TypeScript y Node, generado a partir de la misma especificación y publicado en npm.",
        facts: ["Generado a partir de la misma especificación OpenAPI", "Publicado en npm como @zebracat/sdk", "Publicado desde CI con npm trusted publishing"],
      },
      skills: {
        summary: "Skills para agentes y configuración del servidor MCP, para que Claude Code, Cursor, Codex y Gemini CLI puedan planificar un vídeo y luego crearlo.",
        facts: ["Siete skills que planifican un vídeo y luego lo crean", "Configuración del servidor MCP, con un server.json para el MCP Registry", "Se instala como plugin de Claude Code o extensión de Gemini CLI"],
      },
    },
    how: {
      h: "Trabajo con agentes de código todos los días.",
      p: "Los agentes escriben el código. Yo escribo la especificación y las comprobaciones, reviso lo que entregan y decido qué se publica. También escribo artículos sobre esta forma de trabajar.",
      upstream: "Upstream: pull requests para listar el servidor MCP donde buscan los agentes",
      read: "Dos artículos sobre cómo trabajo",
    },
  },

  projects: {
    eyebrow: "Proyectos",
    h2: { a: "Cosas que construí", b: "para entender cómo funcionan." },
    lede: "Backends con búsqueda, tareas en segundo plano y trazas, y un instrumento que se toca con las manos. Todo es de código abierto.",
    play: "Tocar en el navegador",
    details: "Cómo funciona",
    all: "Todos los proyectos",
    more: {
      title: "Todo lo demás está en GitHub.",
      repos: "repositorios públicos",
      stars: "estrellas",
      followers: "seguidores",
      first: "primer commit",
    },
    items: {
      orchestrator: {
        tagline: "Un instrumento en el navegador que se toca con las manos",
        summary:
          "Un instrumento en el navegador que se toca con las manos y la boca. El seguimiento de manos convierte la posición de los dedos en acordes y notas, y la boca abierta funciona como un controlador de soplo. El seguimiento y el audio se ejecutan en tu dispositivo y no se sube nada.",
        body: [
          "Abre la página, pulsa Start y levanta las manos. En el modo Chords, los dedos de la mano izquierda eligen el acorde y la derecha le da forma: cuanto más alta, más fuerte, y sus dedos eligen la disposición. En el modo Melody, la altura de la punta del dedo elige notas sueltas y la boca abierta las toca.",
          "MediaPipe sigue las manos y la cara y Tone.js genera el sonido, ambos en tu dispositivo. No hay cuenta, ni backend, ni analítica, y ni la imagen ni el sonido salen del navegador.",
        ],
        features: [
          "52 instrumentos sampleados y sintetizados en 11 familias",
          "Modos Chords, Melody y theremín para la segunda mano",
          "Mantén un gesto para silenciar, cambiar de instrumento o iniciar el ritmo",
          "Una barra en vivo muestra la tonalidad, el acorde, las notas y el tempo mientras tocas",
        ],
        shots: ["La página de inicio de Orchestrator: «Play music out of thin air», con una mano detectada que elige una nota."],
        diagram: "Cómo funciona Orchestrator: la cámara alimenta el seguimiento de manos de MediaPipe, que elige acordes y notas, lee la boca como soplo y controla el audio de Tone.js.",
        seo: {
          title: "Orchestrator: toca música con las manos en el navegador",
          description:
            "Un instrumento web en TypeScript de Mohamad Liyaghi: el seguimiento de manos de MediaPipe elige acordes y notas y Tone.js toca 52 instrumentos en local.",
        },
      },
      foodanywhere: {
        tagline: "Un backend de comida a domicilio con trazas y paneles",
        summary:
          "Un backend de comida a domicilio. PostGIS encuentra restaurantes cerca del cliente y Celery ejecuta las tareas lentas. El repositorio incluye además trazas de Jaeger y paneles de Grafana para Kubernetes.",
        body: [
          "Los vendedores registran restaurantes y gestionan sus menús; los clientes encuentran restaurantes cercanos, llenan el carrito y hacen el pedido. La aplicación se divide en usuarios, sesiones activas, ubicaciones, restaurantes, productos, carritos, pedidos y transacciones.",
          "Funciona con Docker y Kubernetes. Node Exporter, Promtail y Loki alimentan Grafana, y las trazas de OpenTelemetry van a Jaeger, así puedes ver por qué una petición fue lenta.",
        ],
        features: [
          "Búsqueda de restaurantes cercanos con PostgreSQL y PostGIS",
          "Autenticación JWT y registro de las sesiones activas de cada usuario",
          "Workers de Celery con Redis como broker y caché",
          "Grafana, Loki y Jaeger configurados para el clúster de Kubernetes",
        ],
        shots: [
          "El panel de Node Exporter en Grafana: CPU, memoria, red y disco del clúster.",
          "Métricas de peticiones de FoodAnywhere con OpenTelemetry, en gráficas de Grafana.",
          "Una traza de Jaeger de una petición de FoodAnywhere a lo largo de sus spans.",
          "Logs de la aplicación recogidos por Loki y consultados en Grafana.",
        ],
        diagram: "Arquitectura de FoodAnywhere: los clientes llaman a una API de Django apoyada en PostGIS, Celery con Redis, y Grafana y Jaeger para la monitorización.",
        seo: {
          title: "FoodAnywhere: backend en Django para comida a domicilio",
          description:
            "Un backend de código abierto en Django de Mohamad Liyaghi: búsqueda por cercanía con PostGIS, Celery y Redis, Kubernetes, Grafana, Loki y Jaeger.",
        },
      },
      "fast-commerce": {
        tagline: "Una API de marketplace en FastAPI",
        summary:
          "Una API de marketplace donde los vendedores publican productos y los clientes piden y pagan. SQLAlchemy y Alembic se ocupan de los datos; Celery y Redis, del trabajo en segundo plano.",
        body: [
          "Los usuarios se registran y pueden solicitar ser vendedores. Los vendedores aprobados añaden productos, y los clientes hacen pedidos y los pagan. Cada parte (autenticación, usuarios, vendedores, productos, pedidos, pagos) es su propio módulo.",
          "El backend usa FastAPI con SQLAlchemy y Alembic sobre PostgreSQL, Celery y Redis para el trabajo en segundo plano, y se ejecuta con Docker o Kubernetes. En el mismo repositorio hay un frontend en React.",
        ],
        features: [
          "Solicitudes de vendedor con un paso de aprobación",
          "Pedidos y pagos en módulos separados",
          "Migraciones de Alembic para cada cambio de esquema",
          "Manifiestos de Docker Compose y Kubernetes",
        ],
        shots: [],
        diagram: "Arquitectura de fast-commerce: los clientes llaman a un servicio FastAPI apoyado en PostgreSQL, Redis y workers de Celery.",
        seo: {
          title: "fast-commerce: API de marketplace con FastAPI y Python",
          description:
            "Un marketplace de código abierto en FastAPI de Mohamad Liyaghi: vendedores, productos, pedidos y pagos con PostgreSQL, SQLAlchemy, Celery y Redis.",
        },
      },
      academymaster: {
        tagline: "Una API de gestión académica en Django REST",
        summary:
          "Una API para gestionar una academia. Lleva los cursos, los profesores, las matrículas y la actividad de los alumnos, y cada rol tiene sus propios permisos. Elasticsearch se encarga de la búsqueda y Celery de las tareas programadas.",
        body: [
          "AcademyMaster gestiona los cursos, profesores, matrículas y la actividad de los alumnos de un centro educativo, con distintos niveles de acceso para administradores, profesores y alumnos.",
          "Está hecho con Django y Django REST Framework sobre PostgreSQL, con Redis, Celery y Celery beat para las tareas programadas y Elasticsearch para la búsqueda, todo en Docker.",
        ],
        features: [
          "Acceso por roles para administradores, profesores y alumnos",
          "Búsqueda de cursos con Elasticsearch",
          "Tareas programadas con Celery beat",
          "Se ejecuta con Docker Compose",
        ],
        shots: [],
        diagram: "Arquitectura de AcademyMaster: los clientes llaman a una API de Django REST apoyada en PostgreSQL, Elasticsearch y Celery beat.",
        seo: {
          title: "AcademyMaster: API en Django REST para gestión académica",
          description:
            "Un proyecto de código abierto en Django REST Framework de Mohamad Liyaghi: cursos, profesores y matrículas, con búsqueda en Elasticsearch y Celery beat.",
        },
      },
      "tsuna-streaming": {
        tagline: "Un backend de streaming de vídeo y música",
        summary:
          "Un backend de streaming de vídeo y música. Los dueños de los canales añaden administradores con sus propios permisos, y las cuentas premium tienen límites más altos. Los contadores de visitas y votos se guardan en la caché antes de sincronizarse con la base de datos.",
        body: [
          "Los usuarios crean canales, suben vídeos y música, siguen canales, votan y comentan. Los dueños de un canal pueden añadir administradores con permisos concretos, y las cuentas premium tienen más canales y archivos más grandes.",
          "Las visitas y los votos se cuentan primero en Redis y Celery los sincroniza con PostgreSQL de forma periódica, para que el contenido popular no sature la base de datos.",
        ],
        features: [
          "Administradores de canal con permisos detallados",
          "Cuentas normales y premium con límites distintos",
          "Contadores de visitas y votos en Redis, sincronizados por Celery",
          "Django REST Framework, PostgreSQL y Docker",
        ],
        shots: [],
        diagram: "Arquitectura de Tsuna-Streaming: los clientes llaman a una API de Django REST que cuenta las visitas en una caché de Redis, que Celery sincroniza con PostgreSQL.",
        seo: {
          title: "Tsuna-Streaming: streaming de vídeo y música con Django",
          description:
            "Un backend de streaming de código abierto de Mohamad Liyaghi en Django REST: canales, administradores, cuentas premium y contadores en Redis con Celery.",
        },
      },
      fastquora: {
        tagline: "Una API de preguntas y respuestas en FastAPI",
        summary:
          "Una API de preguntas y respuestas. Elasticsearch se encarga de la búsqueda. Los votos van primero a Redis y una tarea en segundo plano los escribe en Postgres.",
        body: [
          "Los usuarios hacen preguntas, las responden y votan las respuestas, y la búsqueda encuentra preguntas por palabra clave. El código sigue el patrón repository, con controladores sobre los repositorios.",
          "FastAPI corre sobre PostgreSQL, con Elasticsearch para la búsqueda y Redis para los votos. OpenTelemetry envía las trazas a Jaeger y GitHub Actions ejecuta los tests en cada pull request.",
        ],
        features: [
          "Búsqueda de texto completo en las preguntas con Elasticsearch",
          "Votos acumulados en Redis y escritos en Postgres en segundo plano",
          "Trazas en Jaeger con OpenTelemetry",
          "129 tests que se ejecutan en cada pull request",
        ],
        shots: [
          "Una vista de Jaeger con las trazas de peticiones de FastQuora.",
          "La estructura del proyecto FastQuora: routers, controladores y repositorios.",
          "La ejecución de los tests: 129 tests superados en 1,47 segundos.",
        ],
        diagram: "Arquitectura de FastQuora: los clientes llaman a un servicio FastAPI que usa Elasticsearch, Redis y PostgreSQL, con trazas en Jaeger.",
        seo: {
          title: "FastQuora: API de preguntas y respuestas con FastAPI",
          description:
            "Un proyecto de código abierto en FastAPI de Mohamad Liyaghi: preguntas, respuestas y votos, búsqueda con Elasticsearch, Redis, OpenTelemetry y Jaeger.",
        },
      },
    },
    page: {
      eyebrow: "Proyectos",
      h1: { a: "Proyectos de código abierto,", b: "hechos para entender cómo funcionan las cosas." },
      lede: "Backends en Django y FastAPI con búsqueda, tareas en segundo plano, caché y trazas, y un instrumento en el navegador. El código de todos está en GitHub.",
      filterLabel: "Filtrar por tecnología",
      all: "Todos",
      kinds: { typescript: "TypeScript", django: "Django", fastapi: "FastAPI" },
      featured: "Destacado",
    },
    detail: {
      what: "Qué hace",
      how: "Cómo funciona",
      shots: "Capturas",
      architecture: "Arquitectura",
      stack: "Tecnologías",
      repo: "Código en GitHub",
      live: "Abrir la demo",
      next: "Siguiente proyecto",
      year: "Año",
      back: "Todos los proyectos",
    },
  },

  activity: {
    eyebrow: "Actividad",
    h2: { a: "Un año en GitHub,", b: "una ventana por día." },
    total: (n: string) => pl(n, "# contribución", "# contribuciones"),
    sub: (days: string) => `en el último año, en ${days} de 365 días. Según mi calendario público de GitHub.`,
    label: (from: string, to: string, n: string, days: string) =>
      `Mi calendario de contribuciones en GitHub del ${from} al ${to}: ${n} contribuciones, con actividad en ${days} días.`,
    tip: (date: string, n: string) => `${date} · ${n}`,
    foot: "Una ventana por día, más brillante cuanto más actividad.",
    less: "Menos",
    more: "Más",
    milestones: {
      cli: "Se crea el repositorio zebracat-cli",
      firstArticle: "Primer artículo «Stop»",
      orchestrator: "Se crea el repositorio Orchestrator",
      sdks: "Los SDK de Python y Node se hacen públicos",
      latestArticle: (n: string) => `Se publica el artículo ${n}`,
    },
    busiest: (n: string) => `Mes más activo: ${n}`,
    upstream: { h: "Pull requests a otros proyectos", open: "Abierta", merged: "Fusionada", all: "Todas las pull requests públicas" },
  },

  articles: {
    eyebrow: "Artículos",
    h2: { a: "Uno por semana.", b: "Todos los títulos empiezan por" },
    h2em: "Stop",
    h2end: ".",
    lede: (n: string, hours: string) =>
      `${n} artículos hasta ahora, unas ${hours} horas de lectura. Cada uno toma un hábito que los ingenieros han adoptado y muestra qué hacer en su lugar. Los artículos están en inglés.`,
    read: "Leer el artículo",
    seriesH: "La serie AI Engineering",
    seriesP: "Desde octubre de 2026 leo AI Engineering, de Chip Huyen, a razón de un capítulo por semana, y escribo un artículo sobre cada uno.",
    progress: (n: string, total: string) => `${n} de ${total} capítulos`,
    reelLabel: "Serie AI Engineering, de más reciente a más antiguo",
    earlierH: "Artículos anteriores",
    all: (n: string) => `Los ${n} artículos`,
    onMedium: "Medium",
    mediumAll: "Seguir en Medium",
    page: {
      eyebrow: "Artículos",
      h1: { a: "Artículos sobre ingeniería de IA", b: "y los hábitos que conviene dejar." },
      lede: "Escribo en Medium casi todas las semanas, en inglés. Todos los títulos empiezan por «Stop» porque cada artículo trata de algo que los ingenieros hacen por inercia, y de lo que hago yo en su lugar.",
      filterLabel: "Mostrar",
      filters: { all: "Todos", series: "Serie AI Engineering", earlier: "Anteriores" },
      chaptersH: "La serie, capítulo a capítulo",
      chaptersLede: "Un artículo por cada capítulo de AI Engineering, de Chip Huyen. Los capítulos atenuados aún no están escritos.",
      listH: "Todos los artículos",
    },
    detail: {
      readOnMedium: "Leer en Medium",
      cta: "El artículo completo está en Medium y se puede leer gratis.",
      summaryH: "En resumen",
      published: "Publicado",
      reading: "Tiempo de lectura",
      series: "Serie",
      seriesName: "AI Engineering",
      prev: "Más reciente",
      next: "Más antiguo",
      moreH: "Más artículos",
      back: "Todos los artículos",
      coverAlt: (title: string) => `Portada de ${title}`,
    },
    summaries: {
      "2341b33a56fd":
        "Un asistente de reembolsos entrenado con 10.000 tickets resueltos sigue prometiendo dinero que nunca llega. El artículo va de cobertura: encontrar los casos que faltan en tus datos, reunir los desacuerdos antes de añadir más etiquetas y generar la variedad que te falta.",
      "6e3a1eddb2f0":
        "Antes de hacer fine-tuning, lee la petición que falló. El artículo aclara qué tiene que aprender el modelo, explica por qué un modelo que cabe en tu GPU puede quedarse sin memoria y qué entrena LoRA, y elige el primer experimento.",
      "0882a234d209":
        "Conectar un LLM a tus documentos es solo el principio. Esta guía larga cubre la indexación y las consultas, la búsqueda por palabras clave y la semántica, el chunking, el reranking y la reescritura de consultas. También muestra cómo las herramientas, la planificación y la memoria convierten un RAG en un agente.",
      "777c617782c9":
        "Los buenos prompts no salen de palabras mágicas. Repaso cómo se comportan el aprendizaje en contexto, los prompts de sistema y la longitud del contexto, y por qué una instrucción clara gana a un truco ingenioso. El artículo cubre también los prompts en producción: versionarlos, probarlos y defenderlos.",
      "136ffd1dffec":
        "El primer modelo de una clasificación puede ser el equivocado para tu producto. El artículo construye un embudo de evaluación que comprueba la veracidad, la seguridad, el seguimiento de instrucciones, el coste y la latencia, y explica cuándo conviene una API, pesos abiertos o alojamiento propio.",
      "29408c043349":
        "Perplejidad, pass@k, puntuaciones de similitud, jueces de IA y rankings por pares miden cosas distintas. De cada métrica explico qué te dice y dónde te engaña. La respuesta más pulida no siempre es la correcta.",
      d23b7bad6bf6:
        "Mismo prompt, respuesta distinta. Los datos de entrenamiento, el tamaño del modelo, el posentrenamiento y el muestreo deciden lo que escribe un LLM. El artículo explica cada uno, y qué cambian temperature, top-k y top-p.",
      "21b200d65fec":
        "Una demo que responde diez preguntas no es un producto. El artículo muestra cómo encajan los modelos fundacionales, la evaluación, los prompts, RAG, el fine-tuning y la infraestructura, y por qué el último 10 % es la mayor parte del trabajo.",
      fe52fd14ed22:
        "Los Workers eran scripts delante de un servidor. Con los bindings y los service bindings, Cloudflare es ahora una plataforma sobre la que se puede construir una aplicación entera. El artículo explica también cuándo ejecutar en el edge hace las cosas más lentas, e incluye una lista de comprobación antes de producción.",
      f95653b9c3ff:
        "Un ingeniero puede leer los ingresos como cualquier otro sistema. Más funciones no significan más dinero. El artículo muestra dónde aparecen la activación y los errores en los números y elige cuatro métricas que conviene tener a la vista.",
      "9fb50db04d74":
        "Cuando los agentes de programación escriben la mayor parte del código, el trabajo del ingeniero pasa a ser revisar, dirigir y decidir. Un texto breve sobre cómo no convertirte en el paso más lento de tu propio equipo.",
      "4f65530837b7":
        "Quince hábitos para trabajar con agentes de programación como ingeniero y no como espectador. Tratan de dar contexto, poner límites, comprobar el resultado y seguir siendo dueño del código.",
      "3891150cbc97":
        "Un modelo abierto no es un paso atrás por defecto. El artículo explica cómo funciona el enrutamiento de modelos y cuándo un modelo abierto más pequeño es la opción correcta, para que cada petición vaya al modelo que le corresponde.",
      c7a5240723cb:
        "Los embeddings colocan el texto en un espacio vectorial. No lo entienden. El artículo explica qué mide la similitud y por qué falla de formas previsibles, para que uses la búsqueda vectorial sin fiarte a ciegas.",
    },
  },

  stack: {
    eyebrow: "Stack",
    h2: { a: "Lo que uso", b: "cuando el trabajo va en serio." },
    groups: { languages: "Lenguajes", backend: "Backend", ai: "IA", data: "Datos", infra: "Infraestructura", frontend: "Frontend" },
  },

  about: {
    eyebrow: "Sobre mí",
    h2: { a: "Empecé con Django.", b: "Me quedé por los problemas difíciles." },
    bio: {
      a: "Empecé con Django, trabajé tres años como freelance y entré en Zebracat en 2024. ",
      b: "Llevo cinco años escribiendo Python, sobre todo servicios en Django y FastAPI con tareas en segundo plano, búsqueda y suficientes trazas para averiguar por qué algo se rompió. También algo de Go.",
    },
    nowLabel: "Ahora",
    now: "Leyendo AI Engineering, de Chip Huyen, un capítulo por semana, y escribiendo un artículo sobre cada uno.",
    facts: [
      { b: "Grado en Informática", s: "Formación" },
      { b: "Persa, inglés", s: "Idiomas" },
      { b: "Python, Go, TypeScript", s: "Lenguajes de programación" },
    ],
    portraitAlt: "Retrato de Mohamad Liyaghi",
    caption: "Ingeniero de software · Backend e IA",
  },

  contact: {
    eyebrow: "Contacto",
    h2: { a: "La mejor forma de contactarme", b: "es por correo." },
    socials: { github: "GitHub", linkedin: "LinkedIn", medium: "Medium", telegram: "Telegram" },
    page: {
      h1: { a: "Hablemos.", b: "Mejor por correo." },
      lede: "¿Tienes preguntas sobre algo que he construido o escrito, o un trabajo para el que crees que encajo? Escríbeme un correo. Lo leo todo y suelo responder en pocos días.",
      elsewhereH: "En otros sitios",
      cvH: "CV",
      cvP: "Una página, en inglés y en persa, en PDF o como página web.",
    },
  },

  footer: {
    rights: (year: string) => `© ${year} Mohamad Liyaghi`,
    synced: (date: string) => `Artículos sincronizados desde Medium el ${date}`,
    build: (sha: string) => `Build ${sha}`,
    source: "Código fuente",
    pages: "Páginas",
  },

  notFound: {
    eyebrow: "404",
    h1: "Esta página no está aquí.",
    body: "Puede que se haya movido o que el enlace esté mal. Estas son las páginas que existen:",
    home: "Ir a la página de inicio",
  },

  seo: {
    home: {
      title: "Mohamad Liyaghi · Ingeniero backend y de IA (Python, Go)",
      description:
        "Mohamad Liyaghi, ingeniero backend y de IA en Zebracat. Python, Go, Django, FastAPI y LLM, proyectos open source y un artículo nuevo casi cada semana.",
    },
    work: {
      title: "Trayectoria y CV · Mohamad Liyaghi, ingeniero backend",
      description:
        "Cinco años de desarrollo backend, sobre todo en Python: IA en Zebracat, su CLI y SDK de código abierto, y tres años de proyectos con Django y FastAPI.",
    },
    projects: {
      title: "Proyectos open source con Django y FastAPI · Mohamad Liyaghi",
      description:
        "Backends de código abierto con Django, FastAPI, PostGIS, Elasticsearch y Celery, y Orchestrator, un instrumento web que se toca con las manos.",
    },
    articles: {
      title: "Artículos sobre ingeniería de IA y LLM · Mohamad Liyaghi",
      description:
        "Artículos semanales (en inglés) sobre ingeniería de IA, evaluación de LLM, RAG, prompts y fine-tuning, y los hábitos que un ingeniero debería dejar.",
    },
    contact: {
      title: "Contacto · Mohamad Liyaghi, ingeniero backend y de IA",
      description:
        "El correo es la forma más rápida de contactar con Mohamad Liyaghi para proyectos de backend, Python, Go o IA. También está en GitHub, LinkedIn y Medium.",
    },
    notFound: { title: "Página no encontrada · Mohamad Liyaghi" },
    articleSuffix: " · Mohamad Liyaghi",
    articleDescription: (summary: string) => summary,
    ogImageAlt: "Mohamad Liyaghi, ingeniero backend y de IA: el titular junto a tres ventanas con su trabajo.",
    jobTitle: "Ingeniero de software de IA",
    personDescription: "Ingeniero backend y de IA que trabaja con Python y Go. Ingeniero de software de IA en Zebracat.",
  },
};
