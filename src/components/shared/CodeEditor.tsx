"use client";

import { useState } from "react";
import { FiCheck, FiCopy, FiDownload, FiTrash2 } from "react-icons/fi";
import { copyToClipboard, downloadTextFile } from "@/utils/clipboard";

interface CodeEditorProps {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  readOnly?: boolean;
  rows?: number;
  downloadFilename?: string;
  downloadMimeType?: string;
  showClear?: boolean;
  onClear?: () => void;
  ariaLabel?: string;
}

export function CodeEditor({
  label,
  value,
  onChange,
  placeholder,
  readOnly = false,
  rows = 12,
  downloadFilename,
  downloadMimeType,
  showClear = false,
  onClear,
  ariaLabel,
}: CodeEditorProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!value) return;
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleDownload = () => {
    if (!value || !downloadFilename) return;
    downloadTextFile(value, downloadFilename, downloadMimeType);
  };

  const lineCount = value ? value.split("\n").length : 0;

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs transition-all focus-within:border-indigo-500/70 focus-within:ring-2 focus-within:ring-indigo-500/15 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 bg-zinc-50/90 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/70">
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-200">
            {label}
          </span>
          {value && (
            <span className="rounded-md bg-zinc-200/70 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
              {lineCount} {lineCount === 1 ? "line" : "lines"} · {value.length.toLocaleString()} chars
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {value && (
            <button
              type="button"
              onClick={handleCopy}
              aria-label={`Copy ${label}`}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-200/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              {copied ? (
                <>
                  <FiCheck className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <FiCopy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          )}
          {downloadFilename && value && (
            <button
              type="button"
              onClick={handleDownload}
              aria-label={`Download ${downloadFilename}`}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-200/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              <FiDownload className="h-3.5 w-3.5" />
              <span>Download</span>
            </button>
          )}
          {showClear && value && onClear && (
            <button
              type="button"
              onClick={onClear}
              aria-label={`Clear ${label}`}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-zinc-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:text-zinc-400 dark:hover:bg-red-950/50 dark:hover:text-red-400"
            >
              <FiTrash2 className="h-3.5 w-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>
      <textarea
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        readOnly={readOnly}
        rows={rows}
        placeholder={placeholder}
        aria-label={ariaLabel || label}
        spellCheck={false}
        className="w-full resize-y bg-transparent p-4 font-mono text-sm leading-relaxed text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-600"
      />
    </div>
  );
}
