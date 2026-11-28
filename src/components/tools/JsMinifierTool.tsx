"use client";

import { useState } from "react";
import { FiMinimize2, FiTrash2 } from "react-icons/fi";
import { ActionButton } from "@/components/shared/ActionButton";
import { CodeEditor } from "@/components/shared/CodeEditor";
import { minifyJs } from "@/utils/formatters";

const SAMPLE_JS = `// Calculate sum of an array
function sumArray(numbers) {
  let total = 0;
  for (const n of numbers) {
    total += n;
  }
  return total;
}`;

export function JsMinifierTool() {
  const [input, setInput] = useState(SAMPLE_JS);
  const [output, setOutput] = useState(() => minifyJs(SAMPLE_JS));

  const savedBytes = Math.max(0, input.length - output.length);
  const savedPct = input.length > 0 ? Math.round((savedBytes / input.length) * 100) : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex items-center gap-2">
          <ActionButton variant="primary" icon={<FiMinimize2 className="h-4 w-4" />} onClick={() => setOutput(minifyJs(input))}>
            Minify JavaScript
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
        <CodeEditor label="Input JavaScript" value={input} onChange={setInput} rows={11} showClear onClear={() => setInput("")} />
        <CodeEditor label="Minified JavaScript" value={output} readOnly rows={11} downloadFilename="script.min.js" downloadMimeType="application/javascript;charset=utf-8" />
      </div>
    </div>
  );
}
