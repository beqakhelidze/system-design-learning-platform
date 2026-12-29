import type { MDXComponents } from "mdx/types";
import { Callout } from "@/components/content/Callout";
import { CodeBlock } from "@/components/content/CodeBlock";
import { MermaidDiagram } from "@/components/diagrams/MermaidDiagram";
import { RateLimiterTypes } from "@/features/simulations/RateLimiterTypes";

const components: MDXComponents = {
  h2: ({ children }) => (
    <h2 className="mt-10 text-2xl font-semibold tracking-tight text-foreground">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-8 text-lg font-semibold tracking-tight text-foreground">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="mt-5 text-base font-semibold tracking-tight text-foreground">
      {children}
    </h4>
  ),
  p: ({ children }) => (
    <p className="mt-4 text-base leading-7 text-foreground">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-foreground">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-7 text-foreground">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  strong: ({ children }) => (
    <strong className="font-semibold text-foreground">{children}</strong>
  ),
  a: ({ href, children }) => (
    <a href={href} className="text-accent underline underline-offset-2">
      {children}
    </a>
  ),
  code: ({ children }) => (
    <code className="font-mono text-[0.9em] text-foreground">{children}</code>
  ),
  Callout,
  CodeBlock,
  MermaidDiagram,
  RateLimiterTypes,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
