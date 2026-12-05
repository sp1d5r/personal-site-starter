# Starter Repo

A Next.js personal site (portfolio + blog), built so a non-developer can run it day-to-day with Claude.

```
.
├── .claude/skills/   ← Step-by-step playbooks for Claude (getting-started, add-page, …).
├── content/          ← You work here. JSON pages, MDX posts and case studies, media, site settings.
├── design-system/    ← Brand tokens + React components (its own package).
└── apps/
    └── web/          ← Next.js app. Turns content into pages using the design system.
```

The split is the point:

- **content/** is *what* the site says. The site owner edits it.
- **design-system/** is *how* it looks. Design and engineering own it.
- **apps/web/** is the glue. It rarely needs to change.

## Quick start

Needs Node 20.9+ (22 recommended) and pnpm.

```bash
npm install -g pnpm   # add sudo if you installed Node with the .pkg
pnpm install
pnpm dev
```

Open http://localhost:3000. The live design system page is at `/design`.

## Working with Claude

The `.claude/skills/` folder holds playbooks Claude Code follows automatically. You can also run one directly:

| Skill | Use it to… |
| --- | --- |
| `/getting-started` | Set up a new machine and run the site |
| `/add-page` | Create a new page |
| `/edit-content` | Change copy, links, nav or SEO text |
| `/write-post` | Draft, edit or publish a blog post |
| `/rebrand` | Change colours and fonts (light + dark) |
| `/add-block` | Add a new kind of section |

### Design skills (third-party)

`.claude/skills/` also includes the [interfaces](https://github.com/jakubkrehel/skills) skill set (MIT) for interface quality. Claude uses the `better-*` ones automatically when it touches the design; the rest you run by name:

| Skill | Use it to… |
| --- | --- |
| `/better-interface` | Review a page across accessibility, layout, type, colour, polish and motion |
| `/interface-review` | Review your uncommitted changes or a branch for design regressions |
| `/variant` | Try several versions of a component and pick one |
| `/build-design` | Build a section from a Figma file or screenshot |
| `/explain-interface` | Learn how another website or effect was built |
| `/afk` | Let Claude improve the site on a local branch while you're away |

Others: `better-typography`, `better-colors`, `better-layout`, `better-ui`, `better-motion`, `better-accessibility`, `better-writing`, `break`, `state-machine`, `upskill`. See `.claude/skills/INTERFACES-SOURCE.md`.

`.claude` is a hidden folder. In Finder, press **Cmd + Shift + .** to show it.

## Commands

| Command| Command | What it does |
| --- | --- |
| `pnpm dev` | Run the site locally with hot reload |
| `pnpm check:content` | Validate every content file and show friendly errors |
| `pnpm build` | Production build (also validates content) |
| `pnpm typecheck` | TypeScript check across all packages |

## How it fits together

1. `content/pages/*.json` holds a list of **blocks** (`intro`, `projects`, `posts`, …); `content/posts/*.mdx` and `content/work/*.mdx` hold blog posts and case studies, which can use the post components (diagrams, animations, figures) listed on `/design`.
2. `apps/web/lib/schema.ts` validates them with Zod, so a typo fails with a clear message.
3. `apps/web/lib/blocks.tsx` maps each block type to a component from `@starter/design-system`.
4. `apps/web/app/[[...slug]]/page.tsx` statically builds one page per content file.

### Change the brand

Edit the tokens in `design-system/src/styles.css` (light and dark palettes). Fonts load in `apps/web/app/layout.tsx`.
Every component uses them through Tailwind v4 utilities (`text-ink`, `bg-paper-alt`, `font-display`, …).

### Add a new block type

1. Build the component in `design-system/src/blocks/` and export it from `design-system/src/index.ts`.
2. Add its schema to `blockSchema` in `apps/web/lib/schema.ts`.
3. Add a `case` in `apps/web/lib/blocks.tsx` (TypeScript will flag it if you forget).
4. Document it in `content/README.md` so the site owner knows it exists.

## Deploying

Works on Vercel out of the box: import the repo and set the **Root Directory** to `apps/web`.
Vercel detects the pnpm workspace and Turborepo automatically.
