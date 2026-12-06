/**
 * Intrinsic size of a WebP or PNG in public/, read at build time so every
 * <img> carries width and height and the layout never shifts.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export type Size = { width: number; height: number };
const cache = new Map<string, Size>();

export function imageSize(publicPath: string): Size {
  const hit = cache.get(publicPath);
  if (hit) return hit;
  const b = readFileSync(resolve(process.cwd(), "public", publicPath.replace(/^\//, "")));
  let size: Size | null = null;
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const chunk = b.toString("ascii", 12, 16);
    if (chunk === "VP8X") size = { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
    else if (chunk === "VP8 ") size = { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    else if (chunk === "VP8L") {
      const bits = b.readUInt32LE(21);
      size = { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
  } else if (b.toString("ascii", 1, 4) === "PNG") {
    size = { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  if (!size) throw new Error(`imageSize: can't read ${publicPath}`);
  cache.set(publicPath, size);
  return size;
}
