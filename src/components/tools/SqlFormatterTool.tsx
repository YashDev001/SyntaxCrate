"use client";

import { useState } from "react";
import { FiMaximize2, FiTrash2 } from "react-icons/fi";
import { ActionButton } from "@/components/shared/ActionButton";
import { CodeEditor } from "@/components/shared/CodeEditor";
import { formatSql } from "@/utils/formatters";

const SAMPLE_SQL = `select u.id, u.email, count(o.id) as order_count from users u left join orders o on o.user_id = u.id where u.active = 1 and u.role = 'developer' group by u.id, u.email order by order_count desc limit 25;`;

export function SqlFormatterTool() {
  const [input, setInput] = useState(SAMPLE_SQL);
  const [output, setOutput] = useState(() => formatSql(SAMPLE_SQL));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <ActionButton variant="primary" icon={<FiMaximize2 className="h-4 w-4" />} onClick={() => setOutput(formatSql(input))}>
          Format SQL
        </ActionButton>
        <ActionButton variant="danger" icon={<FiTrash2 className="h-4 w-4" />} onClick={() => { setInput(""); setOutput(""); }}>
          Clear
        </ActionButton>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <CodeEditor label="Input SQL" value={input} onChange={setInput} rows={10} showClear onClear={() => setInput("")} />
        <CodeEditor label="Formatted SQL" value={output} readOnly rows={10} downloadFilename="query.sql" />
      </div>
    </div>
  );
}
