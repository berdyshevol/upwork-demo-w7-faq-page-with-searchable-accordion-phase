"use client";

import type { FAQItem } from "@/lib/faq-data";

const CATEGORY_BADGE_STYLES: Record<FAQItem["category"], string> = {
  Billing: "bg-amber-100 text-amber-800",
  Setup: "bg-sky-100 text-sky-800",
  Security: "bg-emerald-100 text-emerald-800",
};

type Votes = { yes: number; no: number };

export function FaqAccordionItem({
  item,
  isOpen,
  onToggle,
  votes,
  onVote,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
  votes: Votes;
  onVote: (choice: "yes" | "no") => void;
}) {
  return (
    <div
      data-testid={`faq-item-${item.id}`}
      data-category={item.category}
      className="rounded-lg border border-slate-200 bg-white shadow-sm"
    >
      <button
        type="button"
        data-testid={`faq-question-${item.id}`}
        aria-expanded={isOpen}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
      >
        <span className="flex min-w-0 flex-1 items-center gap-2">
          <span
            className={`inline-block shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${CATEGORY_BADGE_STYLES[item.category]}`}
          >
            {item.category}
          </span>
          <span className="font-medium text-slate-900">{item.question}</span>
        </span>
        <span
          aria-hidden="true"
          className={`shrink-0 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
        >
          ▾
        </span>
      </button>

      {isOpen && (
        <div
          data-testid={`faq-answer-${item.id}`}
          className="border-t border-slate-100 px-4 py-3"
        >
          <p className="text-sm leading-relaxed text-slate-600">{item.answer}</p>

          <div className="mt-3 flex items-center gap-3 text-sm">
            <span className="text-slate-500">Was this helpful?</span>
            <button
              type="button"
              data-testid={`helpful-yes-btn-${item.id}`}
              onClick={() => onVote("yes")}
              className="rounded-md border border-slate-200 px-2 py-1 text-slate-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50"
            >
              👍 Yes (
              <span data-testid={`helpful-yes-count-${item.id}`}>
                {votes.yes}
              </span>
              )
            </button>
            <button
              type="button"
              data-testid={`helpful-no-btn-${item.id}`}
              onClick={() => onVote("no")}
              className="rounded-md border border-slate-200 px-2 py-1 text-slate-700 transition-colors hover:border-rose-300 hover:bg-rose-50"
            >
              👎 No (
              <span data-testid={`helpful-no-count-${item.id}`}>
                {votes.no}
              </span>
              )
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
