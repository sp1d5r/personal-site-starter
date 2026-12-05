// Validates every content file without running a full build.
// Usage (from repo root): pnpm check:content
import { getPage, getSite, listPages } from "../lib/content.ts";
import { getPosts, getWork } from "../lib/collections.ts";
import { checkMdx } from "../lib/mdx-options.ts";

let failed = false;
const check = async (label: string, fn: () => Promise<unknown>) => {
  try {
    await fn();
    console.log(`✔ ${label}`);
  } catch (e) {
    failed = true;
    console.error(`✖ ${label}\n${(e as Error).message}\n`);
  }
};

await check("site.json", getSite);
for (const slug of await listPages()) await check(`pages/${slug}.json`, () => getPage(slug));
for (const entry of [...(await getPosts()), ...(await getWork())]) {
  await check(entry.file, () => checkMdx(entry.body));
}

if (failed) process.exit(1);
console.log("\nAll content looks good.");
