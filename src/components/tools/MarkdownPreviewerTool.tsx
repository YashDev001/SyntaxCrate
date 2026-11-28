"use client";

import { useMemo, useState } from "react";
import { CodeEditor } from "@/components/shared/CodeEditor";
import { renderMarkdownToSafeHtml } from "@/utils/formatters";

const SAMPLE_MD = `# SyntaxCrate Markdown Previewer

Write **Markdown** on the left and preview *sanitized* HTML on the right.

## Features
- Headings, lists, and blockquotes
- Inline \`code\` and fenced blocks
- [Safe external links](https://nextjs.org)

> All rendering happens locally in your browser.

\`\`\`ts
export const greet = (name: string) => \`Hello, \${name}!\`;
\`\`\``;

export function MarkdownPreviewerTool() {
  const [markdown, setMarkdown] = useState(SAMPLE_MD);

  const html = useMemo(() => renderMarkdownToSafeHtml(markdown), [markdown]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <CodeEditor
        label="Markdown"
        value={markdown}
        onChange={setMarkdown}
        rows={14}
        downloadFilename="document.md"
        downloadMimeType="text/markdown;charset=utf-8"
        showClear
        onClear={() => setMarkdown("")}
      />
      <div className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="border-b border-zinc-200 bg-zinc-50/80 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300">
          Live Preview
        </div>
        <div
          className="md-preview min-h-[20rem] overflow-y-auto p-5 text-sm text-zinc-800 dark:text-zinc-200"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  );
}
