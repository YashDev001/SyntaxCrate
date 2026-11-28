"use client";
import { useState } from "react";
import { FiAlertCircle, FiMaximize2, FiMinimize2, FiTrash2 } from "react-icons/fi";
import { ActionButton } from "@/components/shared/ActionButton";
import { CodeEditor } from "@/components/shared/CodeEditor";
import { formatXml, minifyXml } from "@/utils/formatters";
const SAMPLE_XML = `<toolkit><name>SyntaxCrate</name><tools><tool id="1">JSON Formatter</tool><tool id="2">JWT Decoder</tool></tools></toolkit>`;
export function XmlFormatterTool() {
    const [input, setInput] = useState(SAMPLE_XML);
    const [output, setOutput] = useState("");
    const [error, setError] = useState(null);
    const handleFormat = () => {
        try {
            setError(null);
            setOutput(formatXml(input));
        }
        catch (err) {
            setError(err instanceof Error ? err.message : "Invalid XML.");
        }
    };
    const handleMinify = () => {
        try {
            setError(null);
            setOutput(minifyXml(input));
        }
        catch (err) {
            setError(err instanceof Error ? err.message : "Invalid XML.");
        }
    };
    return (<div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <ActionButton variant="primary" icon={<FiMaximize2 className="h-4 w-4"/>} onClick={handleFormat}>
          Format XML
        </ActionButton>
        <ActionButton icon={<FiMinimize2 className="h-4 w-4"/>} onClick={handleMinify}>
          Minify XML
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
        <CodeEditor label="Input XML" value={input} onChange={setInput} rows={11} showClear onClear={() => setInput("")}/>
        <CodeEditor label="Output XML" value={output} readOnly rows={11} downloadFilename="formatted.xml" downloadMimeType="application/xml;charset=utf-8"/>
      </div>
    </div>);
}
