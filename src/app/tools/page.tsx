import { Suspense } from "react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ToolsDirectoryClient } from "@/components/shared/ToolsDirectoryClient";
import { createPageMetadata } from "@/config/seo";
import { TOOLS } from "@/constants/tools";

export const metadata: Metadata = createPageMetadata({
  title: "All Developer Tools",
  description:
    "Browse all free online developer tools on SyntaxCrate by category: JSON tools, encoders & decoders, text utilities, and testing tools.",
  path: "/tools",
});

export default function ToolsDirectoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "All Tools" }]} />

      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
          All Developer Tools
        </h1>
        <p className="mt-2 max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
          {TOOLS.length} free browser-based utilities for formatting, encoding, generating, and
          testing.
        </p>
      </header>

      <Suspense fallback={<div className="text-sm text-zinc-500">Loading tools...</div>}>
        <ToolsDirectoryClient />
      </Suspense>
    </div>
  );
}
