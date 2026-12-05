---
name: rebrand
description: Change the site's look: colours, fonts, light/dark palette. Use when the user asks to change colours, match brand guidelines, change the font, or adjust dark mode.
---

# Rebrand

Every visual decision comes from the **design tokens** in `design-system/src/styles.css`. Change a token and the whole site follows. Never restyle individual components to get a brand change.

## Colour tokens

Defined twice in `styles.css`: under `:root` (light mode) and under `@media (prefers-color-scheme: dark)` (dark mode). **Always change both.**

| Token | Controls |
| --- | --- |
| `--paper` / `--paper-alt` | Page background / hover rows and code blocks |
| `--ink` | Headings and main text |
| `--muted` | Body copy and descriptions |
| `--faint` | Labels, dates, metadata |
| `--line` | Dividers and underlines |
| `--accent` | Hover colour for links and titles, quote rule in posts |
| `--positive` | The "available" status dot |
| `--selection` | Text highlight colour |

## Fonts

Fonts are loaded in `apps/web/app/layout.tsx` with `next/font/google` and passed in as `--font-body` (sans), `--font-serif` (display headings) and `--font-code` (labels, dates). To change one, swap the import there and keep the same `variable` name. `next/font/local` works for licensed font files placed in `apps/web/app/fonts/`.

## Steps

1. Get exact values if they have brand guidelines. For a vague direction ("warmer", "more minimal"), propose concrete values and confirm.
2. Edit the tokens in both light and dark blocks. Keep `--muted` on `--paper` at a contrast ratio of at least 4.5:1; `--faint` is for small metadata only.
3. Ask them to check http://localhost:3000/design in both light and dark mode (System Settings → Appearance), then the homepage.

## Adding a new token

Add the raw value under `:root` and the dark block, then map it in `@theme inline` (e.g. `--color-highlight: var(--highlight);`). Tailwind then generates `bg-highlight`, `text-highlight`, and so on. Add it to the swatch list in `apps/web/app/design/page.tsx`.
