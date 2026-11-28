import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { createPageMetadata } from "@/config/seo";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = createPageMetadata({
  title: "Terms & Conditions",
  description: `Terms and Conditions for using ${SITE_CONFIG.name} online developer utilities.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
      <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
        Terms &amp; Conditions
      </h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        <p>
          By accessing and using <strong>{SITE_CONFIG.name}</strong>, you agree to the following
          terms and conditions.
        </p>
        <h2 className="pt-2 text-lg font-semibold text-zinc-950 dark:text-white">
          1. Acceptable Use
        </h2>
        <p>
          You may use {SITE_CONFIG.name} for personal, educational, and commercial software
          development tasks. You agree not to attempt to disrupt, overload, or reverse-engineer
          site infrastructure.
        </p>
        <h2 className="pt-2 text-lg font-semibold text-zinc-950 dark:text-white">
          2. No Warranty
        </h2>
        <p>
          All tools are provided &ldquo;as is&rdquo; without warranties of any kind. Always verify
          formatted, minified, or decoded outputs before using them in production systems.
        </p>
        <h2 className="pt-2 text-lg font-semibold text-zinc-950 dark:text-white">
          3. Limitation of Liability
        </h2>
        <p>
          {SITE_CONFIG.name} is not liable for any direct or indirect damages resulting from the
          use or inability to use the utilities provided on this website.
        </p>
      </div>
    </div>
  );
}
