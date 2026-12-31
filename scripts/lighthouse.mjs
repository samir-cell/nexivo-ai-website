/**
 * LIGHTHOUSE AUDITS
 * ------------------------------------------------------------------
 * Runs real Lighthouse audits against the production build served by
 * scripts/serve.mjs and writes HTML + JSON reports to reports/lighthouse/.
 *
 * Usage:
 *   Terminal 1: npm run build && npm run serve
 *   Terminal 2: npm run lighthouse
 *
 * Audited pages: homepage (mobile + desktop), services (mobile), contact (mobile).
 * The 95+ scores are a target. This script reports actual numbers and
 * exits with code 1 if any category scores below 95.
 */
import * as chromeLauncher from "chrome-launcher";
import lighthouse from "lighthouse";
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const baseUrl = (process.env.LH_BASE_URL || "http://127.0.0.1:4173").replace(/\/$/, "");
const outDir = resolve(process.cwd(), "reports", "lighthouse");
mkdirSync(outDir, { recursive: true });

const targets = [
  { name: "home-mobile", path: "/", mode: "mobile" },
  { name: "home-desktop", path: "/", mode: "desktop" },
  { name: "services-mobile", path: "/services/", mode: "mobile" },
  { name: "contact-mobile", path: "/contact/", mode: "mobile" },
];

const desktopSettings = {
  formFactor: "desktop",
  screenEmulation: { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false },
  throttling: {
    rttMs: 40,
    throughputKbps: 10240,
    cpuSlowdownMultiplier: 1,
    requestLatencyMs: 0,
    downloadThroughputKbps: 0,
    uploadThroughputKbps: 0,
  },
};

const mobileSettings = {
  formFactor: "mobile",
  screenEmulation: { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75, disabled: false },
  throttlingMethod: "simulate",
};

// Check that the production preview server is running.
try {
  const response = await fetch(`${baseUrl}/`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
} catch (error) {
  console.error(`Cannot reach ${baseUrl}. Start the production preview first: npm run build && npm run serve`);
  console.error(String(error));
  process.exit(1);
}

const chrome = await chromeLauncher.launch({
  chromeFlags: ["--headless=new", "--disable-gpu", "--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
  logLevel: "silent",
});

const rows = [];
const summaryLines = [
  "# Lighthouse results — Nexivo AI",
  "",
  `- Date: ${new Date().toISOString()}`,
  `- Tested URL: ${baseUrl} (production build from scripts/serve.mjs)`,
  `- Lighthouse: ${(await import("lighthouse/package.json", { with: { type: "json" } })).default.version}`,
  "- Scores are measured, not guaranteed. Results vary with device, network, extensions and server.",
  "",
  "| Audit | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |",
  "| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |",
];

let belowTarget = false;

try {
  for (const target of targets) {
    const url = `${baseUrl}${target.path}`;
    const settings = {
      ...(target.mode === "desktop" ? desktopSettings : mobileSettings),
      onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
      output: ["json", "html"],
      logLevel: "error",
      locale: "en-US",
    };

    const result = await lighthouse(url, { port: chrome.port, logLevel: "error" }, { extends: "lighthouse:default", settings });
    if (!result) throw new Error(`Lighthouse returned no result for ${url}`);

    const { lhr, report } = result;
    const [jsonReport, htmlReport] = report;

    writeFileSync(join(outDir, `${target.name}.report.json`), jsonReport, "utf8");
    writeFileSync(join(outDir, `${target.name}.report.html`), htmlReport, "utf8");

    const scores = Object.fromEntries(
      Object.entries(lhr.categories).map(([id, category]) => [id, Math.round((category.score ?? 0) * 100)]),
    );

    const metric = (id) => {
      const audit = lhr.audits[id];
      return audit ? { value: audit.numericValue ?? null, display: audit.displayValue ?? "n/a" } : { value: null, display: "n/a" };
    };

    const lcp = metric("largest-contentful-paint");
    const cls = metric("cumulative-layout-shift");
    const tbt = metric("total-blocking-time");
    const fcp = metric("first-contentful-paint");
    const si = metric("speed-index");

    const minimum = Math.min(...Object.values(scores));
    if (minimum < 95) belowTarget = true;

    rows.push({ target: target.name, url, mode: target.mode, scores, metrics: { fcp, lcp, cls, tbt, si } });

    summaryLines.push(
      `| ${target.name} | ${scores.performance} | ${scores.accessibility} | ${scores["best-practices"]} | ${scores.seo} | ${lcp.display} | ${cls.display} | ${tbt.display} |`,
    );

    console.log(
      `${target.name.padEnd(15)} Perf ${String(scores.performance).padStart(3)} | A11y ${String(scores.accessibility).padStart(3)} | BP ${String(scores["best-practices"]).padStart(3)} | SEO ${String(scores.seo).padStart(3)} | LCP ${lcp.display} | CLS ${cls.display} | TBT ${tbt.display}`,
    );
  }
} catch (error) {
  console.error("Lighthouse run failed:", error);
  process.exitCode = 1;
} finally {
  await chrome.kill();
}

if (rows.length > 0) {
  summaryLines.push(
    "",
    "## Reports",
    "",
    ...targets.map((target) => `- [${target.name} HTML](${target.name}.report.html) · \`${target.name}.report.json\``),
    "",
  );
  writeFileSync(join(outDir, "summary.md"), summaryLines.join("\n"), "utf8");
  console.log(`\nReports written to ${outDir}`);
  console.log("Target check (every category 95+):", belowTarget ? "NOT MET on at least one audit — see table above" : "MET on all four audits");
}

if (belowTarget) process.exitCode = 1;
