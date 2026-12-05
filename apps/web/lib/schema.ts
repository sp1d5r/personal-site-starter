import { z } from "zod";

/**
 * The shape of every content file. If an edit doesn't match, the build
 * stops with a readable error pointing at the exact field.
 * Adding a new block? Add its schema here AND its component in lib/blocks.tsx.
 */
const link = z.object({ label: z.string().min(1), href: z.string().min(1) });
// Every block can take a section label and an anchor id (for links like "/#work").
const common = {
  label: z.string().optional(),
  id: z.string().regex(/^[a-z0-9-]+$/, "use lowercase letters, numbers and hyphens").optional(),
};

export const blockSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("intro"),
    eyebrow: z.string().optional(),
    headline: z.string().min(1),
    bio: z.string().optional(),
    status: z.string().optional(),
    avatar: z.string().optional(),
    links: z.array(link).optional(),
    id: common.id,
  }),
  z
    .object({
      type: z.literal("projects"),
      ...common,
      layout: z.enum(["list", "cards"]).optional(),
      from: z.literal("work").optional().describe("Pull projects from content/work instead of listing them here"),
      limit: z.number().int().positive().optional(),
      projects: z
        .array(
          z.object({
            title: z.string().min(1),
            description: z.string().min(1),
            year: z.string().optional(),
            role: z.string().optional(),
            href: z.string().optional(),
            image: z.string().optional(),
          }),
        )
        .optional(),
    })
    .refine((b) => b.from || b.projects?.length, { message: "add a \"projects\" list, or set \"from\": \"work\"" }),
  z.object({
    type: z.literal("gallery"),
    ...common,
    columns: z.union([z.literal(2), z.literal(3)]).optional(),
    images: z.array(z.object({ src: z.string().min(1), alt: z.string(), caption: z.string().optional() })).min(1),
  }),
  z.object({
    type: z.literal("list"),
    ...common,
    items: z.array(z.object({ title: z.string().min(1), detail: z.string().optional(), href: z.string().optional() })).min(1),
  }),
  z.object({
    type: z.literal("posts"),
    ...common,
    limit: z.number().int().positive().optional().describe("How many recent posts to show"),
  }),
  z.object({
    type: z.literal("experience"),
    ...common,
    roles: z
      .array(
        z.object({
          company: z.string().min(1),
          role: z.string().min(1),
          period: z.string().min(1),
          description: z.string().optional(),
          href: z.string().optional(),
        }),
      )
      .min(1),
  }),
  z.object({
    type: z.literal("prose"),
    ...common,
    paragraphs: z.array(z.string()).min(1),
  }),
  z.object({
    type: z.literal("quote"),
    ...common,
    quote: z.string().min(1),
    author: z.string().min(1),
    role: z.string().optional(),
  }),
  z.object({
    type: z.literal("contact"),
    ...common,
    title: z.string().min(1),
    email: z.string().email().optional().describe("Defaults to the email in site.json"),
    links: z.array(link).optional(),
  }),
]);

export const pageSchema = z.object({
  title: z.string().min(1).describe("Browser tab + search result title"),
  description: z.string().min(1).max(160).describe("Search result snippet, max 160 chars"),
  blocks: z.array(blockSchema).min(1),
});

export const siteSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1).describe("One line, e.g. 'Designer & writer'"),
  url: z.string().url(),
  email: z.string().email(),
  nav: z.array(link),
  socials: z.array(link),
});

export const postSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1).max(160),
  date: z.coerce.date(),
  draft: z.boolean().optional(),
});

export const workSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1).max(160),
  year: z.coerce.string(),
  role: z.string().optional().describe("e.g. Identity · Packaging"),
  client: z.string().optional(),
  cover: z.string().optional().describe("Image in content/media, e.g. /media/northwind-cover.svg"),
  order: z.number().optional().describe("Lower numbers show first; otherwise newest year first"),
  draft: z.boolean().optional(),
});

export type Block = z.infer<typeof blockSchema>;
export type Page = z.infer<typeof pageSchema>;
export type Site = z.infer<typeof siteSchema>;
