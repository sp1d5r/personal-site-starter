# Content: start here

Everything on the website comes from the files in this folder. You can change
the site without touching any code. To see every component live, run `pnpm dev`
and open http://localhost:3000/design.

| File | What it controls |
| --- | --- |
| `site.json` | Your name, one-line role, email, top navigation and social links (footer) |
| `pages/home.json` | The homepage (`/`) |
| `pages/<name>.json` | A page at `/<name>`, e.g. `pages/now.json` → `/now` |
| `posts/<name>.mdx` | A blog post at `/writing/<name>`. Listed automatically at `/writing` and in the RSS feed |
| `work/<name>.mdx` | A case study at `/work/<name>`. Listed automatically at `/work` |
| `media/…` | Images, videos and other files, served at `/media/…` (e.g. `media/posts/chart.png` → `/media/posts/chart.png`) |

## Write a blog post

Create `posts/my-post-title.mdx`:

```mdx
---
title: My post title
description: One sentence for search results and link previews (max 160 characters).
date: 2026-12-05
draft: true
---

Write in normal **Markdown**. Use `## Headings`, lists, > quotes, tables and [links](https://example.com).

![Alt text describing the image](/media/posts/photo.jpg "An optional caption")

<Callout type="tip">You can drop in components like this one.</Callout>
```

`draft: true` keeps it off the live site; it still shows on your computer while you run `pnpm dev`.
Delete the line (or set it to `false`) to publish.

## Write a case study

Create `work/client-name.mdx`. Same as a post, with different details at the top:

```mdx
---
title: Northwind Coffee
description: One sentence (max 160 characters).
year: 2026
role: Identity · Packaging
client: Northwind Coffee Roasters
cover: /media/work/northwind-cover.jpg
order: 1
---
```

`cover` is the image on the card and at the top of the page. `order` decides the
position on `/work` (lower first); without it, newest year comes first.

## Components for posts and case studies

Use these anywhere in a `.mdx` file. **Diagrams and animations are built in HTML**,
not exported as images or GIFs: they use the site's fonts and colours, switch to
dark mode on their own and stay sharp. Ask Claude to "add a diagram that shows…".

| Component | Use it for |
| --- | --- |
| `Flow` | A process in boxes and arrows: `<Flow steps={["Brief", "Design", "Launch"]} highlight={1} />` |
| `Stage` | A frame for any custom diagram built from boxes and text. `surface="grid"` adds dot paper |
| `Demo` | An animation, instead of a GIF. Has a pause button, pauses off screen, stays still for people who turn motion off |
| `Timeline` | Dated milestones: `<Timeline items={[{ date: "Week 1", title: "Kick-off" }]} />` |
| `Figure` | An image with a caption. `size="wide"` makes it wider than the text. `srcDark` sets a dark-mode version |
| `Gallery` | Two or three `Figure`s in a grid |
| `Compare` | Before and after, side by side |
| `Video` | A screen recording (`.mp4`). Loops quietly like a GIF but can be paused, and is far smaller |
| `Embed` | A YouTube, Vimeo or Figma link |
| `Callout` | A side note: `type="note"`, `"tip"` or `"warning"` |
| `Steps` + `Step` | Numbered instructions |
| `Kbd` | Keyboard keys: `<Kbd>⌘</Kbd> <Kbd>K</Kbd>` |
| Code | A normal Markdown code fence. Add `title="file.css"` for a filename. Gets a copy button |

Copy-ready examples of every component are on `/design`, under "Show code".

## Add a page

1. Copy `pages/about.json` to `pages/your-page.json`.
2. Change `title` (browser tab) and `description` (search snippet, max 160 characters).
3. Edit, add, remove or reorder the `blocks`.
4. Run `pnpm check:content` to make sure nothing is broken.

## Blocks you can use

Most blocks take an optional `"label"` (the small grey title on the left) and `"id"`
(lowercase, hyphens) so links can jump to them: `"id": "work"` makes `/#work` scroll there.

**intro**: the big serif statement at the top of a page
```json
{ "type": "intro", "eyebrow": "optional small line", "headline": "required",
  "bio": "optional", "status": "optional, shows a green dot",
  "avatar": "optional, e.g. /media/me.jpg",
  "links": [ { "label": "…", "href": "…" } ] }
```

**projects**: selected work, as text rows (`"layout": "list"`) or image cards (`"layout": "cards"`).
Either pull your case studies from `work/` automatically…
```json
{ "type": "projects", "label": "Selected work", "layout": "cards", "from": "work", "limit": 4 }
```
…or list projects by hand:
```json
{ "type": "projects", "label": "Selected work",
  "projects": [ { "title": "required", "description": "required", "year": "optional",
                  "role": "optional", "href": "optional link", "image": "optional, for cards" } ] }
```

**gallery**: a grid of images (moodboards, photography)
```json
{ "type": "gallery", "label": "Process", "columns": 3,
  "images": [ { "src": "/media/…", "alt": "describe the image", "caption": "optional" } ] }
```

**list**: a simple list of things, like a "Now" section
```json
{ "type": "list", "label": "Now",
  "items": [ { "title": "required", "detail": "optional", "href": "optional" } ] }
```

**posts**: your latest blog posts, pulled from `posts/` automatically
```json
{ "type": "posts", "label": "Writing", "limit": 3 }
```

**experience**: work history
```json
{ "type": "experience", "label": "Experience",
  "roles": [ { "role": "required", "company": "required", "period": "2021–Now",
               "description": "optional", "href": "optional" } ] }
```

**prose**: plain paragraphs (the first one is slightly darker)
```json
{ "type": "prose", "label": "optional", "paragraphs": ["…", "…"] }
```

**quote**: a testimonial
```json
{ "type": "quote", "quote": "required", "author": "required", "role": "optional" }
```

**contact**: a closing line with your email and socials (taken from `site.json` unless you override them)
```json
{ "type": "contact", "title": "required", "email": "optional", "links": [ … optional ] }
```

Need a block or component that isn't here? Ask Claude to add one (it uses the `add-block` skill).
