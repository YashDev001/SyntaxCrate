"use client";
import { useMemo, useState } from "react";
import { FiAlertCircle, FiTrash2, FiZap } from "react-icons/fi";
import { ActionButton } from "@/components/shared/ActionButton";
import { executeRegexSafely } from "@/utils/regex";
const REGEX_EXAMPLES = [
    {
        label: "Email",
        pattern: "([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})",
        flags: "g",
        testString: "Contact dev@SyntaxCrate.dev or support@example.org for help.",
    },
    {
        label: "IPv4",
        pattern: "\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b",
        flags: "g",
        testString: "Allowed hosts: 127.0.0.1, 192.168.1.10, and 10.0.0.5.",
    },
    {
        label: "ISO Date",
        pattern: "(\\d{4})-(\\d{2})-(\\d{2})",
        flags: "g",
        testString: "Release dates: 2026-01-15 and 2026-11-28.",
    },
];
const AVAILABLE_FLAGS = [
    { flag: "g", label: "g (global)" },
    { flag: "i", label: "i (ignore case)" },
    { flag: "m", label: "m (multiline)" },
    { flag: "s", label: "s (dotAll)" },
];
export function RegexTesterTool() {
    const [pattern, setPattern] = useState(REGEX_EXAMPLES[0].pattern);
    const [flags, setFlags] = useState(["g"]);
    const [testString, setTestString] = useState(REGEX_EXAMPLES[0].testString);
    const [aiPrompt, setAiPrompt] = useState("");
    const [aiLoading, setAiLoading] = useState(false);
    const [aiMessage, setAiMessage] = useState(null);
    const handleAiGenerate = async () => {
        if (!aiPrompt.trim())
            return;
        setAiLoading(true);
        setAiMessage(null);
        try {
            const res = await fetch("/api/ai", {
                method: "POST",
                signal: AbortSignal.timeout(20000),
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ mode: "regex-generate", prompt: aiPrompt }),
            });
            const data = (await res.json());
            if (!res.ok) {
                setAiMessage({ type: "error", text: data.error || "Failed to generate regex." });
                return;
            }
            if (data.pattern)
                setPattern(data.pattern);
            if (data.flags) {
                const validFlags = data.flags.split("").filter((f) => ["g", "i", "m", "s"].includes(f));
                setFlags(validFlags.length ? validFlags : ["g"]);
            }
            if (data.explanation) {
                setAiMessage({ type: "info", text: data.explanation });
            }
        }
        catch {
            setAiMessage({ type: "error", text: "Network error while contacting AI endpoint." });
        }
        finally {
            setAiLoading(false);
        }
    };
    const flagString = flags.join("");
    const result = useMemo(() => executeRegexSafely(pattern, flagString, testString), [pattern, flagString, testString]);
    const toggleFlag = (flag) => {
        setFlags((prev) => prev.includes(flag) ? prev.filter((f) => f !== flag) : [...prev, flag]);
    };
    const highlightedNodes = useMemo(() => {
        if (!testString || result.matches.length === 0 || result.error) {
            return testString;
        }
        const nodes = [];
        let cursor = 0;
        result.matches.forEach((m, idx) => {
            if (m.index > cursor) {
                nodes.push(testString.slice(cursor, m.index));
            }
            const matchText = testString.slice(m.index, m.index + m.length);
            nodes.push(<mark key={`${m.index}-${idx}`} className="rounded bg-indigo-500/25 px-0.5 text-indigo-950 ring-1 ring-indigo-500/40 dark:bg-indigo-500/35 dark:text-indigo-100">
          {matchText || "∅"}
        </mark>);
            cursor = m.index + m.length;
        });
        if (cursor < testString.length) {
            nodes.push(testString.slice(cursor));
        }
        return nodes;
    }, [testString, result]);
    return (<div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Examples:
          </span>
          {REGEX_EXAMPLES.map((ex) => (<ActionButton key={ex.label} variant="ghost" onClick={() => {
                setPattern(ex.pattern);
                setFlags(ex.flags.split(""));
                setTestString(ex.testString);
            }}>
              {ex.label}
            </ActionButton>))}
        </div>

        <ActionButton variant="danger" icon={<FiTrash2 className="h-4 w-4"/>} onClick={() => {
            setPattern("");
            setTestString("");
        }}>
          Clear
        </ActionButton>
      </div>

      {/* AI Regex Generator */}
      <div className="rounded-xl border border-indigo-200/80 bg-indigo-50/50 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/30">
        <div className="flex flex-col gap-2 sm:flex-row">
          <input type="text" value={aiPrompt} onChange={(e) => setAiPrompt(e.target.value)} onKeyDown={(e) => {
            if (e.key === "Enter")
                handleAiGenerate();
        }} placeholder="Describe a regex in plain English (e.g. 'match valid HTTPS URLs')..." aria-label="AI regex description" className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"/>
          <ActionButton variant="primary" icon={<FiZap className="h-4 w-4"/>} onClick={handleAiGenerate} disabled={aiLoading || !aiPrompt.trim()} className="shrink-0">
            {aiLoading ? "Generating..." : "AI Generate"}
          </ActionButton>
        </div>
        {aiMessage && (<p className={`mt-2 text-xs ${aiMessage.type === "error"
                ? "text-red-600 dark:text-red-400"
                : "text-indigo-800 dark:text-indigo-300"}`}>
            {aiMessage.text}
          </p>)}
      </div>

      {/* Pattern & Flags */}
      <div className="grid gap-4 rounded-xl border border-zinc-200 bg-white p-4 sm:grid-cols-[1fr_auto] dark:border-zinc-800 dark:bg-zinc-900/50">
        <div>
          <label htmlFor="regex-pattern-input" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
            Regular Expression
          </label>
          <div className="flex items-center rounded-lg border border-zinc-200 bg-zinc-50 px-3 dark:border-zinc-800 dark:bg-zinc-950">
            <span className="font-mono text-sm text-zinc-400">/</span>
            <input id="regex-pattern-input" type="text" value={pattern} onChange={(e) => setPattern(e.target.value)} placeholder="Enter regex pattern..." spellCheck={false} className="w-full bg-transparent px-2 py-2 font-mono text-sm text-zinc-900 focus:outline-none dark:text-zinc-100"/>
            <span className="font-mono text-sm text-zinc-400">/{flagString}</span>
          </div>
        </div>

        <div>
          <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
            Flags
          </div>
          <div className="flex flex-wrap gap-2">
            {AVAILABLE_FLAGS.map(({ flag, label }) => {
            const active = flags.includes(flag);
            return (<button key={flag} type="button" onClick={() => toggleFlag(flag)} aria-pressed={active} className={`rounded-lg border px-2.5 py-2 font-mono text-xs font-medium transition-colors ${active
                    ? "border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
                    : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800"}`}>
                  {label}
                </button>);
        })}
          </div>
        </div>
      </div>

      {result.error && (<div role="alert" className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0"/>
          <span>{result.error}</span>
        </div>)}

      {/* Test String & Highlighted Output */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <div className="border-b border-zinc-200 bg-zinc-50/80 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300">
            Test String
          </div>
          <textarea value={testString} onChange={(e) => setTestString(e.target.value)} rows={9} spellCheck={false} placeholder="Paste text to test against your regex..." aria-label="Test String" className="w-full resize-y bg-transparent p-3.5 font-mono text-sm leading-relaxed text-zinc-900 focus:outline-none dark:text-zinc-100"/>
        </div>

        <div className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50/80 px-3.5 py-2 dark:border-zinc-800 dark:bg-zinc-900/70">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
              Match Highlights
            </span>
            <span className="rounded-full bg-indigo-100 px-2 py-0.5 font-mono text-xs font-semibold text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300">
              {result.matches.length} {result.matches.length === 1 ? "match" : "matches"}
              {result.truncated ? " (capped)" : ""}
            </span>
          </div>
          <div className="min-h-[14rem] whitespace-pre-wrap break-words p-3.5 font-mono text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
            {testString ? highlightedNodes : <span className="text-zinc-400">Matches will highlight here...</span>}
          </div>
        </div>
      </div>

      {/* Match Details & Capture Groups */}
      {result.matches.length > 0 && (<div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50">
          <div className="border-b border-zinc-200 bg-zinc-50/80 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300">
            Matched Results &amp; Capture Groups
          </div>
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {result.matches.slice(0, 50).map((m, idx) => (<div key={`${m.index}-${idx}`} className="flex flex-wrap items-center gap-3 px-4 py-2.5 text-xs">
                <span className="font-mono font-semibold text-zinc-500">#{idx + 1}</span>
                <span className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">
                  {m.match || '""'}
                </span>
                <span className="text-zinc-500">index {m.index}</span>
                {m.groups.map((grp, gIdx) => (<span key={gIdx} className="rounded border border-indigo-200 bg-indigo-50 px-2 py-0.5 font-mono text-indigo-800 dark:border-indigo-900/60 dark:bg-indigo-950/50 dark:text-indigo-300">
                    Group {gIdx + 1}: {grp || '""'}
                  </span>))}
              </div>))}
          </div>
        </div>)}
    </div>);
}
