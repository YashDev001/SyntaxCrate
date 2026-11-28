import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { createPageMetadata } from "@/config/seo";
import { SITE_CONFIG } from "@/constants/site";
import { TOOLS } from "@/constants/tools";

export const metadata: Metadata = createPageMetadata({
  title: "About Us",
  description: `Learn about ${SITE_CONFIG.name}, our privacy-first browser architecture, and our mission to provide fast developer utilities.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "About Us" }]} />
      <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
        About {SITE_CONFIG.name}
      </h1>
      <div className="mt-6 space-y-5 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
        <p>
          <strong>{SITE_CONFIG.name}</strong> is a collection of {TOOLS.length} free, fast, and
          privacy-first online developer utilities built for software engineers, students, and
          technical professionals.
        </p>
        <h2 className="pt-2 text-xl font-semibold text-zinc-950 dark:text-white">
          Privacy by Design
        </h2>
        <p>
          Every formatter, encoder, decoder, generator, and tester on {SITE_CONFIG.name} runs
          entirely inside your browser using JavaScript and standard Web APIs. We do not send your
          JSON payloads, JWT tokens, passwords, or source code to external servers.
        </p>
        <h2 className="pt-2 text-xl font-semibold text-zinc-950 dark:text-white">
          Open &amp; Accessible
        </h2>
        <p>
          We focus on clean interfaces, keyboard-friendly navigation, dark and light themes, and
          clear documentation for every tool. Explore our{" "}
          <Link href="/tools" className="text-indigo-600 underline dark:text-indigo-400">
            full directory of developer tools
          </Link>{" "}
          or reach out via our{" "}
          <Link href="/contact" className="text-indigo-600 underline dark:text-indigo-400">
            Contact page
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
