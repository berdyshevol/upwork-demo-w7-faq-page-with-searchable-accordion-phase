import { test, expect } from "@playwright/test";

test("live URL loads with 15 FAQ items visible, grouped/filterable by category chips", async ({
  page,
}) => {
  await page.goto("/");

  const allItems = page.locator('[data-testid^="faq-item-"]');
  await expect(allItems).toHaveCount(15);

  await expect(page.getByTestId("chip-Billing")).toBeVisible();
  await expect(page.getByTestId("chip-Setup")).toBeVisible();
  await expect(page.getByTestId("chip-Security")).toBeVisible();

  await page.getByTestId("chip-Billing").click();
  await expect(allItems).toHaveCount(5);
  for (const item of await allItems.all()) {
    await expect(item).toHaveAttribute("data-category", "Billing");
  }

  await page.getByTestId("chip-All").click();
  await expect(allItems).toHaveCount(15);
});

test("typing in the search box filters visible questions in real time with no page reload", async ({
  page,
}) => {
  await page.goto("/");

  const searchInput = page.getByTestId("faq-search-input");
  await searchInput.fill("two-factor");

  const allItems = page.locator('[data-testid^="faq-item-"]');
  await expect(allItems).toHaveCount(1);
  await expect(page.getByTestId("faq-item-security-2fa")).toBeVisible();
  await expect(
    page.getByTestId("faq-item-billing-payment-method")
  ).toHaveCount(0);

  // no navigation happened — still on the same page, same URL
  await expect(page).toHaveURL("/");
});

test("clicking a question expands its answer; clicking again collapses it", async ({
  page,
}) => {
  await page.goto("/");

  const question = page.getByTestId("faq-question-billing-refund");
  const answer = page.getByTestId("faq-answer-billing-refund");

  await expect(answer).not.toBeVisible();
  await question.click();
  await expect(answer).toBeVisible();
  await expect(answer).toContainText("pro-rated");

  await question.click();
  await expect(answer).not.toBeVisible();
});

test("clicking yes/no on an answer increments a visible counter immediately", async ({
  page,
}) => {
  await page.goto("/");

  await page.getByTestId("faq-question-setup-mobile-app").click();

  const yesCount = page.getByTestId("helpful-yes-count-setup-mobile-app");
  const noCount = page.getByTestId("helpful-no-count-setup-mobile-app");

  const initialYes = Number(await yesCount.textContent());
  const initialNo = Number(await noCount.textContent());

  await page.getByTestId("helpful-yes-btn-setup-mobile-app").click();
  await expect(yesCount).toHaveText(String(initialYes + 1));

  await page.getByTestId("helpful-no-btn-setup-mobile-app").click();
  await expect(noCount).toHaveText(String(initialNo + 1));
});

test("page is usable on mobile width (375px) without horizontal scroll", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");

  await expect(page.getByTestId("faq-search-input")).toBeVisible();

  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
});

test("shows an empty state when the search query matches no questions", async ({
  page,
}) => {
  await page.goto("/");

  await page.getByTestId("faq-search-input").fill("xyznotarealquery");

  const allItems = page.locator('[data-testid^="faq-item-"]');
  await expect(allItems).toHaveCount(0);
  await expect(page.getByTestId("empty-state")).toBeVisible();
  await expect(page.getByTestId("empty-state")).toContainText(
    "No results for \"xyznotarealquery\""
  );
});

test("category filter combines with search (AND, not OR)", async ({
  page,
}) => {
  await page.goto("/");

  await page.getByTestId("chip-Security").click();
  await page.getByTestId("faq-search-input").fill("invoice");

  const allItems = page.locator('[data-testid^="faq-item-"]');
  await expect(allItems).toHaveCount(0);
  await expect(page.getByTestId("empty-state")).toBeVisible();

  await page.getByTestId("faq-search-input").fill("encrypted");
  await expect(allItems).toHaveCount(1);
  await expect(page.getByTestId("faq-item-security-encryption")).toBeVisible();
});

test("footer shows the demo reset note", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByText("Demo prototype — data resets on reload")
  ).toBeVisible();
});
