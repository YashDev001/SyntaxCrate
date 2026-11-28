"use client";

import { useMemo, useState } from "react";
import { CodeEditor } from "@/components/shared/CodeEditor";

export function WordCounterTool() {
  const [text, setText] = useState(
    "SyntaxCrate provides fast, privacy-first utilities for developers.\n\nEvery tool runs directly in your browser without sending data to any server."
  );

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, "").length;
    const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((s) => s.trim()).length : 0;
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim()).length : 0;
    const readingMinutes = Math.max(1, Math.ceil(words / 200));

    return [
      { label: "Words", value: words },
      { label: "Characters", value: chars },
      { label: "Chars (no spaces)", value: charsNoSpaces },
      { label: "Sentences", value: sentences },
      { label: "Paragraphs", value: paragraphs },
      { label: "Reading Time", value: words === 0 ? "0 min" : `~${readingMinutes} min` },
    ];
  }, [text]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/60"
          >
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{s.label}</div>
            <div className="mt-1 font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {s.value}
            </div>
          </div>
        ))}
      </div>

      <CodeEditor
        label="Text Input"
        value={text}
        onChange={setText}
        rows={10}
        placeholder="Paste or type your text here..."
        showClear
        onClear={() => setText("")}
      />
    </div>
  );
}
