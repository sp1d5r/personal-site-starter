import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { pageSchema, siteSchema, type Page, type Site } from "./schema.ts";

// Content lives at the repo root so marketers never have to dig into app code.
export const CONTENT_DIR = path.resolve(/* turbopackIgnore: true */ process.cwd(), "../../content");
const PAGES_DIR = path.join(CONTENT_DIR, "pages");

async function load<T>(file: string, schema: z.ZodType<T>): Promise<T> {
  const raw = await readFile(file, "utf8");
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch (e) {
    throw new Error(`\n✖ ${path.relative(CONTENT_DIR, file)} is not valid JSON: ${(e as Error).message}\n`);
  }
  const result = schema.safeParse(json);
  if (!result.success) {
    throw new Error(`\n✖ ${path.relative(CONTENT_DIR, file)} has problems:\n${z.prettifyError(result.error)}\n`);
  }
  return result.data;
}

export function getSite(): Promise<Site> {
  return load(path.join(CONTENT_DIR, "site.json"), siteSchema);
}

/** Page slugs from filenames: home.json -> "home" (served at "/"), pricing.json -> "pricing". */
export async function listPages(): Promise<string[]> {
  const files = await readdir(PAGES_DIR);
  return files.filter((f) => f.endsWith(".json")).map((f) => f.replace(/\.json$/, ""));
}

export async function getPage(slug: string): Promise<Page | null> {
  if (!(await listPages()).includes(slug)) return null;
  return load(path.join(PAGES_DIR, `${slug}.json`), pageSchema);
}
