import Link from "next/link";
import { FiArrowRight, FiShield } from "react-icons/fi";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { SearchCommand } from "@/components/shared/SearchCommand";
import { ToolCard } from "@/components/shared/ToolCard";
import { ToolIcon } from "@/components/shared/ToolIcon";
import { HOMEPAGE_FAQS, HOMEPAGE_FEATURES, SITE_CONFIG } from "@/constants/site";
import { TOOL_CATEGORIES, TOOLS } from "@/constants/tools";

const QUICK_LAUNCH_SLUGS = [
  "json-formatter",
  "jwt-decoder",
  "base64-converter",
  "regex-tester",
  "uuid-generator",
  "timestamp-converter",
];

export default function HomePage() {
  const popularTools = TOOLS.filter((t) => t.isPopular);
  const recentTools = TOOLS.filter((t) => t.isRecent);
  const quickLaunchTools = QUICK_LAUNCH_SLUGS.map((s) =>
    TOOLS.find((t) => t.slug === s)
  ).filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="relative overflow-hidden">
      {/* Subtle hero radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[480px] bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(99,102,241,0.16),transparent)] dark:bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(99,102,241,0.22),transparent)]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="py-16 text-center sm:py-24">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/70 px-3.5 py-1 text-xs font-medium text-indigo-800 dark:border-indigo-900/60 dark:bg-indigo-950/50 dark:text-indigo-300">
            <FiShield className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
            <span>100% Browser-Based · Zero Server Storage</span>
          </div>

          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl dark:text-white">
            {SITE_CONFIG.tagline}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
            {SITE_CONFIG.description}
          </p>

          <div className="mx-auto mt-8 flex flex-col items-center justify-center gap-4">
            <SearchCommand variant="hero" />

            {/* Quick-launch tool pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Quick launch:
              </span>
              {quickLaunchTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/${tool.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-500/60 dark:hover:text-indigo-400"
                >
                  <ToolIcon name={tool.iconName} className="h-3 w-3" />
                  <span>{tool.name}</span>
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/tools"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                <span>Explore All {TOOLS.length} Tools</span>
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/json-formatter"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                Try JSON Formatter
              </Link>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section id="categories" className="border-t border-zinc-200 py-14 dark:border-zinc-800">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Browse by Category
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Focused utilities organized for everyday engineering tasks.
              </p>
            </div>
            <Link
              href="/tools"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
            >
              View all →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TOOL_CATEGORIES.map((category) => {
              const count = TOOLS.filter((t) => t.category === category.id).length;
              return (
                <Link
                  key={category.id}
                  href={`/tools?category=${category.id}`}
                  className="group rounded-2xl border border-zinc-200/90 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:shadow-md dark:border-zinc-800/90 dark:bg-zinc-900/60 dark:hover:border-indigo-500/50"
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-indigo-600 transition-colors group-hover:bg-indigo-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-indigo-400 dark:group-hover:bg-indigo-950/60">
                    <ToolIcon name={category.iconName} className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-semibold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-400">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {category.description}
                  </p>
                  <div className="mt-3 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                    {count} {count === 1 ? "tool" : "tools"}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Popular Tools */}
        <section className="border-t border-zinc-200 py-14 dark:border-zinc-800">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Popular Tools
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Most frequently used formatters, decoders, and debugging utilities.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {popularTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* All Tools Quick Grid */}
        <section className="border-t border-zinc-200 py-14 dark:border-zinc-800">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                All Developer Tools
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Every utility runs locally in your browser with instant output.
              </p>
            </div>
            <Link
              href="/tools"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
            >
              Filter directory →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* Why Choose SyntaxCrate */}
        <section className="border-t border-zinc-200 py-14 dark:border-zinc-800">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Why Choose {SITE_CONFIG.name}?
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Designed for speed, privacy, and distraction-free engineering workflows.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOMEPAGE_FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl border border-zinc-200/90 bg-white p-5 dark:border-zinc-800/90 dark:bg-zinc-900/50"
              >
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                  <ToolIcon name={feat.iconName} className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {feat.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Recently Added Tools */}
        <section className="border-t border-zinc-200 py-14 dark:border-zinc-800">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Recently Added Tools
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              New utilities added to expand your browser toolkit.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* Homepage FAQs */}
        <section className="border-t border-zinc-200 py-14 dark:border-zinc-800">
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion faqs={HOMEPAGE_FAQS} />
        </section>
      </div>
    </div>
  );
}
