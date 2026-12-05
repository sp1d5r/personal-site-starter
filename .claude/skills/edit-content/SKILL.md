---
name: edit-content
description: Change wording, headlines, bio, projects, experience, links, quotes, navigation or SEO text on existing pages. Use for any copy edit, reordering or removing sections, or updating nav/footer links.
---

# Edit content

All site text lives in `content/`:

- `content/site.json`: name, role, email, top nav, social links
- `content/pages/*.json`: each page's title, description and blocks

## Steps

1. **Find the right file.** If they describe a page by what's on it ("the page with the customer quote"), search `content/pages/` for the text.
2. **Make the edit** in the JSON, keeping the structure intact. Moving a block up or down = moving its `{ ... }` object in the `blocks` list.
3. **Keep SEO fields healthy:** `description` stays at 160 characters or fewer; `title` stays short.
4. **Validate:** `pnpm check:content`.
5. **Summarise** the change in plain words: what it said before and what it says now.

## Copy guidance

When asked to "improve" or "rewrite" copy, offer 2–3 options rather than one, keep headlines short and specific, and keep the owner's voice: first person, plain words, no buzzwords.

## Don't

- Never put copy into React components. If text seems hard-coded in `design-system/` or `apps/web/`, move it into `content/` (and its schema) instead of editing it in place.
