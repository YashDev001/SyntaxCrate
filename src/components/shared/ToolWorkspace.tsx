"use client";

import { useEffect, useState, type ReactNode } from "react";
import { FiMaximize2, FiMinimize2 } from "react-icons/fi";

interface ToolWorkspaceProps {
  toolName: string;
  children: ReactNode;
}

export function ToolWorkspace({ toolName, children }: ToolWorkspaceProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!isFullscreen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsFullscreen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFullscreen]);

  return (
    <section
      aria-label={`${toolName} workspace`}
      className={
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col overflow-y-auto bg-zinc-50 p-4 sm:p-6 dark:bg-zinc-950"
          : "mb-12"
      }
    >
      <div
        className={`mb-3 flex items-center justify-between gap-3 ${
          isFullscreen
            ? "mx-auto w-full max-w-[1600px] rounded-xl border border-zinc-200 bg-white px-4 py-2.5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900"
            : ""
        }`}
      >
        <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span>
            {isFullscreen ? `${toolName} — Full Screen Workspace` : "Interactive Workspace"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {isFullscreen && (
            <span className="hidden text-xs text-zinc-400 sm:inline">
              Press <kbd className="rounded border border-zinc-300 px-1.5 py-0.5 font-mono text-[10px] dark:border-zinc-700">Esc</kbd> to exit
            </span>
          )}
          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            aria-pressed={isFullscreen}
            aria-label={isFullscreen ? `Exit full screen for ${toolName}` : `Expand ${toolName} to full screen`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            {isFullscreen ? (
              <>
                <FiMinimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Exit Full Screen</span>
              </>
            ) : (
              <>
                <FiMaximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Full Screen</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className={isFullscreen ? "mx-auto w-full max-w-[1600px] flex-1" : ""}>
        {children}
      </div>
    </section>
  );
}
