import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "@playwright/test";
import { routeMeta } from "../src/config/routes";

const SCAN_ROUTES = [
  ...routeMeta.filter((route) => route.path !== "/404").map((route) => route.path),
  "/this-page-does-not-exist/",
];

/**
 * Automated WCAG 2.2 A/AA checks with axe-core.
 * Automated checks cannot prove full accessibility, but they catch
 * contrast, labelling, structure and ARIA problems.
 */
test.describe("Accessibility (axe-core, WCAG 2.2 A/AA)", () => {
  for (const path of SCAN_ROUTES) {
    test(`${path} has no automated accessibility violations`, async ({ page }) => {
      await page.goto(path, { waitUntil: "networkidle" });

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();

      const violations = results.violations.map(
        (violation) =>
          `${violation.id} (${violation.impact}): ${violation.help} → ${violation.nodes
            .slice(0, 3)
            .map((node) => node.target.join(" "))
            .join(", ")}`,
      );

      expect(violations).toEqual([]);
    });
  }
});
