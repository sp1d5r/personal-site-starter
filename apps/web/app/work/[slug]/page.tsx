import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Figure } from "@starter/design-system";
import { Article } from "@/components/Article.tsx";
import { getWork, getWorkItem } from "@/lib/collections.ts";
import { imageDimensions } from "@/lib/media.ts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getWork()).map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await getWorkItem((await params).slug);
  if (!item) return {};
  return { title: item.title, description: item.description, openGraph: { title: item.title, description: item.description, images: item.cover ? [item.cover] : undefined } };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const work = await getWork();
  const i = work.findIndex((w) => w.slug === slug);
  if (i === -1) notFound();
  const item = work[i];
  const link = (w?: (typeof work)[number]) => (w ? { title: w.title, href: w.href } : null);
  const dims = item.cover ? await imageDimensions(item.cover) : {};
  return (
    <Article
      back={{ title: "Work", href: "/work" }}
      title={item.title}
      intro={item.description}
      meta={[item.client, item.role, item.year].filter(Boolean).join(" · ")}
      cover={item.cover ? <Figure src={item.cover} alt="" size="wide" className="mt-12" {...dims} /> : undefined}
      body={item.body}
      prev={link(work[i - 1])}
      next={link(work[i + 1])}
    />
  );
}
