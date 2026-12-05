import { readFile } from "node:fs/promises";
import path from "node:path";
import { imageSize } from "image-size";
import { CONTENT_DIR } from "./content.ts";

// Files in content/media are served at /media/<name> (see app/media/[...path]/route.ts).
export const MEDIA_DIR = path.join(CONTENT_DIR, "media");

/** Resolves a /media/... URL to a file inside content/media, refusing anything outside it. */
export function mediaPath(url: string): string | null {
  if (!url.startsWith("/media/")) return null;
  const file = path.resolve(MEDIA_DIR, decodeURIComponent(url.slice("/media/".length)));
  return file.startsWith(MEDIA_DIR + path.sep) ? file : null;
}

/** Width/height of a local image so the browser can reserve space (no layout jump). */
export async function imageDimensions(url: string): Promise<{ width?: number; height?: number }> {
  const file = mediaPath(url);
  if (!file) return {};
  try {
    const { width, height } = imageSize(await readFile(/* turbopackIgnore: true */ file));
    return { width, height };
  } catch {
    return {};
  }
}
