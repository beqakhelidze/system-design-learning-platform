"use client";

import { useEffect, useId, useState } from "react";

type MermaidDiagramProps = {
  title: string;
  chart: string;
  caption: string;
};

export function MermaidDiagram({ title, chart, caption }: MermaidDiagramProps) {
  const reactId = useId();
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const isSequence = chart.trimStart().startsWith("sequenceDiagram");

  useEffect(() => {
    let cancelled = false;

    async function renderChart() {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          themeVariables: {
            background: "#fbfaf7",
            primaryColor: "#efebe3",
            primaryTextColor: "#1b1a17",
            primaryBorderColor: "#1e4d6b",
            lineColor: "#5f5b54",
            secondaryColor: "#f6f4ef",
            tertiaryColor: "#fbfaf7",
            fontFamily: "ui-sans-serif, system-ui, sans-serif",
            fontSize: "13px",
          },
          flowchart: {
            useMaxWidth: true,
            nodeSpacing: 22,
            rankSpacing: 24,
            padding: 6,
          },
          sequence: {
            useMaxWidth: true,
            mirrorActors: false,
            actorMargin: 28,
            messageMargin: 24,
            boxMargin: 4,
            noteMargin: 6,
            width: 108,
            height: 32,
          },
        });

        const id = `mermaid-${reactId.replace(/:/g, "")}`;
        const result = await mermaid.render(id, chart);

        if (!cancelled) {
          setSvg(result.svg);
          setError(null);
        }
      } catch {
        if (!cancelled) {
          setError("The diagram could not be rendered.");
        }
      }
    }

    void renderChart();

    return () => {
      cancelled = true;
    };
  }, [chart, reactId]);

  return (
    <figure className="mt-4 border border-border bg-surface p-3">
      <figcaption className="text-sm font-semibold text-foreground">
        {title}
      </figcaption>
      <div className="mt-3 overflow-x-auto">
        {error ? (
          <p className="text-sm text-muted">{error}</p>
        ) : svg ? (
          <div
            className={`flex justify-start sm:justify-center [&_svg]:h-auto [&_svg]:w-auto [&_svg]:max-w-none sm:[&_svg]:max-w-full ${
              isSequence
                ? "sm:[&_svg]:max-h-[var(--diagram-sequence-max-height)]"
                : "sm:[&_svg]:max-h-[var(--diagram-max-height)]"
            }`}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : (
          <p className="text-sm text-muted">Rendering diagram.</p>
        )}
      </div>
      <p className="mt-2 text-sm leading-6 text-muted">{caption}</p>
    </figure>
  );
}
