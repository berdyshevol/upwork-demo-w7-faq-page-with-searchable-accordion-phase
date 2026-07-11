# FAQ Page with Searchable Accordion

## Live demo

https://upwork-demo-w7-faq-page-with-search.vercel.app


A single-page FAQ demo built with Next.js (App Router) + TypeScript + Tailwind CSS. It shows 15 seeded questions across three categories (Billing, Setup, Security) with live client-side search, category filter chips, expand/collapse accordions, and "Was this helpful?" vote counters.

## What this demonstrates

- Live search across question + answer text, filtering in real time with no page reload
- Category filter chips (All / Billing / Setup / Security) that combine with search (AND filter)
- Per-question accordion expand/collapse, multiple items can be open at once
- Helpful yes/no vote buttons that increment a visible counter immediately (in-memory React state — resets on reload by design, no backend/DB)
- Empty state ("No results for '...'") when a search matches nothing
- Responsive layout usable down to 375px wide with no horizontal scroll

Data lives in `lib/faq-data.ts` as a static seeded array — no CMS, database, or API calls.

## Running locally

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

## Running tests

```bash
pnpm exec playwright install --with-deps chromium   # first time only
pnpm test
```

Playwright behavioral tests in `tests/faq.spec.ts` cover every acceptance criterion: item count/category filtering, live search, accordion expand/collapse, vote counters, mobile layout, empty state, and combined search+category filtering.

## Building for production

```bash
pnpm build
pnpm start
```
