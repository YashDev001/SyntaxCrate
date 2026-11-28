import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { createPageMetadata } from "@/config/seo";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = createPageMetadata({
  title: "Disclaimer",
  description: `Technical and security disclaimer for ${SITE_CONFIG.name} online developer tools.`,
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Disclaimer" }]} />
      <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
        Disclaimer
      </h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        <p>
          The utilities on <strong>{SITE_CONFIG.name}</strong> are designed to assist developers
          with everyday formatting, encoding, and debugging tasks.
        </p>
        <h2 className="pt-2 text-lg font-semibold text-zinc-950 dark:text-white">
          Security &amp; Token Inspection
        </h2>
        <p>
          Tools such as the JWT Decoder inspect Base64Url-encoded data only and do{" "}
          <strong>not</strong> perform cryptographic signature verification. Never rely on
          client-side inspection alone for authentication or authorization decisions.
        </p>
        <h2 className="pt-2 text-lg font-semibold text-zinc-950 dark:text-white">
          Affiliate &amp; Advertising Disclosure
        </h2>
        <p>
          {SITE_CONFIG.name} may include clearly labeled affiliate links or advertisements in the
          future to help keep these developer tools free.
        </p>
      </div>
    </div>
  );
}
