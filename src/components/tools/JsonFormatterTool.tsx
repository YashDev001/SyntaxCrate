"use client";

import { useState } from "react";
import { FiCheckCircle, FiAlertCircle, FiMinimize2, FiMaximize2, FiFileText, FiTrash2 } from "react-icons/fi";
import { ActionButton } from "@/components/shared/ActionButton";
import { CodeEditor } from "@/components/shared/CodeEditor";

const SAMPLE_JSON = `{
  "service": "SyntaxCrate",
  "version": "1.0.0",
  "clientSideOnly": true,
  "features": ["JSON Formatter", "JWT Decoder", "Base64 Converter", "Regex Tester"],
  "limits": {
    "maxPayloadMB": 10,
    "latencyMs": 0
  }
}`;

export function JsonFormatterTool() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [output, setOutput] = useState("");
  const [indent, setIndent] = useState<"2" | "4" | "tab">("2");
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const getIndentValue = () => (indent === "tab" ? "\t" : Number(indent));

  const parseInput = (): unknown | null => {
    if (!input.trim()) {
      setStatus({ type: "error", message: "Please enter JSON data to process." });
      return null;
    }
    try {
      return JSON.parse(input);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Invalid JSON syntax.";
      setStatus({ type: "error", message });
      return null;
    }
  };

  const handleFormat = () => {
    const parsed = parseInput();
    if (parsed === null) return;
    setOutput(JSON.stringify(parsed, null, getIndentValue()));
    setStatus({ type: "success", message: "Valid JSON formatted successfully." });
  };

  const handleMinify = () => {
    const parsed = parseInput();
    if (parsed === null) return;
    setOutput(JSON.stringify(parsed));
    setStatus({ type: "success", message: "Valid JSON minified successfully." });
  };

  const handleValidate = () => {
    const parsed = parseInput();
    if (parsed === null) return;
    setStatus({ type: "success", message: "Valid JSON! No syntax errors detected." });
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setStatus(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex flex-wrap items-center gap-2">
          <ActionButton variant="primary" icon={<FiMaximize2 className="h-4 w-4" />} onClick={handleFormat}>
            Format JSON
          </ActionButton>
          <ActionButton icon={<FiMinimize2 className="h-4 w-4" />} onClick={handleMinify}>
            Minify JSON
          </ActionButton>
          <ActionButton icon={<FiCheckCircle className="h-4 w-4" />} onClick={handleValidate}>
            Validate
          </ActionButton>
          <ActionButton
            variant="ghost"
            icon={<FiFileText className="h-4 w-4" />}
            onClick={() => {
              setInput(SAMPLE_JSON);
              setStatus(null);
            }}
          >
            Sample JSON
          </ActionButton>
          <ActionButton variant="danger" icon={<FiTrash2 className="h-4 w-4" />} onClick={handleClear}>
            Clear
          </ActionButton>
        </div>

        <label className="flex items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <span>Indent:</span>
          <select
            value={indent}
            onChange={(e) => setIndent(e.target.value as "2" | "4" | "tab")}
            className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs text-zinc-900 focus:border-indigo-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          >
            <option value="2">2 Spaces</option>
            <option value="4">4 Spaces</option>
            <option value="tab">Tab</option>
          </select>
        </label>
      </div>

      {status && (
        <div
          role="status"
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
            status.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
              : "border-red-200 bg-red-50 text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
          }`}
        >
          {status.type === "success" ? (
            <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <span>{status.message}</span>
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <CodeEditor
          label="Input JSON"
          value={input}
          onChange={setInput}
          placeholder='{"key": "value"}'
          showClear
          onClear={handleClear}
        />
        <CodeEditor
          label="Output JSON"
          value={output}
          readOnly
          placeholder="Formatted or minified JSON will appear here..."
          downloadFilename="formatted.json"
          downloadMimeType="application/json;charset=utf-8"
        />
      </div>
    </div>
  );
}
