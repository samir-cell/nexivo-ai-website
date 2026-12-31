/**
 * Minimal static server for the production build (dist/).
 * Used for local preview and Playwright tests.
 *
 * Usage: node scripts/serve.mjs [port]
 *
 * It mirrors static hosting behaviour:
 *   /                    -> dist/index.html
 *   /services/           -> dist/services/index.html
 *   /unknown-page        -> dist/404.html (HTTP 404)
 */
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";

const root = resolve(process.cwd(), "dist");
const port = Number(process.argv[2] || process.env.PORT || 4173);
const host = "127.0.0.1";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
};

if (!existsSync(join(root, "index.html"))) {
  console.error("dist/index.html was not found. Run the production build first.");
  process.exit(1);
}

function safeFileFromUrl(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (decoded.includes("\0")) return null;

  const relative = normalize(decoded).replace(/^([/\\])+/, "");
  const candidate = resolve(root, relative);
  if (candidate !== root && !candidate.startsWith(root + sep)) return null;

  const tryFile = (filePath) => {
    if (existsSync(filePath) && statSync(filePath).isFile()) return filePath;
    return null;
  };

  if (decoded.endsWith("/")) {
    return tryFile(join(candidate, "index.html"));
  }

  const direct = tryFile(candidate);
  if (direct) return direct;

  if (existsSync(candidate) && statSync(candidate).isDirectory()) {
    const indexFile = tryFile(join(candidate, "index.html"));
    if (indexFile) return indexFile;
  }

  // /services -> services/index.html
  const htmlFile = tryFile(`${candidate}.html`);
  if (htmlFile) return htmlFile;

  return null;
}

const server = createServer((req, res) => {
  const method = req.method || "GET";
  if (method !== "GET" && method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8", Allow: "GET, HEAD" });
    res.end("Method Not Allowed");
    return;
  }

  let pathname = "/";
  try {
    pathname = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`).pathname;
  } catch {
    pathname = "/";
  }

  let filePath = safeFileFromUrl(pathname);
  let status = 200;

  if (!filePath) {
    filePath = join(root, "404.html");
    status = 404;
  }

  const extension = extname(filePath).toLowerCase();
  const contentType = mimeTypes[extension] || "application/octet-stream";
  const isAsset = pathname.startsWith("/assets/");

  res.writeHead(status, {
    "Content-Type": contentType,
    "Content-Length": statSync(filePath).size,
    "Cache-Control": isAsset ? "public, max-age=31536000, immutable" : "no-cache",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Frame-Options": "DENY",
  });

  if (method === "HEAD") {
    res.end();
    return;
  }

  createReadStream(filePath).pipe(res);
});

server.listen(port, host, () => {
  console.log(`Nexivo AI static server running at http://${host}:${port}`);
});
