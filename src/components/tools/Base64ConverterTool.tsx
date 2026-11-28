"use client";

import { useMemo, useState } from "react";
import { FiAlertCircle, FiRepeat, FiTrash2 } from "react-icons/fi";
import { ActionButton } from "@/components/shared/ActionButton";
import { CodeEditor } from "@/components/shared/CodeEditor";
import { decodeBase64Utf8, encodeBase64Utf8 } from "@/utils/formatters";

export function Base64ConverterTool() {
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [input, setInput] = useState("Hello, SyntaxCrate! 🚀");

  const { output, error } = useMemo(() => {
    if (!input) return { output: "", error: null };
    try {
      return {
        output: mode === "encode" ? encodeBase64Utf8(input) : decodeBase64Utf8(input),
        error: null,
      };
    } catch (err) {
      return {
        output: "",
        error: err instanceof Error ? err.message : "Conversion failed.",
      };
    }
  }, [input, mode]);

  const handleSwap = () => {
    const nextMode = mode === "encode" ? "decode" : "encode";
    setMode(nextMode);
    if (!error && output) {
      setInput(output);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex items-center gap-2">
          <ActionButton
            variant={mode === "encode" ? "primary" : "secondary"}
            onClick={() => setMode("encode")}
          >
            Encode to Base64
          </ActionButton>
          <ActionButton
            variant={mode === "decode" ? "primary" : "secondary"}
            onClick={() => setMode("decode")}
          >
            Decode Base64
          </ActionButton>
        </div>

        <div className="flex items-center gap-2">
          <ActionButton icon={<FiRepeat className="h-4 w-4" />} onClick={handleSwap}>
            Swap Mode
          </ActionButton>
          <ActionButton variant="danger" icon={<FiTrash2 className="h-4 w-4" />} onClick={() => setInput("")}>
            Clear
          </ActionButton>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
        >
          <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <CodeEditor
          label={mode === "encode" ? "Plain Text (UTF-8)" : "Base64 Input"}
          value={input}
          onChange={setInput}
          rows={10}
          placeholder={mode === "encode" ? "Enter text to encode..." : "Paste Base64 string to decode..."}
          showClear
          onClear={() => setInput("")}
        />
        <CodeEditor
          label={mode === "encode" ? "Base64 Output" : "Decoded Text (UTF-8)"}
          value={output}
          readOnly
          rows={10}
          placeholder="Result will appear here..."
        />
      </div>
    </div>
  );
}
