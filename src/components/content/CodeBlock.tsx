import { codeToHtml } from "shiki";

type CodeBlockProps = {
  code: string;
  language?: string;
};

export async function CodeBlock({
  code,
  language = "ts",
}: CodeBlockProps) {
  "use cache";

  const html = await codeToHtml(code.trim(), {
    lang: language,
    theme: "github-light",
  });

  return (
    <div
      className="mt-6 overflow-x-auto border border-border bg-surface p-4 text-sm [&_pre]:bg-transparent [&_pre]:p-0"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
