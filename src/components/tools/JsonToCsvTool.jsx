"use client";
import { useState } from "react";
import { FiAlertCircle, FiPlay, FiTrash2 } from "react-icons/fi";
import { ActionButton } from "@/components/shared/ActionButton";
import { CodeEditor } from "@/components/shared/CodeEditor";
import { jsonToCsv } from "@/utils/formatters";
const SAMPLE_ARRAY = `[
  { "id": 1, "name": "Ada Lovelace", "role": "Engineer" },
  { "id": 2, "name": "Linus Torvalds", "role": "Maintainer" },
  { "id": 3, "name": "Grace Hopper", "role": "Compiler Pioneer" }
]`;
export function JsonToCsvTool() {
    const [input, setInput] = useState(SAMPLE_ARRAY);
    const [output, setOutput] = useState(() => jsonToCsv(SAMPLE_ARRAY));
    const [error, setError] = useState(null);
    const handleConvert = () => {
        try {
            setError(null);
            setOutput(jsonToCsv(input));
        }
        catch (err) {
            setError(err instanceof Error ? err.message : "Failed to convert JSON to CSV.");
        }
    };
    return (<div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <ActionButton variant="primary" icon={<FiPlay className="h-4 w-4"/>} onClick={handleConvert}>
          Convert to CSV
        </ActionButton>
        <ActionButton variant="danger" icon={<FiTrash2 className="h-4 w-4"/>} onClick={() => { setInput(""); setOutput(""); setError(null); }}>
          Clear
        </ActionButton>
      </div>

      {error && (<div role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0"/>
          <span>{error}</span>
        </div>)}

      <div className="grid gap-4 lg:grid-cols-2">
        <CodeEditor label="Input JSON Array" value={input} onChange={setInput} rows={11} showClear onClear={() => setInput("")}/>
        <CodeEditor label="Output CSV" value={output} readOnly rows={11} downloadFilename="data.csv" downloadMimeType="text/csv;charset=utf-8"/>
      </div>
    </div>);
}
