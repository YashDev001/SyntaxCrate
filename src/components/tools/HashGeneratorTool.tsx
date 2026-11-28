"use client";

import { useEffect, useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";
import { CodeEditor } from "@/components/shared/CodeEditor";
import { copyToClipboard } from "@/utils/clipboard";
import { computeShaHashes } from "@/utils/crypto";

export function HashGeneratorTool() {
  const [input, setInput] = useState("SyntaxCrate");
  const [hashes, setHashes] = useState<Record<string, string>>({});
  const [copiedAlg, setCopiedAlg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    computeShaHashes(input).then((result) => {
      if (active) setHashes(result);
    });
    return () => {
      active = false;
    };
  }, [input]);

  const handleCopy = async (alg: string, value: string) => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedAlg(alg);
      setTimeout(() => setCopiedAlg(null), 1600);
    }
  };

  return (
    <div className="space-y-4">
      <CodeEditor
        label="Input Text"
        value={input}
        onChange={setInput}
        rows={5}
        placeholder="Enter text to hash..."
        showClear
        onClear={() => setInput("")}
      />

      <div className="space-y-3">
        {Object.entries(hashes).map(([alg, value]) => (
          <div
            key={alg}
            className="flex flex-col justify-between gap-2 rounded-xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900/60"
          >
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{alg}</div>
              <div className="mt-1 break-all font-mono text-xs text-zinc-900 dark:text-zinc-100">
                {value}
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(alg, value)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {copiedAlg === alg ? (
                <>
                  <FiCheck className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <FiCopy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
