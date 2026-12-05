import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, listPages } from "@/lib/content.ts";
import { RenderBlock } from "@/lib/blocks.tsx";

type Props = { params: Promise<{ slug?: string[] }> };

const toSlug = (parts?: string[]) => parts?.join("/") || "home";

// Every file in content/pages becomes a static page at build time.
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await listPages();
  return slugs.map((s) => ({ slug: s === "home" ? [] : [s] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getPage(toSlug((await params).slug));
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    openGraph: { title: page.title, description: page.description },
  };
}

export default async function Page({ params }: Props) {
  const page = await getPage(toSlug((await params).slug));
  if (!page) notFound();
  return page.blocks.map((block, i) => <RenderBlock key={i} block={block} />);
}
