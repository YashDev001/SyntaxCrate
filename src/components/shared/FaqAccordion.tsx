"use client";

import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import type { ToolFaq } from "@/types/tool";

export function FaqAccordion({ faqs }: { faqs: ToolFaq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/50">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 dark:text-zinc-100 dark:hover:bg-zinc-800/40"
            >
              <span>{faq.question}</span>
              <FiChevronDown
                className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-150 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
