"use client";

import { useState } from "react";
import { FiRefreshCw } from "react-icons/fi";
import { ActionButton } from "@/components/shared/ActionButton";
import { CodeEditor } from "@/components/shared/CodeEditor";
import { generateUuidV4 } from "@/utils/crypto";

export function UuidGeneratorTool() {
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [hyphens, setHyphens] = useState(true);
  const [output, setOutput] = useState("");

  const generate = () => {
    const safeCount = Math.max(1, Math.min(100, count));
    const list = Array.from({ length: safeCount }, () => {
      let id = generateUuidV4();
      if (!hyphens) id = id.replace(/-/g, "");
      if (uppercase) id = id.toUpperCase();
      return id;
    });
    setOutput(list.join("\n"));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <span>Count:</span>
            <input
              type="number"
              min={1}
              max={100}
              value={count}
              onChange={(e) => setCount(Number(e.target.value) || 1)}
              className="w-20 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-sm dark:border-zinc-700 dark:bg-zinc-950"
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} className="rounded" />
            <span>Uppercase</span>
          </label>
          <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <input type="checkbox" checked={hyphens} onChange={(e) => setHyphens(e.target.checked)} className="rounded" />
            <span>Include Hyphens</span>
          </label>
        </div>

        <ActionButton variant="primary" icon={<FiRefreshCw className="h-4 w-4" />} onClick={generate}>
          Generate UUIDs
        </ActionButton>
      </div>

      <CodeEditor
        label="Generated UUID v4 List"
        value={output}
        readOnly
        rows={10}
        placeholder="Click 'Generate UUIDs' to create cryptographically random v4 UUIDs..."
        downloadFilename="uuids.txt"
      />
    </div>
  );
}
