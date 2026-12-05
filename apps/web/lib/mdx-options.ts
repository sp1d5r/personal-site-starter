import { compile } from "@mdx-js/mdx";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { visit } from "unist-util-visit";

/** A paragraph holding only an image becomes a standalone image (so it can render as a <figure>). */
function remarkUnwrapImages() {
  return (tree: any) => {
    visit(tree, "paragraph", (node: any, index: number | undefined, parent: any) => {
      if (node.children.length === 1 && node.children[0].type === "image" && parent && index !== undefined) {
        parent.children[index] = node.children[0];
      }
    });
  };
}

export const mdxOptions: any = {
  remarkPlugins: [remarkGfm, remarkUnwrapImages],
  rehypePlugins: [
    rehypeSlug,
    [rehypeAutolinkHeadings, { behavior: "wrap" }],
    [rehypePrettyCode, { theme: { light: "github-light", dark: "github-dark-dimmed" }, keepBackground: false, defaultLang: "plaintext" }],
  ],
};

/** Compiles without rendering, to surface syntax errors with line numbers (used by `pnpm check:content`). */
export async function checkMdx(source: string) {
  await compile(source, mdxOptions);
}
