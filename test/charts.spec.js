import { expect, test } from "@playwright/test";

const POST = "/2027/01/02/gorgeous-charts.html";

test.describe("charts", () => {
  test("says how much a column is when you point at it", async ({ page }) => {
    await page.goto(POST);
    const may = page.getByRole("list", { name: "Books read each month" }).getByRole("listitem").nth(4);
    const words = may.getByText("May: 7 books");
    await expect(words).toHaveCSS("opacity", "0");
    await may.hover();
    await expect(words).toHaveCSS("opacity", "1");
  });

  test("shows its code in three languages", async ({ page }) => {
    await page.goto(POST);
    const code = page.getByRole("tabpanel");
    await expect(code).toHaveCount(1);
    await expect(code).toContainText("columnChart({");
    await page.getByRole("tab", { name: "Ruby" }).click();
    await expect(code).toContainText("column_chart({");
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("tab", { name: "HTML" })).toBeFocused();
    await expect(code).toContainText('<div class="klods-chart klods-column-chart">');
  });

  test("are links in the feed", async ({ request }) => {
    const feed = await (await request.get("/feed.xml")).text();
    expect(feed).toContain(`${POST}">See this chart on my site: Books read each month</a>`);
    expect(feed).not.toContain('<figure class="post-chart">');
  });

  test("keeps long code inside its box without JavaScript", async ({ browser }) => {
    const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 800 } });
    await page.goto(POST);
    await expect(page.locator(".code-tabs pre")).toHaveCount(3);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
    await page.close();
  });
});
