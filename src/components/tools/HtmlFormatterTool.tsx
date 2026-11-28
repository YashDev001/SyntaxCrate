"use client";

import { useState } from "react";
import { FiMaximize2, FiMinimize2, FiTrash2 } from "react-icons/fi";
import { ActionButton } from "@/components/shared/ActionButton";
import { CodeEditor } from "@/components/shared/CodeEditor";
import { formatHtml, minifyHtml } from "@/utils/formatters";

const SAMPLE_HTML = `<div class="card"><h2>SyntaxCrate</h2><p>Fast browser utilities.</p></div>`;

export function HtmlFormatterTool() {
  const [input, setInput] = useState(SAMPLE_HTML);
  const [output, setOutput] = useState(() => formatHtml(SAMPLE_HTML));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <ActionButton variant="primary" icon={<FiMaximize2 className="h-4 w-4" />} onClick={() => setOutput(formatHtml(input))}>
          Format HTML
        </ActionButton>
        <ActionButton icon={<FiMinimize2 className="h-4 w-4" />} onClick={() => setOutput(minifyHtml(input))}>
          Minify HTML
        </ActionButton>
        <ActionButton variant="danger" icon={<FiTrash2 className="h-4 w-4" />} onClick={() => { setInput(""); setOutput(""); }}>
          Clear
        </ActionButton>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <CodeEditor label="Input HTML" value={input} onChange={setInput} rows={11} showClear onClear={() => setInput("")} />
        <CodeEditor label="Output HTML" value={output} readOnly rows={11} downloadFilename="formatted.html" downloadMimeType="text/html;charset=utf-8" />
      </div>
    </div>
  );
}
