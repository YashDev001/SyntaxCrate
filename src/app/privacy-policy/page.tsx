import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { createPageMetadata } from "@/config/seo";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name}. Learn how client-side processing protects your data.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
      <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
        Privacy Policy
      </h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        <p>
          At <strong>{SITE_CONFIG.name}</strong>, your privacy is a core architectural principle.
          All developer tools on this site execute locally inside your web browser.
        </p>
        <h2 className="pt-2 text-lg font-semibold text-zinc-950 dark:text-white">
          1. Data Processing
        </h2>
        <p>
          Input you paste or type into our tools (including JSON, JWT tokens, Base64 strings,
          regular expressions, SQL queries, and generated passwords) is processed in-memory in your
          browser and is never transmitted to or stored on our servers.
        </p>
        <h2 className="pt-2 text-lg font-semibold text-zinc-950 dark:text-white">
          2. Local Storage &amp; Preferences
        </h2>
        <p>
          We may store your UI preferences (such as light or dark theme selection) in your
          browser&apos;s <code>localStorage</code>. This data stays on your device.
        </p>
        <h2 className="pt-2 text-lg font-semibold text-zinc-950 dark:text-white">
          3. Future Advertising &amp; Third-Party Services
        </h2>
        <p>
          In the future, {SITE_CONFIG.name} may display third-party advertisements (such as Google
          AdSense) or affiliate links to support free access. If enabled, those providers may use
          cookies in accordance with their own privacy policies.
        </p>
        <h2 className="pt-2 text-lg font-semibold text-zinc-950 dark:text-white">
          4. Contact
        </h2>
        <p>
          For privacy questions, contact us at{" "}
          <a href={`mailto:${SITE_CONFIG.email}`} className="text-indigo-600 underline dark:text-indigo-400">
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
