---
name: add-block
description: Add a new kind of page section (block) that can be used in content files, such as an image gallery, a "now" list, speaking engagements, a newsletter signup or a case-study header. Use when the user wants a section no existing block supports.
---

# Add a block

A block touches four places. TypeScript catches the first three if one is missed; the fourth is easy to forget.

## Steps

1. **Agree on the fields first.** Sketch the JSON the site owner would write, for example:
   ```json
   { "type": "faq", "title": "Questions", "items": [{ "question": "…", "answer": "…" }] }
   ```
   Confirm it with the user. Keep it simple: plain strings and lists, no HTML or styling options beyond `label` and `id`.

2. **Component:** create `design-system/src/blocks/<Name>.tsx`.
   - Wrap it in `<Section label={label} id={id}>` and build from the existing primitives (`Heading`, `Text`, `TextLink`, `Label`, `Button`).
   - Style only with token utilities (`text-ink`, `text-muted`, `text-faint`, `border-line`, `bg-paper-alt`, `text-accent`). No hex codes, no hard-coded copy.
   - Export it and its props type from `design-system/src/index.ts`.

3. **Schema:** add a `z.object({ type: z.literal("<type>"), ...common, ... })` entry to `blockSchema` in `apps/web/lib/schema.ts`.

4. **Renderer:** add a `case "<type>":` in `apps/web/lib/blocks.tsx`.

5. **Docs:** add the block, with a JSON example, to the "Blocks you can use" section of `content/README.md`.

6. **Use it:** add an example to a page (ask which one), then run `pnpm check:content`, `pnpm typecheck` and `pnpm build`.

7. Add a sample of it to the "Page blocks" part of `/design` (`apps/web/app/design/page.tsx`).

## A component for posts instead?

If the user wants something to use *inside* a post or case study (a new kind of diagram, chart or embed), it's a post component, not a block:

1. Create `design-system/src/post/<Name>.tsx`, wrapped in `FigureFrame` if it's figure-like (so it gets `size` and `caption`). Token utilities only; animations must respect reduced motion (put them inside `Demo`, or use `motion-safe:`).
2. Export it from `design-system/src/post/index.ts`.
3. Register it in `mdxComponents` in `apps/web/lib/mdx.tsx`.
4. Add an entry to `postComponents` in `apps/web/app/design/page.tsx` (rendered live from its code snippet) and a row to the components table in `content/README.md` and the Visuals list in the `write-post` skill.
5. Run `pnpm check:content`, `pnpm typecheck` and `pnpm build`.
