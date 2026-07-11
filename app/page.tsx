"use client";

import { useMemo, useState } from "react";
import { FAQ_ITEMS, type FAQCategory } from "@/lib/faq-data";
import { CategoryChips } from "@/components/category-chips";
import { FaqAccordionItem } from "@/components/faq-accordion-item";

type Votes = { yes: number; no: number };

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FAQCategory | "All">("All");
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());
  const [votes, setVotes] = useState<Record<string, Votes>>(() =>
    Object.fromEntries(
      FAQ_ITEMS.map((item) => [
        item.id,
        { yes: item.helpfulYes, no: item.helpfulNo },
      ])
    )
  );

  const trimmedQuery = query.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesQuery =
        trimmedQuery === "" ||
        item.question.toLowerCase().includes(trimmedQuery) ||
        item.answer.toLowerCase().includes(trimmedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, trimmedQuery]);

  function toggleItem(id: string) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function castVote(id: string, choice: "yes" | "no") {
    setVotes((prev) => ({
      ...prev,
      [id]: { ...prev[id], [choice]: prev[id][choice] + 1 },
    }));
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col gap-6 px-4 py-10">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-slate-900">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-slate-500">
          Search or filter by category to find an answer fast.
        </p>
      </header>

      <input
        type="text"
        data-testid="faq-search-input"
        placeholder="Search questions and answers…"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-slate-500 focus:outline-none"
      />

      <CategoryChips active={category} onSelect={setCategory} />

      <div className="flex flex-col gap-3">
        {filteredItems.length === 0 ? (
          <div
            data-testid="empty-state"
            className="rounded-lg border border-dashed border-slate-300 bg-white px-4 py-8 text-center text-sm text-slate-500"
          >
            No results for &quot;{query}&quot;
          </div>
        ) : (
          filteredItems.map((item) => (
            <FaqAccordionItem
              key={item.id}
              item={item}
              isOpen={openIds.has(item.id)}
              onToggle={() => toggleItem(item.id)}
              votes={votes[item.id]}
              onVote={(choice) => castVote(item.id, choice)}
            />
          ))
        )}
      </div>

      <footer className="mt-4 text-center text-xs text-slate-400">
        Demo prototype — data resets on reload
      </footer>
    </main>
  );
}
