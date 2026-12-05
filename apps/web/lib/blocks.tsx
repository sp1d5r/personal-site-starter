import { Contact, Experience, GalleryBlock, Intro, List, PostList, Projects, Prose, Quote } from "@starter/design-system";
import { getSite } from "./content.ts";
import { formatDate, getPosts, getWork } from "./collections.ts";
import type { Block } from "./schema.ts";

/** Maps a content block's "type" to its design-system component. */
export async function RenderBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "intro":
      return <Intro {...block} />;
    case "projects": {
      const projects = block.from
        ? (await getWork()).map((w) => ({ title: w.title, description: w.description, year: w.year, role: w.role, href: w.href, image: w.cover }))
        : (block.projects ?? []);
      return <Projects label={block.label} id={block.id} layout={block.layout} projects={projects.slice(0, block.limit ?? projects.length)} />;
    }
    case "gallery":
      return <GalleryBlock {...block} />;
    case "list":
      return <List {...block} />;
    case "posts": {
      const all = await getPosts();
      const posts = all.slice(0, block.limit ?? 5).map((p) => ({
        title: p.title,
        href: p.href,
        date: p.date.toISOString(),
        dateLabel: formatDate(p.date),
      }));
      const more = all.length > posts.length ? { label: "All writing", href: "/writing" } : undefined;
      return <PostList label={block.label} id={block.id} posts={posts} more={more} />;
    }
    case "experience":
      return <Experience {...block} />;
    case "prose":
      return <Prose {...block} />;
    case "quote":
      return <Quote {...block} />;
    case "contact": {
      const site = await getSite();
      return <Contact {...block} email={block.email ?? site.email} links={block.links ?? site.socials} />;
    }
  }
}
