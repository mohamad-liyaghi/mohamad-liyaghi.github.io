import type { Lang } from "../data/profile";
import { en } from "./en";
import { fa } from "./fa";
import type { Copy } from "./types";

export const COPY: Record<Lang, Copy> = { en, fa };
export type { Copy };
