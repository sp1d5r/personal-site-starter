import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/Article.tsx";
import { formatDate, getPost, getPosts } from "@/lib/collections.ts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date.toISOString() },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const posts = await getPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  if (i === -1) notFound();
  const post = posts[i];
  const link = (p?: (typeof posts)[number]) => (p ? { title: p.title, href: p.href } : null);
  return (
    <Article
      back={{ title: "Writing", href: "/writing" }}
      title={post.title}
      meta={
        <>
          <time dateTime={post.date.toISOString()}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
          {post.draft && <span className="ml-2 text-accent">· Draft</span>}
        </>
      }
      body={post.body}
      prev={link(posts[i + 1])}
      next={link(posts[i - 1])}
    />
  );
}
