import type { Lang } from "../i18n";
import { ar } from "./ar";
import { de } from "./de";
import { en, type Copy } from "./en";
import { es } from "./es";
import { fa } from "./fa";
import { fr } from "./fr";
import { ru } from "./ru";
import { tr } from "./tr";

export const COPY: Record<Lang, Copy> = { en, fa, ar, tr, de, fr, es, ru };
export type { Copy };
