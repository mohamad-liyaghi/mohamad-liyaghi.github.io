/**
 * The project and tool art: illustrations drawn with Nano Banana Pro on
 * fal.ai from one shared style prompt (scripts/art/prompts.json), cropped by
 * scripts/art/cut.mjs into the exact shape of each slot at 1x and 2x.
 *
 *   card   28:15  project cards               wide   16:10  featured card, phone hero
 *   banner 21:9   project page hero           stage  7:6    hero stage windows
 *   band   21:9   developer-tools panels
 *
 * Alt text lives here rather than in src/copy so the image set and its words
 * change together. English and Persian are written; other languages fall back
 * to English until they get their own entry.
 */
import type { Lang } from "../i18n";

export type Cut = "card" | "wide" | "banner" | "stage" | "band";
export type Source = { src: string; srcSet: string; width: number; height: number };

const SHAPES: Record<Cut, { w: [number, number]; ratio: [number, number] }> = {
  card: { w: [640, 1280], ratio: [28, 15] },
  wide: { w: [800, 1600], ratio: [16, 10] },
  banner: { w: [1200, 2400], ratio: [21, 9] },
  stage: { w: [760, 1520], ratio: [7, 6] },
  band: { w: [640, 1280], ratio: [21, 9] },
};

/** One cut of one illustration: the 1x file as src, both widths in srcset. */
export function art(slug: string, cut: Cut): Source {
  const { w, ratio } = SHAPES[cut];
  const dir = cut === "band" ? "tools" : "projects";
  const file = (x: number) => `/img/${dir}/${slug}-${cut}-${x}.webp`;
  return {
    src: file(w[0]),
    srcSet: `${file(w[0])} ${w[0]}w, ${file(w[1])} ${w[1]}w`,
    width: w[0],
    height: Math.round((w[0] * ratio[1]) / ratio[0]),
  };
}

/** The one real screenshot kept: Orchestrator's live page, captured at 2x. */
export const ORCHESTRATOR_LIVE: Source = {
  src: "/img/projects/orchestrator-live-1400.webp",
  srcSet: "/img/projects/orchestrator-live-1400.webp 1400w, /img/projects/orchestrator-live-2800.webp 2800w",
  width: 1400,
  height: 875,
};

type Key = "orchestrator" | "foodanywhere" | "fast-commerce" | "academymaster" | "tsuna-streaming" | "fastquora" | "cli" | "python" | "node" | "skills";

const ALT: Partial<Record<Lang, Record<Key, string>>> & { en: Record<Key, string> } = {
  en: {
    orchestrator: "Illustration: two hands raised in front of a camera frame, traced by glowing hand-tracking points, with sound waves and notes flowing from the fingertips.",
    foodanywhere: "Illustration: an isometric city map with a delivery route from a restaurant to a home, under an order tracker, a tracing timeline and a metrics dashboard.",
    "fast-commerce": "Illustration: a storefront of product tiles and a shopping cart, with an order flowing through connected steps to a confirmed payment.",
    academymaster: "Illustration: course cards with a graduation cap, a weekly timetable, enrolled students and a search bar finding a course.",
    "tsuna-streaming": "Illustration: a video player with a play button, an audio waveform, a stack of channel thumbnails, and like, vote and comment icons.",
    fastquora: "Illustration: question and answer cards with up and down votes and one accepted answer, and a magnifying glass searching an index.",
    cli: "Illustration: a terminal window whose command unspools a filmstrip into a finished video.",
    python: "Illustration: a Python package cube wired to a code editor and a video.",
    node: "Illustration: a TypeScript package cube wired to a code editor and a video.",
    skills: "Illustration: skill cards plugging into a hub that connects four AI coding assistants.",
  },
  fa: {
    orchestrator: "تصویرسازی: دو دست جلوی قاب دوربین بالا آمده‌اند؛ نقطه‌های روشن مفصل‌ها را دنبال می‌کنند و از نوک انگشت‌ها موج صدا و نت بیرون می‌ریزد.",
    foodanywhere: "تصویرسازی: نقشهٔ ایزومتریک یک شهر با مسیر پیک از رستوران تا خانه؛ بالای آن وضعیت سفارش، تایم‌لاین تریس و یک داشبورد متریک دیده می‌شود.",
    "fast-commerce": "تصویرسازی: ویترین یک فروشگاه با کارت‌های محصول و سبد خرید؛ سفارش مرحله به مرحله جلو می‌رود تا به پرداخت تأییدشده برسد.",
    academymaster: "تصویرسازی: کارت‌های دوره با کلاه فارغ‌التحصیلی، برنامهٔ هفتگی کلاس‌ها، دانشجوهای ثبت‌نام‌شده و نوار جست‌وجویی که یک دوره را پیدا کرده.",
    "tsuna-streaming": "تصویرسازی: پخش‌کنندهٔ ویدیو با دکمهٔ پخش، موج صدا، چند تامبنیل کانال روی هم و آیکون‌های لایک، رأی و کامنت.",
    fastquora: "تصویرسازی: کارت‌های سؤال و جواب با رأی مثبت و منفی و یک جواب پذیرفته‌شده؛ ذره‌بینی هم دارد یک ایندکس را می‌گردد.",
    cli: "تصویرسازی: یک پنجرهٔ ترمینال؛ از دستوری که در آن تایپ شده نوار فیلمی بیرون می‌آید و به یک ویدیوی کامل می‌رسد.",
    python: "تصویرسازی: مکعبی به شکل پکیج Python که به یک ادیتور کد و یک ویدیو وصل است.",
    node: "تصویرسازی: مکعبی به شکل پکیج TypeScript که به یک ادیتور کد و یک ویدیو وصل است.",
    skills: "تصویرسازی: کارت‌های مهارت به یک هاب وصل می‌شوند و هاب، چهار دستیار کدنویسی هوش مصنوعی را به هم می‌رساند.",
  },
};

export const artAlt = (lang: Lang, key: string): string => (ALT[lang] ?? ALT.en)[key as Key] ?? ALT.en[key as Key] ?? "";
