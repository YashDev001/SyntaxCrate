import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { TOOL_CATEGORIES } from "@/constants/tools";
import type { ToolDefinition } from "@/types/tool";
import { ToolIcon } from "./ToolIcon";

export function ToolCard({ tool }: { tool: ToolDefinition }) {
  const category = TOOL_CATEGORIES.find((c) => c.id === tool.category);

  return (
    <Link
      href={`/${tool.slug}`}
      className="group relative flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/5 dark:border-zinc-800/90 dark:bg-zinc-900/60 dark:hover:border-indigo-500/50 dark:hover:bg-zinc-900"
    >
      <div>
        <div className="mb-3.5 flex items-center justify-between gap-2">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-indigo-600 transition-colors group-hover:border-indigo-500/30 group-hover:bg-indigo-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-indigo-400 dark:group-hover:bg-indigo-950/60">
            <ToolIcon name={tool.iconName} className="h-5 w-5" />
          </div>
          {category && (
            <span className="rounded-full border border-zinc-200/80 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
              {category.name}
            </span>
          )}
        </div>
        <h3 className="text-base font-semibold text-zinc-950 transition-colors group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-400">
          {tool.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-4 flex items-center gap-1 text-xs font-medium text-zinc-500 transition-colors group-hover:text-indigo-600 dark:text-zinc-400 dark:group-hover:text-indigo-400">
        <span>Open tool</span>
        <FiArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
