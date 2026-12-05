---
name: getting-started
description: Set up this repo on a new machine, make it the user's own repository in their GitHub account, and get the site running locally. Use when someone is new to the project, asks "how do I start", "how do I run the site", "set this up in my GitHub", "save my changes to GitHub", "pull in updates from the starter", or hits errors like "command not found: node / pnpm / corepack".
---

# Getting started

Walk the user through setup one step at a time. Check each step before moving on. Assume they're not an engineer, so explain what each step is for in one plain sentence.

## 1. Check what's installed

Run `node -v` and `pnpm -v`.

- **Node missing:** ask them to install **Node 22 LTS** from https://nodejs.org (the macOS .pkg installer), then **open a new terminal tab**. The installer needs their password, so they have to run it themselves; don't try to install it for them.
- **Node older than 20.9:** same fix, install Node 22.
- **pnpm missing:** run `npm install -g pnpm`. Add `sudo` only if Node came from the .pkg installer (not nvm or Homebrew). Newer Node versions no longer ship corepack, so don't rely on `corepack enable`.

## 2. Make it their own on GitHub

The project starts from the public template `sp1d5r/personal-site-starter`. The user should work in **their own** repository, never in the template's.

Check first: `git remote -v`.
- `origin` points to their own account → already done, skip this step.
- `origin` points to `sp1d5r/personal-site-starter`, or there's no project folder yet → set it up as below.

1. `gh --version`. If it's missing, ask them to install the GitHub CLI from https://cli.github.com (the macOS installer) and reopen the terminal.
2. `gh auth status`. If they're not signed in, ask them to run `gh auth login` themselves (GitHub.com → HTTPS → Yes → Login with a web browser). It opens a browser sign-in, which you must not do for them. Confirm the account shown is **their** account.
3. `git config --global user.name` and `user.email`. If either is empty, ask for their name and GitHub email, then set them.
4. Ask what to call the repository (default `my-site`), and whether it should be private (default) or public.
5. Create it. If there's no folder yet, clone first:
   ```bash
   cd ~ && gh repo clone sp1d5r/personal-site-starter my-site
   cd ~/my-site && git remote rename origin starter
   gh repo create my-site --private --source=. --remote=origin --push
   ```
   If they already have the folder with `origin` pointing at the template, skip the clone and run the last two lines from inside it.
6. Verify with `git remote -v`: `origin` is theirs, and `starter` is the template. Tell them the repository's URL.

From then on:
- **"Save my changes to GitHub"** → show what changed (`git status`), commit with a plain-English message, and `git push` (to `origin`). Never push to `starter`.
- **"Pull in updates from the starter"** → `git fetch starter`, then `git merge starter/main`. If a merge conflict touches `content/`, keep **their** version of the content. Then run `pnpm check:content`, `pnpm typecheck` and `pnpm build` before pushing.

## 3. Install and run

From the repo root:

```bash
pnpm install
pnpm dev
```

Then point them to:
- http://localhost:3000 for the site
- http://localhost:3000/design for the design system preview

## 4. Give them the tour (keep it short)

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
