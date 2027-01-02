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

  test("only changes the colours of daily charts with the dice", async ({ page }) => {
    await page.goto(POST);
    const colour = (chart) =>
      chart
        .locator(".klods-donut__slice")
        .first()
        .evaluate((el) => getComputedStyle(el).stroke);
    const daily = page.locator(".daily-chart");
    const normal = page.locator(".post-chart:not(.daily-chart)");
    const before = { daily: await colour(daily), normal: await colour(normal) };
    expect(before.normal).not.toBe(before.daily);
    await page.locator("[data-theme-shuffle]").first().click();
    await expect.poll(() => colour(daily)).not.toBe(before.daily);
    expect(await colour(normal)).toBe(before.normal);
  });

  test("has chart colours that can be told apart, every day for two years", async ({ page }) => {
    await page.goto("/");
    const problems = await page.evaluate(() => {
      // OKLab, with full colour vision, without red cones and without green ones
      // (Machado, Oliveira and Fernandes, 2009)
      const VISION = [
        [1, 0, 0, 0, 1, 0, 0, 0, 1],
        [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
        [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881],
      ];
      const times = (m, v) => [0, 3, 6].map((r) => m[r] * v[0] + m[r + 1] * v[1] + m[r + 2] * v[2]);
      const lab = (hex, vision) => {
        const light = [1, 3, 5]
          .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
          .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
        const [r, g, b] = times(vision, light).map((v) => Math.min(1, Math.max(0, v)));
        const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
        const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
        const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
        return [
          0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
          1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
          0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
        ];
      };
      const distance = (a, b, vision) => {
        const [x, y] = [lab(a, vision), lab(b, vision)];
        return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
      };

      const found = [];
      for (let day = 0; day < 731; day++) {
        const hex = window.dailyTheme.colourFor(new Date(2027, 0, 1 + day));
        const scheme = window.dailyTheme.schemeFor(hex);
        for (const mode of ["light", "dark"]) {
          const colours = [1, 2, 3, 4, 5, 6].map((n) => scheme[mode][`chart-${n}`]);
          colours.forEach((colour, i) => {
            if (window.DailyColor.contrastRatio(colour, scheme[mode].surface) < 3)
              found.push(`${hex} ${mode}: ${i + 1}`);
            // Each one touches the one before it, and can be the last in a donut, beside the first
            for (const other of new Set([0, i - 1])) {
              if (other < 0 || other === i) continue;
              const limits = [0.15, 0.08, 0.08];
              if (VISION.some((vision, v) => distance(colour, colours[other], vision) < limits[v]))
                found.push(`${hex} ${mode}: ${other + 1} and ${i + 1}`);
            }
          });
        }
      }
      return found;
    });
    expect(problems).toEqual([]);
  });
});
