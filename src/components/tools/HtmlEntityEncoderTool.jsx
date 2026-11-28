"use client";
import { useMemo, useState } from "react";
import { FiRepeat, FiTrash2 } from "react-icons/fi";
import { ActionButton } from "@/components/shared/ActionButton";
import { CodeEditor } from "@/components/shared/CodeEditor";
import { decodeHtmlEntities, encodeHtmlEntities } from "@/utils/formatters";
export function HtmlEntityEncoderTool() {
    const [mode, setMode] = useState("encode");
    const [input, setInput] = useState('<div class="alert">5 > 3 & 2 < 4</div>');
    const output = useMemo(() => {
        if (!input)
            return "";
        return mode === "encode" ? encodeHtmlEntities(input) : decodeHtmlEntities(input);
    }, [input, mode]);
    const handleSwap = () => {
        setMode((m) => (m === "encode" ? "decode" : "encode"));
        if (output)
            setInput(output);
    };
    return (<div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex items-center gap-2">
          <ActionButton variant={mode === "encode" ? "primary" : "secondary"} onClick={() => setMode("encode")}>
            Encode Entities
          </ActionButton>
          <ActionButton variant={mode === "decode" ? "primary" : "secondary"} onClick={() => setMode("decode")}>
            Decode Entities
          </ActionButton>
        </div>
        <div className="flex items-center gap-2">
          <ActionButton icon={<FiRepeat className="h-4 w-4"/>} onClick={handleSwap}>
            Swap
          </ActionButton>
          <ActionButton variant="danger" icon={<FiTrash2 className="h-4 w-4"/>} onClick={() => setInput("")}>
            Clear
          </ActionButton>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <CodeEditor label="Input" value={input} onChange={setInput} rows={9} showClear onClear={() => setInput("")}/>
        <CodeEditor label="Output" value={output} readOnly rows={9}/>
      </div>
    </div>);
}
