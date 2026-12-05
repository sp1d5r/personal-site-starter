---
name: getting-started
description: Set up this repo on a new machine and get the site running locally. Use when someone is new to the project, asks "how do I start", "how do I run the site", or hits errors like "command not found: node / pnpm / corepack".
---

# Getting started

Walk the user through setup one step at a time. Check each step before moving on. Assume they're not an engineer, so explain what each step is for in one plain sentence.

## 1. Check what's installed

Run `node -v` and `pnpm -v`.

- **Node missing:** ask them to install **Node 22 LTS** from https://nodejs.org (the macOS .pkg installer), then **open a new terminal tab**. The installer needs their password, so they have to run it themselves; don't try to install it for them.
- **Node older than 20.9:** same fix, install Node 22.
- **pnpm missing:** run `npm install -g pnpm`. Add `sudo` only if Node came from the .pkg installer (not nvm or Homebrew). Newer Node versions no longer ship corepack, so don't rely on `corepack enable`.

## 2. Install and run

From the repo root:

```bash
pnpm install
pnpm dev
```

Then point them to:
- http://localhost:3000 for the site
- http://localhost:3000/design for the design system preview

## 3. Give them the tour (keep it short)

- `content/` is **their** folder. Every page and all the text on the site lives here as simple files.
- `design-system/` controls how things **look**: colours, fonts, components.
- `apps/web/` is the plumbing. They should rarely need it.

Then tell them what they can ask you next:
- "Add a pricing page" (uses the **add-page** skill)
- "Change the homepage headline" (uses the **edit-content** skill)
- "Make the brand colour green" (uses the **rebrand** skill)
- "I need a new kind of section, like a pricing table" (uses the **add-block** skill)

## Common problems

| Symptom | Fix |
| --- | --- |
| `command not found: node` / `corepack` | Node isn't installed, or the terminal tab predates the install. Install it, open a new tab. |
| `EACCES` on `corepack enable` | Re-run with `sudo`. |
| Port 3000 in use | `pnpm dev -- -p 3001` |
| Build error that names a file in `content/` | A content file is malformed. Run `pnpm check:content` and fix the field it names. |
