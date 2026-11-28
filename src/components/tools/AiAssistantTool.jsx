"use client";
import { useState } from "react";
import { FiAlertCircle, FiInfo, FiTrash2, FiZap } from "react-icons/fi";
import { ActionButton } from "@/components/shared/ActionButton";
import { CodeEditor } from "@/components/shared/CodeEditor";
const MODE_OPTIONS = [
    {
        id: "json-to-ts",
        label: "JSON → TypeScript",
        placeholder: "Paste a JSON object or array to generate TypeScript interfaces...",
        sample: `{
  "id": "usr_123",
  "name": "Ada Lovelace",
  "roles": ["admin", "developer"],
  "profile": {
    "github": "ada",
    "verified": true
  }
}`,
        downloadFilename: "types.ts",
    },
    {
        id: "sql-generate",
        label: "English → SQL",
        placeholder: "Describe the SQL query you need in plain English...",
        sample: "Get the top 10 customers by total order amount in the last 30 days, including customer email and order count.",
        downloadFilename: "query.sql",
    },
    {
        id: "regex-generate",
        label: "English → Regex",
        placeholder: "Describe what you want the regular expression to match...",
        sample: "Match valid semantic version strings like 1.0.0, 2.14.3-beta.1",
        downloadFilename: "regex.txt",
    },
];
export function AiAssistantTool() {
    const [mode, setMode] = useState("json-to-ts");
    const [input, setInput] = useState(MODE_OPTIONS[0].sample);
    const [output, setOutput] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const activeConfig = MODE_OPTIONS.find((m) => m.id === mode) ?? MODE_OPTIONS[0];
    const handleModeChange = (nextMode) => {
        setMode(nextMode);
        const nextCfg = MODE_OPTIONS.find((m) => m.id === nextMode);
        if (nextCfg)
            setInput(nextCfg.sample);
        setOutput("");
        setError(null);
    };
    const handleGenerate = async () => {
        if (!input.trim()) {
            setError("Please enter a prompt or JSON snippet.");
            return;
        }
        setLoading(true);
        setError(null);
        try {
            const res = await fetch("/api/ai", {
                method: "POST",
                signal: AbortSignal.timeout(20000),
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ mode, prompt: input }),
            });
            const data = (await res.json());
            if (!res.ok) {
                setError(data.error || "AI request failed.");
                return;
            }
            if (mode === "regex-generate") {
                setOutput(`Pattern: /${data.pattern ?? ""}/${data.flags ?? "g"}\n\nExplanation:\n${data.explanation ?? ""}`);
            }
            else {
                setOutput(data.result ?? "");
            }
        }
        catch {
            setError("Network error while calling AI endpoint.");
        }
        finally {
            setLoading(false);
        }
    };
    return (<div className="space-y-4">
      <div role="note" className="flex items-start gap-2.5 rounded-xl border border-indigo-200 bg-indigo-50/70 px-4 py-3 text-xs text-indigo-900 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-200">
        <FiInfo className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400"/>
        <span>
          <strong>AI Privacy Note:</strong> Unlike the other 19 browser-only tools, this assistant
          sends your prompt to the configured Gemini model via our server API route. Do not paste
          secrets or production credentials.
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex flex-wrap items-center gap-2">
          {MODE_OPTIONS.map((opt) => (<ActionButton key={opt.id} variant={mode === opt.id ? "primary" : "secondary"} onClick={() => handleModeChange(opt.id)}>
              {opt.label}
            </ActionButton>))}
        </div>
        <div className="flex items-center gap-2">
          <ActionButton variant="primary" icon={<FiZap className="h-4 w-4"/>} onClick={handleGenerate} disabled={loading}>
            {loading ? "Generating..." : "Generate with AI"}
          </ActionButton>
          <ActionButton variant="danger" icon={<FiTrash2 className="h-4 w-4"/>} onClick={() => {
            setInput("");
            setOutput("");
            setError(null);
        }}>
            Clear
          </ActionButton>
        </div>
      </div>

      {error && (<div role="alert" className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0"/>
          <span>{error}</span>
        </div>)}

      <div className="grid gap-4 lg:grid-cols-2">
        <CodeEditor label="Input" value={input} onChange={setInput} rows={11} placeholder={activeConfig.placeholder} showClear onClear={() => setInput("")}/>
        <CodeEditor label="AI Output" value={output} readOnly rows={11} placeholder="Click 'Generate with AI' to see the result..." downloadFilename={activeConfig.downloadFilename}/>
      </div>
    </div>);
}
