"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ToolCard } from "@/components/shared/ToolCard";
import { TOOL_CATEGORIES, TOOLS } from "@/constants/tools";
import type { ToolCategoryId } from "@/types/tool";

export function ToolsDirectoryClient() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const activeCategory = TOOL_CATEGORIES.find((c) => c.id === category)?.id as
    | ToolCategoryId
    | undefined;

  const filteredTools = activeCategory
    ? TOOLS.filter((t) => t.category === activeCategory)
    : TOOLS;

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2">
        <Link
          href="/tools"
          className={`rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors ${
            !activeCategory
              ? "border-indigo-600 bg-indigo-600 text-white dark:border-indigo-500 dark:bg-indigo-500"
              : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          }`}
        >
          All ({TOOLS.length})
        </Link>
        {TOOL_CATEGORIES.map((cat) => {
          const count = TOOLS.filter((t) => t.category === cat.id).length;
          const isActive = activeCategory === cat.id;
          return (
            <Link
              key={cat.id}
              href={`/tools?category=${cat.id}`}
              className={`rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                isActive
                  ? "border-indigo-600 bg-indigo-600 text-white dark:border-indigo-500 dark:bg-indigo-500"
                  : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
              }`}
            >
              {cat.name} ({count})
            </Link>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </>
  );
}
