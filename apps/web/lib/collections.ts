import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { CONTENT_DIR } from "./content.ts";
import { postSchema, workSchema } from "./schema.ts";

/**
 * A collection is a folder of .mdx files with frontmatter:
 *   content/posts → /writing/<slug>
 *   content/work  → /work/<slug>
 */
const collections = {
  posts: { dir: "posts", schema: postSchema, route: "/writing" },
  work: { dir: "work", schema: workSchema, route: "/work" },
} as const;

type Name = keyof typeof collections;
type Meta<N extends Name> = z.infer<(typeof collections)[N]["schema"]>;
export type Entry<N extends Name> = Meta<N> & { slug: string; href: string; body: string; readingMinutes: number; file: string };
export type Post = Entry<"posts">;
export type Work = Entry<"work">;

const showDrafts = process.env.NODE_ENV === "development";

async function load<N extends Name>(name: N): Promise<Entry<N>[]> {
  const c = collections[name];
  const dir = path.join(/* turbopackIgnore: true */ CONTENT_DIR, c.dir);
  const files = (await readdir(/* turbopackIgnore: true */ dir).catch(() => [] as string[])).filter((f) => /\.mdx?$/.test(f));
  const entries = await Promise.all(
    files.map(async (file) => {
      const { data, content } = matter(await readFile(path.join(/* turbopackIgnore: true */ dir, file), "utf8"));
      const result = c.schema.safeParse(data);
      if (!result.success) {
        throw new Error(`\n✖ ${c.dir}/${file} has problems in its frontmatter:\n${z.prettifyError(result.error)}\n`);
      }
      const slug = file.replace(/\.mdx?$/, "");
      return {
        ...(result.data as Meta<N>),
        slug,
        href: `${c.route}/${slug}`,
        body: content,
        file: `${c.dir}/${file}`,
        readingMinutes: Math.max(1, Math.round(content.split(/\s+/).length / 230)),
      } as Entry<N>;
    }),
  );
  return entries.filter((e) => showDrafts || !e.draft);
}

const dateFmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
export const formatDate = (d: Date) => dateFmt.format(d);

/** Published posts, newest first. Drafts show only during `pnpm dev`. */
export async function getPosts() {
  return (await load("posts")).sort((a, b) => b.date.getTime() - a.date.getTime());
}

/** Case studies, by `order` then newest year. */
export async function getWork() {
  return (await load("work")).sort(
    (a, b) => (a.order ?? 999) - (b.order ?? 999) || Number(b.year) - Number(a.year),
  );
}

export async function getPost(slug: string) {
  return (await getPosts()).find((p) => p.slug === slug) ?? null;
}

export async function getWorkItem(slug: string) {
  return (await getWork()).find((w) => w.slug === slug) ?? null;
}
