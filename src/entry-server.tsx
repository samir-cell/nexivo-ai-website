import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { App } from "./App";
import { routeMeta } from "./config/routes";
import { site } from "./config/site";
import { getHeadData, renderHeadTags, sitemapRoutes } from "./lib/seo";

/** Renders a route to HTML. Used only by scripts/prerender.mjs at build time. */
export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
}

/** Returns the SEO tags for a route as an HTML string. */
export function getHeadTags(url: string): string {
  return renderHeadTags(getHeadData(url));
}

export { routeMeta, site, sitemapRoutes };
