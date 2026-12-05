# Working in this repo

The main user is **not an engineer**: they run their personal site (portfolio + blog) through Claude. Keep explanations jargon-free,
and confirm what will change on the live site before making big edits.

## Where things go

- **Copy, pages, nav, SEO titles/descriptions** → `content/` only. **Blog posts** → `content/posts/*.mdx`. **Case studies** → `content/work/*.mdx`. **Images/video** → `content/media/`. See `content/README.md` for every block and its fields.
- **Colours** → tokens in `design-system/src/styles.css` (light AND dark). **Fonts** → `apps/web/app/layout.tsx`.
- **Diagrams and animations in posts** are built in HTML/SVG with the post components (`Flow`, `Stage`, `Demo`, `Timeline`…), never exported images, GIFs or Mermaid. Catalogue with code at `/design`; follow the `write-post` skill.
- **New kinds of sections/components** → `design-system/src/blocks/`, then register in `apps/web/lib/schema.ts` + `apps/web/lib/blocks.tsx`, then document in `content/README.md`.
- Avoid editing `apps/web/app/` for content changes. Pages are generated from `content/pages/`.

## Rules

- Never hard-code copy in components. If text needs to change, it belongs in `content/`.
- Never use raw hex colours or one-off styles in components. Use the design tokens (`text-ink`, `text-muted`, `border-line`, …). If a needed token is missing, add it to `styles.css`.
- Page `description` must be ≤160 characters (enforced by the schema).
- After editing content, run `pnpm check:content`. After code changes, run `pnpm typecheck` and `pnpm build`.
- When the user asks for a section that no block supports, say so and offer to add a new block rather than hacking it into an existing one.

## Commands

`pnpm dev` (http://localhost:3000, design system page at `/design`) · `pnpm check:content` · `pnpm typecheck` · `pnpm build`

## Skills

Playbooks for common tasks live in `.claude/skills/`: `getting-started`, `add-page`, `edit-content`, `write-post`, `rebrand`, `add-block`. Follow the matching one instead of improvising.

Design-quality skills from the third-party **interfaces** set also live there (`better-typography`, `better-colors`, `better-layout`, `better-ui`, `better-motion`, `better-accessibility`, `better-writing`, `better-interface`, and user-invoked ones like `afk`, `variant`, `interface-review`). When changing anything visual, apply the matching `better-*` skill, and keep its fixes inside this repo's tokens and components.
