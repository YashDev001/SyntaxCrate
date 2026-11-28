import type { ToolFaq } from "@/types/tool";

export const SITE_CONFIG = {
  name: "SyntaxCrate",
  tagline: "Everything Developers Need, In One Place.",
  description:
    "Free online developer tools to format, encode, decode, validate and optimize your code. Fast, secure and easy to use.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://syntax-crate.vercel.app",
  email: "hello@syntaxcrate.dev",
  githubUrl: "https://github.com",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "All Tools", href: "/tools" },
  { label: "Categories", href: "/#categories" },
  { label: "About", href: "/about" },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
] as const;

export const HOMEPAGE_FEATURES = [
  {
    title: "100% Client-Side Processing",
    description:
      "Every tool runs directly in your browser. Your JSON, JWT tokens, passwords, and source code never leave your device.",
    iconName: "shield",
  },
  {
    title: "Instant & Zero Latency",
    description:
      "No server round-trips or loading spinners. Format, decode, and test patterns instantaneously as you type.",
    iconName: "zap",
  },
  {
    title: "Built for Daily Workflows",
    description:
      "Keyboard-friendly search, one-click copy, file downloads, and clean dark & light modes inspired by modern developer workspaces.",
    iconName: "code",
  },
  {
    title: "Free & No Sign-Up Required",
    description:
      "Access every formatter, encoder, generator, and tester immediately without accounts, paywalls, or tracking.",
    iconName: "globe",
  },
] as const;

export const HOMEPAGE_FAQS: ToolFaq[] = [
  {
    question: "Is my data safe when using SyntaxCrate?",
    answer:
      "Yes. All tools on SyntaxCrate execute completely inside your browser using JavaScript and Web APIs. We do not send, log, or store your input data on any external server.",
  },
  {
    question: "Do I need to create an account or pay to use these tools?",
    answer:
      "No. All developer utilities on SyntaxCrate are free to use without registration or API keys.",
  },
  {
    question: "Does the JWT Decoder verify token signatures?",
    answer:
      "No. The JWT Decoder parses and displays the Base64Url-encoded header and payload claims for inspection, but it does not verify cryptographic signatures and never asks for your signing secret.",
  },
  {
    question: "Can I use SyntaxCrate on mobile or tablet devices?",
    answer:
      "Yes. Every page and tool interface is responsive and tested across desktop, tablet, and mobile viewports with light and dark themes.",
  },
];
