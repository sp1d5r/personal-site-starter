---
name: add-page
description: Create a new page on the site (e.g. now, uses, a case study, a speaking page). Use when the user asks to add, create, or duplicate a page.
---

# Add a page

Pages are JSON files in `content/pages/`. The filename becomes the URL: `pricing.json` → `/pricing`. `home.json` is `/`.

## Steps

1. **Clarify before writing.** Ask what the page is for and who it's for, if the request doesn't say. Suggest a block outline (e.g. intro → prose → projects → contact) and confirm it.
2. **Pick a URL-friendly filename:** lowercase, hyphens, no spaces (`spring-launch.json`).
3. **Write the file** using only the block types documented in `content/README.md`. The format is defined in `apps/web/lib/schema.ts`; that file is the source of truth if the two disagree.
   - `title`: short, used in the browser tab and search results.
   - `description`: one sentence, **160 characters or fewer**.
4. **Link it** if it should be findable: add it to `nav` and/or `footerLinks` in `content/site.json`. Ask first; campaign pages often shouldn't be in the nav.
5. **Validate:** run `pnpm check:content` and fix anything it reports.
6. **Show it:** tell them the local URL (http://localhost:3000/<slug>). If `pnpm dev` is already running, it updates live.

## Don't

- Don't create files in `apps/web/app/` for a content page. The catch-all route builds every file in `content/pages/` automatically.
- Don't invent block types. If what they want doesn't exist, offer the **add-block** skill instead.
