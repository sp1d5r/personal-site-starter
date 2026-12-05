import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { MEDIA_DIR, mediaPath } from "@/lib/media.ts";

// Serves files from content/media at /media/<name>, so images, videos and
// downloads can live next to the writing instead of deep in apps/web/public.

export const dynamic = "force-static";

const types: Record<string, string> = {
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif",
  ".webp": "image/webp", ".avif": "image/avif", ".svg": "image/svg+xml",
  ".mp4": "video/mp4", ".webm": "video/webm", ".mov": "video/quicktime", ".pdf": "application/pdf",
};

async function walk(dir: string, base = ""): Promise<string[][]> {
  const entries = await readdir(dir, { withFileTypes: true }).catch(() => []);
  const out: string[][] = [];
  for (const e of entries) {
    if (e.name.startsWith(".")) continue;
    if (e.isDirectory()) out.push(...(await walk(path.join(dir, e.name), path.join(base, e.name))));
    else if (types[path.extname(e.name).toLowerCase()]) out.push(path.join(base, e.name).split(path.sep));
  }
  return out;
}

export async function generateStaticParams() {
  return (await walk(MEDIA_DIR)).map((p) => ({ path: p }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const file = mediaPath(`/media/${(await params).path.join("/")}`);
  const type = file && types[path.extname(file).toLowerCase()];
  if (!file || !type) return new Response("Not found", { status: 404 });
  try {
    const data = await readFile(file);
    return new Response(data, { headers: { "Content-Type": type, "Cache-Control": "public, max-age=3600" } });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
