import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { createPageMetadata } from "@/config/seo";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us",
  description: `Get in touch with the ${SITE_CONFIG.name} team for tool suggestions, bug reports, or partnership inquiries.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Contact Us" }]} />
      <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
        Contact Us
      </h1>
      <p className="mt-4 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
        Have a suggestion for a new developer utility, found a bug, or want to reach out about
        sponsorships and partnerships?
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">General &amp; Support</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Send bug reports, feature requests, or feedback directly by email:
          </p>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="mt-3 inline-block font-mono text-sm font-medium text-indigo-600 underline dark:text-indigo-400"
          >
            {SITE_CONFIG.email}
          </a>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">Security &amp; Privacy</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            All tools process inputs locally in your browser. If you discover a client-side security
            issue, please email us with reproduction details.
          </p>
        </div>
      </div>
    </div>
  );
}
