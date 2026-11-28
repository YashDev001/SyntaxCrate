import type { ReactNode } from "react";
import type { ToolDefinition } from "@/types/tool";
import { TOOL_CATEGORIES, getRelatedTools } from "@/constants/tools";
import { createFaqJsonLd, createToolJsonLd } from "@/config/seo";
import { Breadcrumbs } from "./Breadcrumbs";
import { FaqAccordion } from "./FaqAccordion";
import { ToolCard } from "./ToolCard";
import { ToolWorkspace } from "./ToolWorkspace";

interface ToolLayoutProps {
  tool: ToolDefinition;
  children: ReactNode;
}

export function ToolLayout({ tool, children }: ToolLayoutProps) {
  const category = TOOL_CATEGORIES.find((c) => c.id === tool.category);
  const relatedTools = getRelatedTools(tool.relatedSlugs);
  const toolJsonLd = createToolJsonLd(tool);
  const faqJsonLd = createFaqJsonLd(tool.faqs);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toolJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: "Tools", href: "/tools" },
          ...(category ? [{ label: category.name, href: `/tools?category=${category.id}` }] : []),
          { label: tool.name },
        ]}
      />

      <header className="mb-8">
        {category && (
          <div className="mb-3 inline-flex items-center rounded-full border border-indigo-200/80 bg-indigo-50/70 px-3 py-0.5 text-xs font-medium text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/50 dark:text-indigo-300">
            {category.name}
          </div>
        )}
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
          {tool.name}
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          {tool.seoDescription}
        </p>
      </header>

      {/* Interactive Tool Workspace */}
      <ToolWorkspace toolName={tool.name}>{children}</ToolWorkspace>

      {/* Documentation & Examples */}
      <div className="grid gap-8 lg:grid-cols-2">
        <section className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            How to Use {tool.name}
          </h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {tool.howToUse.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Example: {tool.example.title}
          </h2>
          <div className="mt-4 space-y-3">
            <div>
              <div className="mb-1 text-xs font-medium uppercase tracking-wider text-zinc-500">
                Input
              </div>
              <pre className="overflow-x-auto rounded-lg border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
                {tool.example.input}
              </pre>
            </div>
            <div>
              <div className="mb-1 text-xs font-medium uppercase tracking-wider text-zinc-500">
                Output
              </div>
              <pre className="overflow-x-auto rounded-lg border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
                {tool.example.output}
              </pre>
            </div>
            {tool.example.note && (
              <p className="text-xs text-amber-700 dark:text-amber-400">
                Note: {tool.example.note}
              </p>
            )}
          </div>
        </section>
      </div>

      {/* FAQs */}
      <section className="mt-10">
        <h2 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          Frequently Asked Questions
        </h2>
        <FaqAccordion faqs={tool.faqs} />
      </section>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-zinc-100">
            Related Developer Tools
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((rel) => (
              <ToolCard key={rel.slug} tool={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
