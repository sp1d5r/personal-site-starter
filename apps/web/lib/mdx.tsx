import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import type { ComponentProps } from "react";
import {
  Callout,
  CodeBlock,
  Compare,
  Demo,
  Embed,
  Figure,
  Flow,
  Gallery,
  Kbd,
  Stage,
  Step,
  Steps,
  Timeline,
  Video,
  type FigureProps,
} from "@starter/design-system";
import { imageDimensions } from "./media.ts";
import { mdxOptions } from "./mdx-options.ts";

/** Figure that knows the size of local images so the page doesn't jump while loading. */
async function MdxFigure(props: FigureProps) {
  const dims = await imageDimensions(props.src);
  return <Figure {...dims} {...props} />;
}

/** Everything a post or case study can use. Markdown images become captioned figures: ![alt](src "caption") */
export const mdxComponents = {
  Figure: MdxFigure,
  Gallery,
  Compare,
  Video,
  Embed,
  Stage,
  Demo,
  Flow,
  Timeline,
  Callout,
  Steps,
  Step,
  Kbd,
  pre: CodeBlock,
  img: (p: ComponentProps<"img">) => <MdxFigure src={String(p.src ?? "")} alt={p.alt ?? ""} caption={p.title} />,
};

export async function MDXContent({ source }: { source: string }) {
  const { default: Content } = await evaluate(source, { ...runtime, ...mdxOptions });
  return <Content components={mdxComponents} />;
}
