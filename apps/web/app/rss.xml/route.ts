import { getSite } from "@/lib/content.ts";
import { getPosts } from "@/lib/collections.ts";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);

/** RSS feed of published posts at /rss.xml. */
export async function GET() {
  const [site, posts] = await Promise.all([getSite(), getPosts()]);
  const items = posts
    .filter((p) => !p.draft)
    .map(
      (p) => `<item><title>${esc(p.title)}</title><link>${site.url}${p.href}</link><guid>${site.url}${p.href}</guid><pubDate>${p.date.toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`,
    )
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(site.name)}</title><link>${site.url}</link><description>${esc(`Writing by ${site.name}`)}</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
