---
name: write-post
description: Write, edit, or publish a blog post or case study on the site, including diagrams, animations, images, video and code. Use when the user wants to draft a post, turn notes into an article, add a diagram or animation to a post, write up a project, edit an existing post, or publish a draft.
---

# Write a post

Posts are MDX files (Markdown plus components) in `content/posts/`. The filename becomes the URL:
`content/posts/five-rules.mdx` → `/writing/five-rules`. They appear on `/writing`, in the
homepage `posts` block and in `/rss.xml` automatically, newest first.

Case studies work the same way in `content/work/` → `/work/<slug>`, with `year`, `role`,
`client`, `cover` and `order` in the frontmatter instead of `date` (see `content/README.md`).

## Steps

1. **Understand the post.** Ask what it's about, who it's for and roughly how long, if not given. If they paste notes, work from their words; don't invent facts, clients or numbers.
2. **Create the file** with frontmatter:
   ```mdx
   ---
   title: Short, specific title
   description: One sentence, 160 characters or fewer.
   date: YYYY-MM-DD
   draft: true
   ---
   ```
   Filename: lowercase, hyphens, `.mdx`, based on the title. New posts start as `draft: true` unless the user says to publish.
3. **Write the body** in Markdown: short paragraphs, `##` subheadings every few paragraphs, lists where things are genuinely parallel, `>` for a pull quote. No `#` heading in the body; the title is rendered from frontmatter.
4. **Add visuals** where they help (see below).
5. **Validate:** `pnpm check:content`. It compiles every post, so a broken component shows up here with a line number.
6. **Show it** at http://localhost:3000/writing/<slug>, in light and dark mode. Drafts are visible locally only.
7. **Publishing** = remove `draft: true` (and update `date` to today if they want). Confirm before publishing.

## Visuals

The full catalogue, with copy-ready code, is at http://localhost:3000/design (source: `apps/web/app/design/page.tsx`). Components are registered in `apps/web/lib/mdx.tsx`.

**Diagrams and animations are HTML, never exported images, GIFs or Mermaid.** That's the point: they use the site's fonts and tokens, switch to dark mode, stay sharp and are editable as text.

- **Process / sequence** → `<Flow steps={[...]} highlight={i} caption="…" />`. Steps can be `{ label, note }`.
- **Milestones** → `<Timeline items={[{ date, title, body }]} />`.
- **Anything else** (layers, maps, comparisons, annotated sketches) → `<Stage label="what it shows" surface="panel|grid|plain">` with Tailwind-styled `div`s or inline `<svg>` inside.
- **Animation** (instead of a GIF) → `<Demo label="what happens" caption="…">` with HTML or SVG inside, using the animation utilities: `animate-float`, `animate-draw` (on an SVG shape with `pathLength="1"` and `[stroke-dasharray:1]`), `animate-orbit`, `animate-ping-soft`, `animate-blink`, `animate-marquee`, `animate-fade-cycle`. Stagger with `[animation-delay:300ms]`. Demo already handles pausing, off-screen and reduced motion, so don't add `motion-safe:` inside it.
- **Images** → `![alt](/media/posts/file.jpg "caption")` or `<Figure src alt caption size="wide" srcDark="…" />`. Files go in `content/media/`. Several: `<Gallery columns={2|3}>`; before/after: `<Compare before={{src, alt}} after={{src, alt}} />`.
- **Real screen recordings** → `<Video src="/media/….mp4" title="…" />` (an `.mp4`, not a GIF).
- **YouTube / Vimeo / Figma** → `<Embed src="…" title="…" />`.
- **Asides** → `<Callout type="note|tip|warning">`. **How-tos** → `<Steps><Step title="…">…</Step></Steps>`. **Keys** → `<Kbd>`.
- **Code** → a normal fence; add `title="file.ts"` and `{2,4}` to highlight lines.

Rules for HTML diagrams:
- Colours only from tokens: `bg-paper`, `bg-paper-alt`, `text-ink`, `text-muted`, `text-faint`, `border-line`, `border-accent`, `bg-accent`, `fill-ink`, `stroke-ink`, `fill-accent`… Never hex. Then dark mode is automatic.
- Use `accent` for the one thing the reader should notice. Everything else is ink, muted and line.
- Always give `Stage` and `Demo` a `label` describing what the diagram shows (it's what screen readers hear), and use real text for words, not paths.
- MDX uses `className`, not `class`, and `style={{ … }}` objects. Keep diagrams narrow enough to read on a phone: stack with `grid` and `sm:grid-cols-…`.
- Check it at phone width and in dark mode before showing the user.

## Voice

Match the existing posts in `content/posts/`: first person, plain words, specific examples, no filler intros ("In today's fast-paced world…"). When asked to "improve" a draft, keep the author's voice and explain the main changes.
