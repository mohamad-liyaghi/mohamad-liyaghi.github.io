import type { Copy } from "./en";

/**
 * Turkish nouns stay singular after a number ("5 yıldız"), and the copy avoids
 * case suffixes on numbers and dates, whose form depends on how they are read.
 */
export const tr: Copy = {
  name: "Mohamad Liyaghi",
  skip: "İçeriğe geç",

  nav: {
    label: "Ana menü",
    home: "Ana sayfa",
    work: "Deneyim",
    projects: "Projeler",
    articles: "Makaleler",
    contact: "İletişim",
    resume: "Özgeçmiş",
  },
  lang: {
    button: (name: string) => `Dil: ${name}`,
    menu: "Dil seçin",
    footer: "Diller",
  },
  theme: { toLight: "Açık temaya geç", toDark: "Koyu temaya geç" },

  common: {
    sep: " · ",
    list: (items: string[]) => new Intl.ListFormat("tr", { type: "conjunction" }).format(items),
    minRead: (n: string) => `${n} dk okuma`,
    minShort: (n: string) => `${n} dk`,
    chapter: (n: string) => `Bölüm ${n}`,
    latest: "En yeni",
    now: "Halen",
    range: (from: string, to: string) => `${from} – ${to}`,
    duration: (years: number, months: number) =>
      [years ? `${years} yıl` : "", months ? `${months} ay` : ""].filter(Boolean).join(" "),
    remote: "Uzaktan",
    stars: (n: string) => `${n} yıldız`,
    forks: (n: string) => `${n} fork`,
    source: "Kaynak",
    seeAll: "Tümünü gör",
    notWritten: "Henüz yazılmadı",
    copy: "Kopyala",
    copied: "Kopyalandı",
    copiedStatus: "E-posta adresi kopyalandı",
    breadcrumb: "Sayfa yolu",
  },

  hero: {
    pill: { before: "Yapay zekâ yazılım mühendisi ·", org: "Zebracat" },
    title1: "Backend ve yapay zekâ mühendisi.",
    title2: "Her hafta",
    title2em: "yeni bir şey",
    title2end: " yayında.",
    sub: {
      before: "Ben ",
      after:
        ". Yapay zekâ ile video üreten Zebracat’te backend ve yapay zekâ özellikleri üzerinde çalışıyorum; açık kaynak geliştirici araçlarının bakımı da bende. Neredeyse her hafta, mühendislerin bırakması gereken bir alışkanlık hakkında bir makale yayımlıyorum.",
    },
    ctaWork: "Deneyime göz at",
    ctaArticles: "Makaleleri oku",
    note: (years: string) => `${years} yıldır Python, biraz da Go`,
    resumePdf: "Özgeçmiş (PDF)",
    show: {
      label: "Buradan başlayın: ne yapıyorum ve önce hangi işlere bakmalı",
      featured: "Öne çıkan açık kaynak proje",
      doH: "Ne yapıyorum",
      do: {
        backend: { t: "Backend API’leri", d: "Python ve Go ile, Django ve FastAPI üzerinde servisler ve API’ler." },
        ai: { t: "Yapay zekâ özellikleri", d: "Canlı ortamda ayakta kalan LLM özellikleri: retrieval, araç çağırma, yapılandırılmış çıktı ve değerlendirme." },
        data: { t: "Arama, arka plan işleri ve veri", d: "PostgreSQL, Redis ve Elasticsearch; yavaş işleri Celery yürütür." },
        ship: { t: "Canlıya almak", d: "Docker, Kubernetes ve CI; çalışırken izlemek için tracing ve dashboard’lar." },
      },
      stars: (stars: string, repos: string) => `${repos} depoda ${stars} yıldız`,
      contrib: (n: string) => `son bir yılda ${n} katkı`,
      latest: "Son makale",
      articles: (n: string) => `${n} makale yayımlandı`,
      oss: "Zebracat’te açık kaynak",
      ossH: "Zebracat’in herkese açık geliştirici araçları: kodlama ajanları için yapıldı",
      prs: (opened: string, merged: string) => `${opened} pull request, ${merged} tanesi merge edildi`,
    },
  },

  stats: {
    years: "yıllık yazılım deneyimi",
    stars: "GitHub yıldızı",
    repos: "açık depo",
    articles: "yayımlanmış makale",
    contributions: "son bir yıldaki katkı",
  },

  work: {
    eyebrow: "Deneyim",
    h2: { a: "Beş yıl,", b: "iki dönem." },
    lede: "Önce üç yıl müşteri projeleri, şimdi bir ürün şirketi. İkisi de bana bir özelliği veri modelinden canlıya çıkışa kadar sahiplenmeyi öğretti.",
    roles: {
      zebracat: {
        role: "Yazılım Mühendisi (Yapay Zekâ)",
        org: "Zebracat · Yapay zekâ ile video üretimi",
        body: "Zebracat, yapay zekâ ile video üreten bir yazılım geliştiriyor. Ürünün backend’i ve yapay zekâ özellikleri üzerinde çalışıyorum; bir özellik iki tarafı da gerektirdiğinde web uygulamasına da giriyorum. Açık kaynak geliştirici araçlarını ben yazdım, bakımını da ben yapıyorum.",
        chips: ["Backend servisleri ve API’ler", "Yapay zekâ özellikleri", "Web uygulaması"],
      },
      freelance: {
        role: "Full-stack geliştirici",
        org: "Serbest · SaaS ve web ürünleri",
        body: "Müşteriler için SaaS ve web ürünleri geliştirdim; çoğunlukla React’in arkasında Django ya da FastAPI vardı. Bir ürünü genellikle ilk commit’ten canlıya kadar ben götürdüm, sonra bakımını da sürdürdüm. Kimlik doğrulama ve veri katmanı bendeydi.",
        chips: [],
      },
    },
    resume: {
      title: "Özgeçmiş",
      sub: "Tek sayfa, İngilizce ve Farsça. Bilgisayar Bilimleri lisansı.",
      pdfEn: "İngilizce PDF",
      pdfFa: "Farsça PDF",
      online: "Çevrimiçi oku",
      onlineFa: "Farsça, çevrimiçi",
    },
    more: "Deneyim ve özgeçmiş",
    page: {
      eyebrow: "Deneyim ve hakkımda",
      h1: { a: "Backend ve yapay zekâ mühendisi,", b: "beş yıllık deneyim." },
      lede: "Python ve Go ile backend yazıyor, yapay zekâ özelliklerini insanların kullandığı ürünlere ekliyorum. Çevrelerindeki açık kaynak araçların bakımını da ben yapıyorum. Bu sayfa özgeçmişimin uzun hâli.",
      timelineH: "Deneyim",
      toolsH: { a: "Zebracat’te açık kaynak.", b: "Bakımını yaptığım dört açık araç." },
      toolsLede: "Zebracat’in geliştirici araçları GitHub’da herkese açık. Onları ben yazdım; her değişikliği inceleyip yayına alıyorum.",
      stackH: { a: "Teknolojiler.", b: "Canlıya iş çıkardığım araçlar." },
      aboutH: { a: "Hakkımda.", b: "Django ile başladım; zor problemler beni bırakmadı." },
    },
  },

  oss: {
    eyebrow: "Zebracat’te açık kaynak",
    h2: { a: "Kodlama ajanları için yapıldı,", b: "hem de onlarla birlikte." },
    lede: "Zebracat’in herkese açık geliştirici araçlarını ben yazdım, bakımını da ben yapıyorum. İlk kullanıcıları ajanlar: her CLI komutu JSON ile yanıt verebiliyor, iki SDK da API şemasından üretiliyor, skill’ler de dört kodlama ajanında çalışıyor.",
    proof: {
      releases: (_n: string) => "Haziran 2026’dan beri CLI sürümü",
      prs: (_n: string, merged: string) => `dört depoya pull request, ${merged} tanesi merge edildi`,
      agents: (_n: string) => "skill’lerin çalıştığı kodlama ajanı",
      ops: (_n: string) => "her SDK’daki API işlemi",
    },
    tools: {
      cli: {
        summary: "Terminalden, CI’dan ya da bir kodlama ajanının içinden video oluşturun, düzenleyin, çevirin ve yayımlayın. Her komut JSON ile yanıt verebilir.",
        facts: ["Her komutta --json ve sabit çıkış kodları", "Script’ler ve ajanlar hiçbir zaman bir soruda takılıp kalmaz", "curl ya da npm ile kurulur ve her indirmeyi sürümün checksum’larıyla doğrular"],
      },
      python: {
        summary: "API’nin OpenAPI şemasından üretilen ve PyPI’da yayımlanan resmî Python SDK’sı.",
        facts: ["OpenAPI şemasından üretilir, işlem işlem", "PyPI’da zebracat adıyla"],
      },
      node: {
        summary: "Aynı şemadan üretilen ve npm’de yayımlanan resmî TypeScript ve Node SDK’sı.",
        facts: ["Aynı OpenAPI şemasından üretilir", "npm’de @zebracat/sdk adıyla", "CI’dan npm trusted publishing ile yayımlanır"],
      },
      skills: {
        summary: "Claude Code, Cursor, Codex ve Gemini CLI bir videoyu planlayıp sonra üretebilsin diye ajan skill’leri ve MCP sunucu kurulumu.",
        facts: ["Bir videoyu planlayıp sonra üreten yedi skill", "MCP sunucu ayarları ve MCP Registry için bir server.json", "Claude Code eklentisi ya da Gemini CLI uzantısı olarak kurulur"],
      },
    },
    how: {
      h: "Her gün kodlama ajanlarıyla çalışıyorum.",
      p: "Kodu ajanlar yazıyor. Spesifikasyonu ve kontrolleri ben yazıyorum, çıkan kodu ben inceliyorum, neyin yayına gireceğine de ben karar veriyorum. Bu çalışma biçimini makalelerimde de anlatıyorum.",
      upstream: "Upstream: MCP sunucusunu ajanların baktığı listelere ekleyen pull request’ler",
      read: "Nasıl çalıştığımı anlatan iki makale",
    },
  },

  projects: {
    eyebrow: "Projeler",
    h2: { a: "Nasıl çalıştığını anlamak için", b: "kendim yaptım." },
    lede: "Arama, arka plan işleri ve izleme içeren backend’ler, bir de elle çalınan bir enstrüman. Hepsi açık kaynak.",
    play: "Tarayıcıda çal",
    details: "Nasıl çalışıyor",
    all: "Tüm projeler",
    more: {
      title: "Geri kalan her şey GitHub’da.",
      repos: "açık depo",
      stars: "yıldız",
      followers: "takipçi",
      first: "ilk commit",
    },
    items: {
      orchestrator: {
        tagline: "Elle çalınan, tarayıcıda bir enstrüman",
        summary:
          "Ellerinizle ve ağzınızla çaldığınız, tarayıcıda çalışan bir enstrüman. El takibi parmak konumlarını akorlara ve notalara çevirir, açık ağzınız da bir nefes kontrolcüsü gibi çalışır. Takip ve ses cihazınızda çalışır, hiçbir şey yüklenmez.",
        body: [
          "Sayfayı açın, Start’a basın ve ellerinizi kaldırın. Chords modunda sol elinizin parmakları akoru seçer, sağ eliniz ona şekil verir: ne kadar yüksekte, o kadar güçlü; parmakları da akorun dizilişini seçer. Melody modunda parmak ucunuzun yüksekliği tek tek notaları seçer, açık ağzınız da onları çalar.",
          "MediaPipe elleri ve yüzü takip eder, Tone.js sesi üretir; ikisi de cihazınızda. Hesap, backend ya da analitik yok; ne görüntü ne ses tarayıcıdan çıkar.",
        ],
        features: [
          "11 ailede 52 örneklenmiş ve sentezlenmiş enstrüman",
          "İkinci el için Chords, Melody ve theremin modları",
          "Sesi kapatmak, enstrüman değiştirmek ya da ritmi başlatmak için bir hareketi tutun",
          "Canlı bir şerit, siz çalarken tonu, akoru, notaları ve tempoyu gösterir",
        ],
        shots: ["Orchestrator’ın başlangıç sayfası: “Play music out of thin air” ve nota seçen, takip edilen bir el."],
        diagram: "Orchestrator nasıl çalışır: kamera MediaPipe el takibini besler; o da akor ve notaları seçer, ağzı nefes gibi okur ve Tone.js sesini yönetir.",
        seo: {
          title: "Orchestrator: tarayıcıda ellerinizle müzik yapın",
          description:
            "Mohamad Liyaghi’nin TypeScript ile yazdığı tarayıcı enstrümanı: MediaPipe el takibi akor ve nota seçer, Tone.js 52 enstrümanı cihazınızda çalar.",
        },
      },
      foodanywhere: {
        tagline: "İzleme ve panolarla bir yemek siparişi backend’i",
        summary:
          "Bir yemek siparişi backend’i. PostGIS müşteriye yakın restoranları bulur, Celery yavaş işleri yürütür. Depoda Kubernetes için Jaeger izleri ve Grafana panoları da var.",
        body: [
          "Satıcılar restoran kaydeder ve menülerini yönetir; müşteriler yakınlarındaki restoranları bulur, sepeti doldurur ve sipariş verir. Uygulama kullanıcılar, aktif oturumlar, konumlar, restoranlar, ürünler, sepetler, siparişler ve işlemler olarak bölünmüştür.",
          "Docker ve Kubernetes üzerinde çalışır. Node Exporter, Promtail ve Loki Grafana’yı besler, OpenTelemetry izleri Jaeger’a gider; böylece bir isteğin neden yavaş olduğunu görebilirsiniz.",
        ],
        features: [
          "PostgreSQL ve PostGIS ile yakındaki restoranları arama",
          "JWT ile kimlik doğrulama ve her kullanıcının aktif oturum kaydı",
          "Broker ve önbellek olarak Redis kullanan Celery worker’ları",
          "Kubernetes kümesi için kurulmuş Grafana, Loki ve Jaeger",
        ],
        shots: [
          "Grafana’da Node Exporter panosu: kümenin CPU, bellek, ağ ve disk panelleri.",
          "FoodAnywhere’in OpenTelemetry istek metrikleri, Grafana grafiğinde.",
          "Bir FoodAnywhere isteğinin span’leriyle birlikte Jaeger izi.",
          "Loki’nin topladığı ve Grafana’da aranan uygulama logları.",
        ],
        diagram: "FoodAnywhere mimarisi: istemciler bir Django API’sini çağırır; arkasında PostGIS, Redis ile Celery, izleme için Grafana ve Jaeger vardır.",
        seo: {
          title: "FoodAnywhere: PostGIS ile Django yemek siparişi backend’i",
          description:
            "Mohamad Liyaghi’nin açık kaynak Django backend’i: PostGIS ile yakın restoran araması, Celery ve Redis, Kubernetes, Grafana, Loki ve Jaeger ile izleme.",
        },
      },
      "fast-commerce": {
        tagline: "FastAPI ile bir pazaryeri API’si",
        summary:
          "Satıcıların ürün listelediği, müşterilerin sipariş verip ödeme yaptığı bir pazaryeri API’si. Veriyi SQLAlchemy ve Alembic, arka plan işlerini Celery ve Redis yürütür.",
        body: [
          "Kullanıcılar kayıt olur ve satıcı olmak için başvurabilir. Onaylanan satıcılar ürün ekler, müşteriler sipariş verip öder. Her bölüm (kimlik doğrulama, kullanıcılar, satıcılar, ürünler, siparişler, ödemeler) ayrı bir modüldür.",
          "Backend, PostgreSQL üzerinde SQLAlchemy ve Alembic ile FastAPI kullanır; arka plan işleri için Celery ve Redis vardır, Docker ya da Kubernetes ile çalışır. Aynı depoda bir React önyüzü de bulunur.",
        ],
        features: [
          "Onay adımı olan satıcı başvuruları",
          "Ayrı modüllerde siparişler ve ödemeler",
          "Her şema değişikliği için Alembic migration’ları",
          "Docker Compose ve Kubernetes manifest’leri",
        ],
        shots: [],
        diagram: "fast-commerce mimarisi: istemciler bir FastAPI servisini çağırır; arkasında PostgreSQL, Redis ve Celery worker’ları vardır.",
        seo: {
          title: "fast-commerce: FastAPI ve Python ile pazaryeri API’si",
          description:
            "Mohamad Liyaghi’nin FastAPI ile açık kaynak pazaryeri projesi: PostgreSQL, SQLAlchemy, Celery ve Redis üzerinde satıcılar, ürünler, siparişler ve ödemeler.",
        },
      },
      academymaster: {
        tagline: "Django REST ile bir eğitim kurumu yönetim API’si",
        summary:
          "Bir eğitim kurumunu yönetmek için API. Kursları, eğitmenleri, kayıtları ve öğrenci etkinliğini yönetir; her rolün kendi erişim seviyesi vardır. Aramayı Elasticsearch, zamanlanmış işleri Celery yapar.",
        body: [
          "AcademyMaster bir eğitim kurumunun kurslarını, eğitmenlerini, kayıtlarını ve öğrenci etkinliğini yönetir; yöneticiler, eğitmenler ve öğrenciler için farklı erişim seviyeleri vardır.",
          "PostgreSQL üzerinde Django ve Django REST Framework ile yazıldı; zamanlanmış işler için Redis, Celery ve Celery beat, arama için Elasticsearch kullanır, hepsi Docker içinde.",
        ],
        features: [
          "Yönetici, eğitmen ve öğrenci için role dayalı erişim",
          "Elasticsearch ile kurs arama",
          "Celery beat ile zamanlanmış işler",
          "Docker Compose ile çalışır",
        ],
        shots: [],
        diagram: "AcademyMaster mimarisi: istemciler bir Django REST API’sini çağırır; arkasında PostgreSQL, Elasticsearch ve Celery beat vardır.",
        seo: {
          title: "AcademyMaster: eğitim kurumları için Django REST API",
          description:
            "Mohamad Liyaghi’nin Django REST Framework ile açık kaynak projesi: kurslar, eğitmenler ve kayıtlar; Elasticsearch ile arama ve Celery beat.",
        },
      },
      "tsuna-streaming": {
        tagline: "Video ve müzik için bir yayın backend’i",
        summary:
          "Video ve müzik için bir yayın backend’i. Kanal sahipleri kendi yetkileri olan yöneticiler ekler, premium hesapların limitleri daha yüksektir. İzlenme ve oy sayıları önce önbellekte tutulur, sonra veritabanıyla eşitlenir.",
        body: [
          "Kullanıcılar kanal açar, video ve müzik yükler, kanalları takip eder, oy verir ve yorum yapar. Kanal sahipleri belirli yetkilerle yönetici ekleyebilir; premium hesaplar daha fazla kanal ve daha büyük yükleme hakkı alır.",
          "İzlenmeler ve oylar önce Redis’te sayılır, Celery bunları düzenli aralıklarla PostgreSQL’e eşitler; böylece çok izlenen içerik veritabanını yormaz.",
        ],
        features: [
          "Ayrıntılı yetkilere sahip kanal yöneticileri",
          "Farklı limitlerle normal ve premium hesaplar",
          "Redis’te izlenme ve oy sayaçları, Celery ile eşitlenir",
          "Django REST Framework, PostgreSQL ve Docker",
        ],
        shots: [],
        diagram: "Tsuna-Streaming mimarisi: istemciler, izlenmeleri Redis önbelleğinde sayan bir Django REST API’sini çağırır; Celery bunları PostgreSQL’e eşitler.",
        seo: {
          title: "Tsuna-Streaming: Django ile video ve müzik yayın API’si",
          description:
            "Mohamad Liyaghi’nin Django REST ile açık kaynak yayın backend’i: kanallar, yöneticiler, premium hesaplar ve Celery ile eşitlenen Redis sayaçları.",
        },
      },
      fastquora: {
        tagline: "FastAPI ile bir soru-cevap API’si",
        summary:
          "Bir soru-cevap API’si. Aramayı Elasticsearch yapar. Oylar önce Redis’e gider, bir arka plan işi onları Postgres’e yazar.",
        body: [
          "Kullanıcılar soru sorar, yanıtlar ve yanıtlara oy verir; arama soruları anahtar kelimeyle bulur. Kod repository desenini izler, controller’lar repository’lerin üzerinde çalışır.",
          "FastAPI, PostgreSQL üzerinde çalışır; arama için Elasticsearch, oylar için Redis kullanır. OpenTelemetry izleri Jaeger’a gönderir, GitHub Actions da her pull request’te testleri çalıştırır.",
        ],
        features: [
          "Elasticsearch ile sorularda tam metin arama",
          "Oylar Redis’te biriktirilip arka planda Postgres’e yazılır",
          "OpenTelemetry üzerinden Jaeger’da izler",
          "Her pull request’te çalışan 129 test",
        ],
        shots: [
          "FastQuora istek izlerinin Jaeger görünümü.",
          "FastQuora proje yapısı: router’lar, controller’lar ve repository’ler.",
          "Test çalıştırması: 129 test 1,47 saniyede geçti.",
        ],
        diagram: "FastQuora mimarisi: istemciler Elasticsearch, Redis ve PostgreSQL kullanan bir FastAPI servisini çağırır; izler Jaeger’dadır.",
        seo: {
          title: "FastQuora: FastAPI ve Elasticsearch ile soru-cevap API’si",
          description:
            "Mohamad Liyaghi’nin FastAPI ile açık kaynak projesi: sorular, yanıtlar ve oylar; Elasticsearch ile arama, Redis, OpenTelemetry ve Jaeger.",
        },
      },
    },
    page: {
      eyebrow: "Projeler",
      h1: { a: "Açık kaynak projeler,", b: "işlerin nasıl yürüdüğünü anlamak için." },
      lede: "Arama, arka plan işleri, önbellek ve izleme içeren Django ve FastAPI backend’leri ve tarayıcıda bir enstrüman. Hepsinin kodu GitHub’da.",
      filterLabel: "Teknolojiye göre filtrele",
      all: "Tümü",
      kinds: { typescript: "TypeScript", django: "Django", fastapi: "FastAPI" },
      featured: "Öne çıkan",
    },
    detail: {
      what: "Ne yapar",
      how: "Nasıl çalışır",
      shots: "Ekran görüntüleri",
      architecture: "Mimari",
      stack: "Teknolojiler",
      repo: "GitHub’da kaynak kod",
      live: "Canlı demoyu aç",
      next: "Sonraki proje",
      year: "Yıl",
      back: "Tüm projeler",
    },
  },

  activity: {
    eyebrow: "Etkinlik",
    h2: { a: "GitHub’da bir yıl,", b: "her gün bir pencere." },
    total: (n: string) => `${n} katkı`,
    sub: (days: string) => `son bir yılda, 365 günün ${days} gününde. Herkese açık GitHub takvimimden.`,
    label: (from: string, to: string, n: string, days: string) =>
      `GitHub katkı takvimim, ${from} – ${to}: ${n} katkı, ${days} gün aktif.`,
    tip: (date: string, n: string) => `${date} · ${n}`,
    foot: "Her gün bir pencere; yoğun günler daha parlak.",
    less: "Az",
    more: "Çok",
    milestones: {
      cli: "zebracat-cli deposu açıldı",
      firstArticle: "İlk “Stop” makalesi",
      orchestrator: "Orchestrator deposu açıldı",
      sdks: "Python ve Node SDK’ları herkese açıldı",
      latestArticle: (n: string) => `${n}. makale yayımlandı`,
    },
    busiest: (n: string) => `En yoğun ay: ${n}`,
    upstream: { h: "Başka projelere pull request’ler", open: "Açık", merged: "Birleştirildi", all: "Tüm açık pull request’ler" },
  },

  articles: {
    eyebrow: "Makaleler",
    h2: { a: "Haftada bir.", b: "Her başlık" },
    h2em: "Stop",
    h2end: " ile başlar.",
    lede: (n: string, hours: string) =>
      `Şimdiye kadar ${n} makale, yaklaşık ${hours} saatlik okuma. Her biri mühendislerin edindiği bir alışkanlığı ele alıp yerine ne yapılması gerektiğini gösteriyor. Makaleler İngilizce.`,
    read: "Makaleyi oku",
    seriesH: "AI Engineering serisi",
    seriesP: "Ekim 2026’dan beri Chip Huyen’in AI Engineering kitabını haftada bir bölüm okuyor ve her bölüm için bir makale yazıyorum.",
    progress: (n: string, total: string) => `${n} / ${total} bölüm`,
    reelLabel: "AI Engineering serisi, en yeniden eskiye",
    earlierH: "Önceki makaleler",
    all: (n: string) => `Tüm makaleler (${n})`,
    onMedium: "Medium",
    mediumAll: "Medium’da takip et",
    page: {
      eyebrow: "Makaleler",
      h1: { a: "Yapay zekâ mühendisliği üzerine makaleler", b: "ve bırakılması gereken alışkanlıklar." },
      lede: "Neredeyse her hafta Medium’da, İngilizce yazıyorum. Her başlık “Stop” ile başlıyor, çünkü her makale mühendislerin alışkanlıkla yaptığı bir şeyi ve onun yerine benim ne yaptığımı anlatıyor.",
      filterLabel: "Göster",
      filters: { all: "Tümü", series: "AI Engineering serisi", earlier: "Önceki" },
      chaptersH: "Seri, bölüm bölüm",
      chaptersLede: "Chip Huyen’in AI Engineering kitabının her bölümü için bir makale. Soluk bölümler henüz yazılmadı.",
      listH: "Tüm makaleler",
    },
    detail: {
      readOnMedium: "Medium’da oku",
      cta: "Makalenin tamamı Medium’da, ücretsiz okunabilir.",
      summaryH: "Kısaca",
      published: "Yayın tarihi",
      reading: "Okuma süresi",
      series: "Seri",
      seriesName: "AI Engineering",
      prev: "Daha yeni",
      next: "Daha eski",
      moreH: "Diğer makaleler",
      back: "Tüm makaleler",
      coverAlt: (title: string) => `Kapak görseli: ${title}`,
    },
    summaries: {
      "2341b33a56fd":
        "10.000 çözülmüş destek kaydıyla eğitilmiş bir iade asistanı, hiç gönderilmeyecek parayı hâlâ vaat ediyor. Makale kapsama üzerine: verinizde eksik olan durumları bulmak, yeni etiket eklemeden önce anlaşmazlıkları toplamak ve eksik kalan çeşitliliği üretmek.",
      "6e3a1eddb2f0":
        "Fine-tuning’den önce başarısız olan isteği okuyun. Makale modelin neyi öğrenmesi gerektiğini belirliyor, GPU’nuza sığan bir modelin neden yine de belleği tükettiğini ve LoRA’nın neyi eğittiğini açıklıyor, sonra ilk yapılacak deneyi seçiyor.",
      "0882a234d209":
        "Bir LLM’i belgelerinize bağlamak yalnızca başlangıç. Bu uzun rehber indeksleme ve sorgulamayı, anahtar kelime ve anlamsal aramayı, chunking’i, reranking’i ve sorgu yeniden yazımını ele alıyor. Araçların, planlamanın ve belleğin RAG’i nasıl bir ajana dönüştürdüğünü de gösteriyor.",
      "777c617782c9":
        "İyi prompt’lar sihirli kelimelerden çıkmaz. Bağlam içi öğrenmenin, sistem prompt’larının ve bağlam uzunluğunun nasıl davrandığını, açık bir talimatın neden zekice bir hileden iyi olduğunu anlatıyorum. Makale canlı ortamı da kapsıyor: prompt’ları sürümlemek, test etmek ve korumak.",
      "136ffd1dffec":
        "Sıralamada birinci olan model, ürününüz için yine de yanlış seçim olabilir. Makale doğruluğu, güvenliği, talimatlara uyumu, maliyeti ve gecikmeyi ölçen bir değerlendirme hunisi kuruyor; API’nin, açık ağırlıklı modelin ya da kendi sunucunuzun ne zaman uygun olduğunu da anlatıyor.",
      "29408c043349":
        "Perplexity, pass@k, benzerlik skorları, yapay zekâ hakemleri ve ikili sıralamalar ayrı ayrı şeyler ölçer. Her birinin size ne söylediğini ve nerede yanılttığını anlatıyorum. En cilalı cevap her zaman doğru cevap değildir.",
      d23b7bad6bf6:
        "Aynı prompt, farklı cevap. Bir LLM’in ne yazacağını eğitim verisi, model boyutu, eğitim sonrası aşama ve örnekleme belirler. Makale bunları tek tek açıklıyor; temperature, top-k ve top-p’nin neyi değiştirdiğini de.",
      "21b200d65fec":
        "On soruya cevap veren bir demo ürün değildir. Makale temel modellerin, değerlendirmenin, prompt’ların, RAG’in, fine-tuning’in ve altyapının nasıl bir araya geldiğini ve son %10’un neden işin büyük kısmı olduğunu gösteriyor.",
      fe52fd14ed22:
        "Workers eskiden bir sunucunun önünde duran script’lerdi. Binding’ler ve service binding’lerle Cloudflare artık üzerine bütün bir uygulama kurabileceğiniz bir platform. Makale edge’de çalıştırmanın ne zaman işleri yavaşlattığını da anlatıyor ve canlıya çıkmadan önce bakılacak bir kontrol listesi veriyor.",
      f95653b9c3ff:
        "Mühendisler geliri de başka herhangi bir sistem gibi okuyabilir. Daha fazla özellik daha fazla para demek değildir. Makale aktivasyonun ve hataların rakamlarda nerede göründüğünü gösteriyor ve göz önünde tutulacak dört metrik seçiyor.",
      "9fb50db04d74":
        "Kodun çoğunu kodlama ajanları yazdığında mühendisin işi incelemeye, yön vermeye ve karar vermeye kayar. Kendi ekibinizin en yavaş adımı olmamak üzerine kısa bir yazı.",
      "4f65530837b7":
        "Kodlama ajanlarıyla seyirci gibi değil, mühendis gibi çalışmak için on beş alışkanlık. Bağlam vermeyi, sınır koymayı, çıktıyı kontrol etmeyi ve kod tabanını elinizde tutmayı kapsıyor.",
      "3891150cbc97":
        "Açık model, varsayılan olarak bir alt basamak değildir. Makale model yönlendirmenin nasıl çalıştığını ve daha küçük bir açık modelin ne zaman doğru seçim olduğunu anlatıyor; böylece her istek kendisine uyan modele gider.",
      c7a5240723cb:
        "Embedding’ler metni bir vektör uzayına yerleştirir ama onu anlamaz. Makale benzerliğin neyi ölçtüğünü ve neden öngörülebilir biçimlerde yanıldığını açıklıyor; böylece vektör aramasını körü körüne güvenmeden kullanabilirsiniz.",
    },
  },

  stack: {
    eyebrow: "Teknolojiler",
    h2: { a: "Canlıya iş çıkardığım", b: "teknolojiler." },
    groups: { languages: "Diller", backend: "Backend", ai: "Yapay zekâ", data: "Veri", infra: "Altyapı", frontend: "Önyüz" },
  },

  about: {
    eyebrow: "Hakkımda",
    h2: { a: "Django ile başladım.", b: "Zor problemler beni bırakmadı." },
    bio: {
      a: "Django ile başladım, üç yıl serbest çalıştım ve 2024’te Zebracat’e katıldım. ",
      b: "Beş yıldır Python yazıyorum; çoğunlukla arka plan işleri, arama ve bir şeyin neden bozulduğunu bulmaya yetecek kadar izleme içeren Django ve FastAPI servisleri. Biraz da Go.",
    },
    nowLabel: "Şu sıralar",
    now: "Chip Huyen’in AI Engineering kitabını haftada bir bölüm okuyor ve her bölüm için bir makale yazıyorum.",
    facts: [
      { b: "Bilgisayar Bilimleri lisansı", s: "Eğitim" },
      { b: "Farsça, İngilizce", s: "Konuştuğum diller" },
      { b: "Python, Go, TypeScript", s: "Yazdığım diller" },
    ],
    portraitAlt: "Mohamad Liyaghi’nin portresi",
    caption: "Yazılım mühendisi · Backend ve yapay zekâ",
  },

  contact: {
    eyebrow: "İletişim",
    h2: { a: "Bana ulaşmanın en iyi yolu", b: "e-posta." },
    socials: { github: "GitHub", linkedin: "LinkedIn", medium: "Medium", telegram: "Telegram" },
    page: {
      h1: { a: "İletişime geçin.", b: "En iyi yol e-posta." },
      lede: "Yaptığım ya da yazdığım bir şey hakkında sorunuz mu var, ya da bana uygun olduğunu düşündüğünüz bir iş mi? E-posta gönderin. Hepsini okurum ve genellikle birkaç gün içinde yanıt veririm.",
      elsewhereH: "Diğer yerler",
      cvH: "Özgeçmiş",
      cvP: "Tek sayfa, İngilizce ve Farsça; PDF ya da web sayfası olarak.",
    },
  },

  footer: {
    rights: (year: string) => `© ${year} Mohamad Liyaghi`,
    synced: (date: string) => `Makaleler Medium’dan eşitlendi: ${date}`,
    build: (sha: string) => `Sürüm ${sha}`,
    source: "Kaynak kod",
    pages: "Sayfalar",
  },

  notFound: {
    eyebrow: "404",
    h1: "Bu sayfa burada değil.",
    body: "Taşınmış olabilir ya da bağlantı yanlıştı. Var olan sayfalar şunlar:",
    home: "Ana sayfaya git",
  },

  seo: {
    home: {
      title: "Mohamad Liyaghi · Backend ve yapay zekâ geliştiricisi",
      description:
        "Mohamad Liyaghi, Zebracat’te backend ve yapay zekâ mühendisi. Python, Go, Django, FastAPI ve LLM; açık kaynak projeler ve hemen her hafta yeni bir makale.",
    },
    work: {
      title: "Deneyim ve özgeçmiş · Mohamad Liyaghi, backend geliştirici",
      description:
        "Çoğu Python ile beş yıllık backend deneyimi: Zebracat’te yapay zekâ özellikleri, açık kaynak CLI ve SDK’lar, üç yıl Django ve FastAPI müşteri projeleri.",
    },
    projects: {
      title: "Açık kaynak Django ve FastAPI projeleri · Mohamad Liyaghi",
      description:
        "Django, FastAPI, PostGIS, Elasticsearch ve Celery ile açık kaynak geliştirdiğim backend’ler ve elle çalınan tarayıcı enstrümanı Orchestrator.",
    },
    articles: {
      title: "Yapay zekâ mühendisliği ve LLM makaleleri · Mohamad Liyaghi",
      description:
        "Yapay zekâ mühendisliği, LLM değerlendirme, RAG, prompt ve fine-tuning üzerine haftalık İngilizce makaleler ve bırakılması gereken alışkanlıklar.",
    },
    contact: {
      title: "İletişim · Mohamad Liyaghi, backend geliştirici",
      description:
        "Backend, Python, Go ya da yapay zekâ işleri için Mohamad Liyaghi’ye en hızlı e-postayla ulaşılır. GitHub, LinkedIn, Medium ve Telegram’da da var.",
    },
    notFound: { title: "Sayfa bulunamadı · Mohamad Liyaghi" },
    articleSuffix: " · Mohamad Liyaghi",
    articleDescription: (summary: string) => summary,
    ogImageAlt: "Backend ve yapay zekâ mühendisi Mohamad Liyaghi: başlık ve yanında çalışmalarından üç pencere.",
    jobTitle: "Yazılım Mühendisi (Yapay Zekâ)",
    personDescription: "Python ve Go ile çalışan backend ve yapay zekâ mühendisi. Zebracat’te Yazılım Mühendisi (Yapay Zekâ).",
  },
};
