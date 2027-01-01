import { test, expect, type Page } from "@playwright/test";
import { routeMeta } from "../src/config/routes";
import { contactLinks, site } from "../src/config/site";
import { sectors } from "../src/content/sectors";
import { services } from "../src/content/services";

const PUBLIC_ROUTES = routeMeta.filter((route) => route.path !== "/404");
const VIEWPORTS = [320, 375, 430, 768, 1024, 1440, 1920];

/** Collects browser errors so each test can prove the page was clean. */
function watchErrors(page: Page, allowDocument404 = false): string[] {
  const errors: string[] = [];

  page.on("console", (message) => {
    if (message.type() !== "error") return;
    const text = message.text();
    if (allowDocument404 && /404/.test(text)) return;
    errors.push(`console: ${text}`);
  });
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  page.on("requestfailed", (request) => {
    const failure = request.failure()?.errorText ?? "";
    if (allowDocument404 && /404/.test(failure)) return;
    errors.push(`requestfailed: ${request.url()} ${failure}`);
  });

  return errors;
}

test.describe("Pages and SEO metadata", () => {
  for (const route of PUBLIC_ROUTES) {
    test(`${route.path} loads with its own title, description, canonical and no errors`, async ({ page }) => {
      const errors = watchErrors(page);
      const response = await page.goto(route.path, { waitUntil: "networkidle" });

      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(route.title);
      await expect(page.locator('meta[name="description"]')).toHaveCount(1);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", route.description);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /index, follow/);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `${site.url}${route.path}`,
      );
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", route.title);
      await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "website");
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        "content",
        `${site.url}/og-image.png`,
      );
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
        "content",
        "summary_large_image",
      );

      await expect(page.locator("html")).toHaveAttribute("lang", "en-IN");
      await expect(page.locator("main")).toHaveCount(1);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toBeVisible();
      await expect(page.locator("header")).toBeVisible();
      await expect(page.locator("footer")).toBeVisible();
      await expect(page.locator("footer")).toContainText(site.location.display);
      await expect(page.locator("footer")).toContainText(site.contact.email);

      // No broken images
      const brokenImages = await page.evaluate(() =>
        Array.from(document.images)
          .filter((image) => !image.complete || image.naturalWidth === 0)
          .map((image) => image.getAttribute("src")),
      );
      expect(brokenImages).toEqual([]);

      // Structured data exists and is valid JSON
      const jsonLdBlocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(jsonLdBlocks.length).toBeGreaterThan(0);
      for (const block of jsonLdBlocks) {
        expect(() => JSON.parse(block)).not.toThrow();
      }

      expect(errors).toEqual([]);
    });
  }

  test("sitemap, robots.txt and security headers are in the production output", async ({ request }) => {
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    const sitemapXml = await sitemap.text();
    for (const route of PUBLIC_ROUTES) {
      expect(sitemapXml).toContain(`<loc>${site.url}${route.path}</loc>`);
    }
    expect(sitemapXml).not.toContain("/404");

    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain(`Sitemap: ${site.url}/sitemap.xml`);

    const headers = await request.get("/_headers");
    expect(headers.status()).toBe(200);
    expect(await headers.text()).toContain("X-Content-Type-Options: nosniff");

    for (const asset of ["/favicon.svg", "/og-image.png", "/apple-touch-icon.png", "/site.webmanifest"]) {
      const response = await request.get(asset);
      expect(response.status(), asset).toBe(200);
    }
  });

  test("structured data matches the business and page content", async ({ page }) => {
    await page.goto("/");
    const home = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').first().textContent()) ?? "{}",
    ) as { "@graph": Array<Record<string, unknown>> };
    const homeGraph = home["@graph"];
    const homeTypes = homeGraph.flatMap((node) =>
      Array.isArray(node["@type"]) ? (node["@type"] as string[]) : [node["@type"] as string],
    );
    expect(homeTypes).toEqual(
      expect.arrayContaining(["Organization", "ProfessionalService", "WebSite", "FAQPage", "WebPage"]),
    );

    const organization = homeGraph.find(
      (node) => Array.isArray(node["@type"]) && (node["@type"] as string[]).includes("Organization"),
    );
    expect(organization?.name).toBe("Nexivo AI");
    expect(JSON.stringify(organization)).not.toContain("[ADD OFFICIAL");

    const faq = homeGraph.find((node) => node["@type"] === "FAQPage") as { mainEntity: unknown[] };
    expect(faq.mainEntity).toHaveLength(9);

    await page.goto("/services/");
    const servicesLd = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').first().textContent()) ?? "{}",
    ) as { "@graph": Array<Record<string, unknown>> };
    expect(servicesLd["@graph"].some((node) => node["@type"] === "ItemList")).toBe(true);
    expect(servicesLd["@graph"].some((node) => node["@type"] === "BreadcrumbList")).toBe(true);
  });
});

test.describe("Homepage", () => {
  test("all requested sections are present with one clear H1", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Automate Routine Work. Focus on What Matters.",
    );
    await expect(page.getByText("Practical AI automation for businesses in Pune and beyond.")).toBeVisible();

    const sectionHeadings = [
      "Your team should focus on business, not repetitive tasks.",
      "Make everyday business operations easier.",
      "Practical solutions for everyday business challenges.",
      "Connect the tools your business already uses.",
      "Automation that fits the way your business works.",
      "A simple process. Built around your business.",
      "More time for the work that moves your business forward.",
      "Technology should make business simpler.",
      "Straight answers to common questions.",
      "Where is your business spending time unnecessarily?",
    ];
    for (const heading of sectionHeadings) {
      await expect(page.getByRole("heading", { name: heading, exact: true })).toBeAttached();
    }

    await expect(page.locator("#services ul > li")).toHaveCount(6);
    await expect(page.locator("#sectors ul > li")).toHaveCount(8);
    await expect(page.locator("details.faq-item")).toHaveCount(9);
  });

  test("the interactive workflow updates when a step is selected", async ({ page }) => {
    await page.goto("/");
    const demo = page.locator("#automation-demo");
    const liveRegion = demo.locator('[aria-live="polite"]');

    const firstStep = demo.getByRole("button", { name: /Step 1:.*Customer Enquiry/ });
    const thirdStep = demo.getByRole("button", { name: /Step 3:.*AI Response/ });

    await expect(firstStep).toHaveAttribute("aria-current", "step");
    await expect(liveRegion).toContainText("Customer Enquiry");
    await expect(liveRegion).toContainText("The benefit:");

    await thirdStep.click();
    await expect(thirdStep).toHaveAttribute("aria-current", "step");
    await expect(firstStep).not.toHaveAttribute("aria-current", "step");
    await expect(liveRegion).toContainText("AI Response");
    await expect(liveRegion).toContainText("quick acknowledgement");

    // Keyboard activation works too
    const fifthStep = demo.getByRole("button", { name: /Step 5:.*Follow-up Completed/ });
    await fifthStep.focus();
    await page.keyboard.press("Enter");
    await expect(fifthStep).toHaveAttribute("aria-current", "step");
    await expect(liveRegion).toContainText(
      "When something changes or a follow-up is due, the customer hears about it without waiting for someone to send a manual update.",
    );
  });

  test("FAQ items open on click and only one stays open", async ({ page }) => {
    await page.goto("/");
    const first = page.locator("details.faq-item").filter({ hasText: "What is business automation?" });
    const second = page
      .locator("details.faq-item")
      .filter({ hasText: "How can AI automation help a small business?" });

    await first.locator("summary").click();
    await expect(first).toHaveAttribute("open", "");
    await expect(first.locator("p")).toBeVisible();

    await second.locator("summary").click();
    await expect(second).toHaveAttribute("open", "");
    await expect(first).not.toHaveAttribute("open", "");
  });

  test("hero CTAs and footer links go to real destinations", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator('section[aria-labelledby="hero-heading"]');

    await hero.getByRole("link", { name: site.cta.discussBusiness.label }).click();
    await expect(page).toHaveURL(/\/contact\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Tell us what is slowing");

    await page.goto("/");
    await hero.getByRole("link", { name: site.cta.exploreSolutions.label }).click();
    await expect(page).toHaveURL(/\/services\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Remove the repetitive work");
  });
});

test.describe("Navigation", () => {
  test("desktop header links, active states and logo work", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "Desktop navigation test");

    await page.goto("/");
    const primary = page.locator('header nav[aria-label="Primary navigation"]');

    const destinations: Array<[string, string]> = [
      ["Services", "/services/"],
      ["How We Work", "/how-we-work/"],
      ["About", "/about/"],
      ["Contact", "/contact/"],
    ];

    for (const [label, path] of destinations) {
      await primary.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${path.replace(/\//g, "\\/")}$`));
      await expect(page.locator("h1")).toBeVisible();
      await expect(primary.getByRole("link", { name: label, exact: true })).toHaveAttribute(
        "aria-current",
        "page",
      );
      await page.goto("/");
    }

    await primary.getByRole("link", { name: site.cta.discussBusiness.label }).click();
    await expect(page).toHaveURL(/\/contact\/$/);

    await page.goto("/about/");
    await primary.getByRole("link", { name: "Nexivo AI — home" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Automate Routine Work.");
  });

  test("Industries dropdown opens on hover and with the keyboard, closes on Escape, and links to sector sections", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "Desktop dropdown test");

    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Open industries menu" });
    const menu = page.locator("#sectors-menu");

    await trigger.hover();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(menu).toBeVisible();
    await expect(menu.getByRole("link")).toHaveCount(sectors.length + 1);

    await menu.getByRole("link", { name: "Real Estate", exact: true }).click();
    await expect(page).toHaveURL(/\/sectors\/#real-estate$/);
    await expect(page.locator("#real-estate")).toBeInViewport();
    await expect(
      page.locator('header nav[aria-label="Primary navigation"]').getByRole("link", { name: "Industries", exact: true }),
    ).toHaveAttribute("aria-current", "page");

    // Keyboard open and Escape close
    await page.goto("/");
    const triggerAgain = page.getByRole("button", { name: "Open industries menu" });
    await triggerAgain.focus();
    await page.keyboard.press("Enter");
    await expect(triggerAgain).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#sectors-menu")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(triggerAgain).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("#sectors-menu")).toBeHidden();
    await expect(triggerAgain).toBeFocused();
  });

  test("mobile menu opens, traps nothing, closes on Escape, and navigates", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "Mobile menu test");

    await page.goto("/");
    await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeVisible();

    const toggle = page.locator('button[aria-controls="mobile-menu"]');
    const panel = page.locator("#mobile-menu");

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("button", { name: "Close navigation menu" })).toBeVisible();
    await expect(panel).toBeVisible();
    await expect(panel.getByRole("link", { name: "Services", exact: true })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(panel).toBeHidden();
    await expect(toggle).toBeFocused();

    await toggle.click();
    await panel.getByRole("link", { name: "Services", exact: true }).click();
    await expect(page).toHaveURL(/\/services\/$/);
    await expect(panel).toBeHidden();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Remove the repetitive work");

    // The primary CTA inside the mobile menu works as well
    await toggle.click();
    await panel.getByRole("link", { name: site.cta.discussBusiness.label }).click();
    await expect(page).toHaveURL(/\/contact\/$/);
    await expect(panel).toBeHidden();
  });

  test("all internal links and in-page anchors resolve", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "Link checker runs once");
    test.setTimeout(90_000);

    for (const route of PUBLIC_ROUTES) {
      await page.goto(route.path, { waitUntil: "domcontentloaded" });

      const links = await page.locator("a[href]").evaluateAll((elements) =>
        elements.map((element) => ({
          href: element.getAttribute("href") ?? "",
          target: element.getAttribute("target"),
          rel: element.getAttribute("rel") ?? "",
        })),
      );

      for (const link of links) {
        const href = link.href.trim();
        expect(href.length, `Empty href on ${route.path}`).toBeGreaterThan(0);
        expect(href, `Placeholder # link on ${route.path}`).not.toBe("#");

        if (href.startsWith("#")) {
          const exists = await page.evaluate((id) => Boolean(document.getElementById(id)), href.slice(1));
          expect(exists, `Anchor ${href} on ${route.path}`).toBe(true);
        } else if (href.startsWith("/")) {
          const url = new URL(href, "http://127.0.0.1:4173");
          const response = await page.request.get(url.pathname + url.search);
          expect(response.status(), `${href} linked from ${route.path}`).toBe(200);
          if (url.hash) {
            const destination = await response.text();
            expect(destination, `${href} target id missing`).toContain(`id="${url.hash.slice(1)}"`);
          }
        } else if (href.startsWith("mailto:")) {
          expect(href, "Unexpected mailto link before official email is added").toBe(contactLinks.email);
        } else if (href.startsWith("tel:")) {
          expect(href, "Unexpected tel link before official phone is added").toBe(contactLinks.phone);
        } else if (/^https?:\/\//.test(href)) {
          expect(href).toMatch(/^https:\/\/(www\.)?linkedin\.com\//i);
          expect(link.target).toBe("_blank");
          expect(link.rel).toContain("noopener");
        } else {
          throw new Error(`Unexpected link target ${href} on ${route.path}`);
        }
      }
    }

    // Every service and sector has its own anchor on the destination page
    await page.goto("/services/");
    for (const service of services) {
      await expect(page.locator(`#${service.slug}`)).toHaveCount(1);
    }
    await page.goto("/sectors/");
    for (const sector of sectors) {
      await expect(page.locator(`#${sector.slug}`)).toHaveCount(1);
    }
  });
});

test.describe("Contact page", () => {
  test("shows direct contact options, no form and no fake confirmation", async ({ page }) => {
    await page.goto("/contact/");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Tell us what is slowing your business down.",
    );
    await expect(page.locator("form")).toHaveCount(0);
    await expect(page.getByText(/Message successfully submitted/i)).toHaveCount(0);
    await expect(page.locator('a[href*="wa.me"], a[href*="whatsapp"]')).toHaveCount(0);

    const options = page.locator("#contact-options");
    await expect(options).toContainText(site.contact.email);
    await expect(options).toContainText(site.contact.phone);
    await expect(options).toContainText(site.contact.linkedinUrl);

    // Unconfigured details are non-clickable placeholder cards. Configured details are real links.
    const expectedPlaceholders = [contactLinks.email, contactLinks.phone, contactLinks.linkedin].filter(
      (value) => !value,
    ).length;
    await expect(options.locator('[data-state="placeholder"]')).toHaveCount(expectedPlaceholders);

    const channelHrefs = await options.locator("a[href]").evaluateAll((elements) =>
      elements.map((element) => element.getAttribute("href")),
    );
    for (const href of [contactLinks.email, contactLinks.phone, contactLinks.linkedin]) {
      if (href) expect(channelHrefs).toContain(href);
    }

    // Closing CTA points to a real destination: direct contact if available, otherwise the options above.
    const expectedClosingHref = contactLinks.email ?? contactLinks.phone ?? "#contact-options";
    const closingHrefs = await page
      .locator('section[aria-labelledby="contact-closing-heading"] a[href]')
      .evaluateAll((elements) => elements.map((element) => element.getAttribute("href")));
    expect(closingHrefs).toContain(expectedClosingHref);
    if (expectedClosingHref === "#contact-options") {
      await expect(page.locator("#contact-options")).toHaveCount(1);
    }

    if (contactLinks.linkedin) {
      const linkedIn = options.locator(`a[href="${contactLinks.linkedin}"]`);
      await expect(linkedIn).toHaveAttribute("target", "_blank");
      await expect(linkedIn).toHaveAttribute("rel", /noopener/);
    }
  });
});

test.describe("404 page", () => {
  test("unknown paths return HTTP 404 with the branded page, noindex and no canonical", async ({ page }) => {
    const errors = watchErrors(page, true);

    const response = await page.goto("/this-page-does-not-exist/");
    expect(response?.status()).toBe(404);
    await expect(page).toHaveTitle("Page Not Found | Nexivo AI");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Looks like this page took a different route.",
    );
    await expect(
      page.getByText("The page you're looking for may have moved or no longer exists."),
    ).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, follow");
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);

    await page.getByRole("link", { name: "Back to Homepage" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Automate Routine Work.");

    await page.goto("/this-page-does-not-exist/");
    await page.getByRole("link", { name: "Explore Services" }).click();
    await expect(page).toHaveURL(/\/services\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Remove the repetitive work");

    // Direct /404 route also shows the same page
    await page.goto("/404");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Looks like this page took a different route.",
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, follow");

    expect(errors.filter((error) => !/status of 404/.test(error))).toEqual([]);
  });
});

test.describe("Responsive layout", () => {
  test("no horizontal overflow, clipped content or tiny body text at representative widths", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "Viewport sweep runs once");
    test.setTimeout(120_000);

    for (const width of VIEWPORTS) {
      await page.setViewportSize({ width, height: 900 });

      for (const route of PUBLIC_ROUTES) {
        await page.goto(route.path, { waitUntil: "load" });

        const metrics = await page.evaluate(() => {
          const doc = document.documentElement;
          const heading = document.querySelector("h1");
          const headingRect = heading?.getBoundingClientRect();
          const interactiveOutside = Array.from(
            document.querySelectorAll("header a, header button, main a, main button, main summary"),
          ).filter((element) => {
            const rect = element.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) return false;
            return rect.left < -1 || rect.right > doc.clientWidth + 1;
          }).length;

          return {
            overflow: doc.scrollWidth - doc.clientWidth,
            headingVisible: Boolean(headingRect && headingRect.width > 0 && headingRect.height > 0),
            headingInsideViewport: Boolean(headingRect && headingRect.left >= -1),
            bodyFontSize: parseFloat(getComputedStyle(document.body).fontSize),
            interactiveOutside,
          };
        });

        const label = `${route.path} at ${width}px`;
        expect(metrics.overflow, `Horizontal overflow: ${label}`).toBeLessThanOrEqual(1);
        expect(metrics.headingVisible, `H1 missing: ${label}`).toBe(true);
        expect(metrics.headingInsideViewport, `H1 clipped: ${label}`).toBe(true);
        expect(metrics.bodyFontSize, `Body text too small: ${label}`).toBeGreaterThanOrEqual(16);
        expect(metrics.interactiveOutside, `Interactive element outside viewport: ${label}`).toBe(0);
      }
    }
  });

  test("reduced-motion preference is respected and interactions still work", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    const scrollBehavior = await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    );
    expect(scrollBehavior).toBe("auto");

    const step = page
      .locator("#automation-demo")
      .getByRole("button", { name: /Step 2:.*Lead Captured/ });
    await step.click();
    await expect(step).toHaveAttribute("aria-current", "step");
    await expect(page.locator('[aria-live="polite"]')).toContainText(
      "Name, contact details and the reason for getting in touch are organised in one place.",
    );
  });
});
