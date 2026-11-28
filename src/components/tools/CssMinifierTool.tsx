"use client";

import { useState } from "react";
import { FiMaximize2, FiMinimize2, FiTrash2 } from "react-icons/fi";
import { ActionButton } from "@/components/shared/ActionButton";
import { CodeEditor } from "@/components/shared/CodeEditor";
import { formatCss, minifyCss } from "@/utils/formatters";

const SAMPLE_CSS = `/* Primary button */
.btn-primary {
  background-color: #4f46e5;
  color: #ffffff;
  padding: 10px 18px;
  border-radius: 8px;
}`;

export function CssMinifierTool() {
  const [input, setInput] = useState(SAMPLE_CSS);
  const [output, setOutput] = useState(() => minifyCss(SAMPLE_CSS));

  const savedBytes = Math.max(0, input.length - output.length);
  const savedPct = input.length > 0 ? Math.round((savedBytes / input.length) * 100) : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex flex-wrap items-center gap-2">
          <ActionButton variant="primary" icon={<FiMinimize2 className="h-4 w-4" />} onClick={() => setOutput(minifyCss(input))}>
            Minify CSS
          </ActionButton>
          <ActionButton icon={<FiMaximize2 className="h-4 w-4" />} onClick={() => setOutput(formatCss(input))}>
            Format CSS
          </ActionButton>
          <ActionButton variant="danger" icon={<FiTrash2 className="h-4 w-4" />} onClick={() => { setInput(""); setOutput(""); }}>
            Clear
          </ActionButton>
        </div>
        {output && (
          <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
            Saved {savedBytes} chars ({savedPct}%)
          </span>
        )}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <CodeEditor label="Input CSS" value={input} onChange={setInput} rows={11} showClear onClear={() => setInput("")} />
        <CodeEditor label="Output CSS" value={output} readOnly rows={11} downloadFilename="styles.min.css" downloadMimeType="text/css;charset=utf-8" />
      </div>
    </div>
  );
}
