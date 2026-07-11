"use client";

import type { FAQCategory } from "@/lib/faq-data";

const CHIP_ORDER: Array<FAQCategory | "All"> = [
  "All",
  "Billing",
  "Setup",
  "Security",
];

export function CategoryChips({
  active,
  onSelect,
}: {
  active: FAQCategory | "All";
  onSelect: (category: FAQCategory | "All") => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
      {CHIP_ORDER.map((category) => {
        const isActive = category === active;
        return (
          <button
            key={category}
            type="button"
            data-testid={`chip-${category}`}
            aria-pressed={isActive}
            onClick={() => onSelect(category)}
            className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
              isActive
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
