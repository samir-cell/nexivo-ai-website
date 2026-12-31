/**
 * PRERENDER
 * ------------------------------------------------------------------
 * After Vite builds the client bundle and the SSR entry, this script
 * writes a complete HTML file for every route:
 *   dist/index.html
 *   dist/services/index.html
 *   dist/sectors/index.html
 *   dist/how-we-work/index.html
 *   dist/about/index.html
 *   dist/contact/index.html
 *   dist/404.html (+ dist/404/index.html)
 *
 * It also writes dist/sitemap.xml and dist/robots.txt.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(process.cwd());
const distDir = join(root, "dist");
const ssrDir = join(root, "dist-ssr");
const entryUrl = pathToFileURL(join(ssrDir, "entry-server.js")).href;

const { render, getHeadTags, routeMeta, site, sitemapRoutes } = await import(entryUrl);

const templatePath = join(distDir, "index.html");
const template = readFileSync(templatePath, "utf8");

const HEAD_BLOCK = /<!--app-head-start-->[\s\S]*?<!--app-head-end-->/;
const APP_MARKER = "<!--app-html-->";

if (!HEAD_BLOCK.test(template) || !template.includes(APP_MARKER)) {
  throw new Error("dist/index.html is missing the prerender markers. Check index.html.");
}

function buildPage(routePath) {
  const html = render(routePath);
  return template.replace(HEAD_BLOCK, getHeadTags(routePath)).replace(APP_MARKER, html);
}

function writePage(filePath, html) {
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, html, "utf8");
}

const written = [];

for (const route of routeMeta) {
  const html = buildPage(route.path);

  if (route.path === "/") {
    writePage(join(distDir, "index.html"), html);
    written.push("index.html");
  } else if (route.path === "/404") {
    // Static hosts use 404.html for unknown paths. Also make /404/ directly available.
    writePage(join(distDir, "404.html"), html);
    writePage(join(distDir, "404", "index.html"), html);
    written.push("404.html", "404/index.html");
  } else {
    const segment = route.path.replace(/^\/|\/$/g, "");
    writePage(join(distDir, segment, "index.html"), html);
    written.push(`${segment}/index.html`);
  }
}

// ---------- sitemap.xml ----------
const lastmod = new Date().toISOString().slice(0, 10);
const sitemapEntries = sitemapRoutes
  .map(
    (route) => `  <url>
    <loc>${site.url}${route.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changeFrequency ?? "monthly"}</changefreq>
    <priority>${(route.priority ?? 0.5).toFixed(1)}</priority>
  </url>`,
  )
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>
`;

writeFileSync(join(distDir, "sitemap.xml"), sitemap, "utf8");

// ---------- robots.txt ----------
const robots = `User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`;

writeFileSync(join(distDir, "robots.txt"), robots, "utf8");

// ---------- clean up the temporary SSR build ----------
rmSync(ssrDir, { recursive: true, force: true });

console.log(`Prerendered ${routeMeta.length} routes:`);
for (const file of written) console.log(`  dist/${file}`);
console.log("  dist/sitemap.xml");
console.log("  dist/robots.txt");
