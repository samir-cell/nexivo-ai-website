/**
 * SEO HEAD BUILDER
 * ------------------------------------------------------------------
 * One function builds the title, description, canonical, Open Graph,
 * Twitter and structured-data tags for every route. It is used both
 * at build time (prerender) and in the browser (after navigation).
 */
import { contactLinks, site } from "../config/site";
import { getRouteMeta, normalizePath, notFoundMeta, routeMeta } from "../config/routes";
import { faqs } from "../content/faqs";
import { services } from "../content/services";
import { sectors } from "../content/sectors";

type JsonLd = Record<string, unknown>;

export type HeadData = {
  title: string;
  description: string;
  canonical: string | null;
  robots: string;
  image: string;
  imageAlt: string;
  graph: JsonLd[];
};

const absoluteUrl = (path: string): string => new URL(path, site.url).toString();

const organizationId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

const organizationSchema: JsonLd = {
  "@type": ["Organization", "ProfessionalService"],
  "@id": organizationId,
  name: site.name,
  url: `${site.url}/`,
  description: site.description,
  image: absoluteUrl("/og-image.png"),
  logo: {
    "@type": "ImageObject",
    url: absoluteUrl("/apple-touch-icon.png"),
    width: 180,
    height: 180,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressRegion: site.location.region,
    addressCountry: site.location.countryCode,
  },
  areaServed: [
    { "@type": "City", name: site.location.city },
    { "@type": "Country", name: site.location.country },
  ],
  knowsAbout: [
    "AI automation agency",
    "Business process automation",
    "AI automation",
    "AI workflow automation",
    "Workflow automation",
    "Lead automation",
    "WhatsApp Business automation",
    "Customer communication automation",
    "Business application integration",
  ],
  ...(contactLinks.linkedin ? { sameAs: [contactLinks.linkedin] } : {}),
};

const websiteSchema: JsonLd = {
  "@type": "WebSite",
  "@id": websiteId,
  url: `${site.url}/`,
  name: site.name,
  description: site.description,
  inLanguage: "en-IN",
  publisher: { "@id": organizationId },
};

const faqSchema: JsonLd = {
  "@type": "FAQPage",
  "@id": `${site.url}/#faq`,
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

function breadcrumbSchema(path: string, label: string): JsonLd {
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(path)}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${site.url}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: label,
        item: absoluteUrl(path),
      },
    ],
  };
}

function listSchema(
  path: string,
  name: string,
  items: { name: string; url: string }[],
): JsonLd {
  return {
    "@type": "ItemList",
    "@id": `${absoluteUrl(path)}#list`,
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  };
}

export function getHeadData(pathname: string): HeadData {
  const normalized = normalizePath(pathname);
  const route = getRouteMeta(normalized);

  // Unknown paths use the 404 metadata and are not indexed.
  const meta = route ?? notFoundMeta;
  const isKnown = Boolean(route);
  const isIndexable = isKnown && !meta.noindex;
  const canonical = isIndexable ? absoluteUrl(meta.path) : null;
  const image = absoluteUrl("/og-image.png");
  const imageAlt = "Nexivo AI — automate routine work, focus on what matters.";
  const robots = isIndexable ? "index, follow, max-image-preview:large" : "noindex, follow";

  const graph: JsonLd[] = [];

  if (isIndexable && canonical) {
    graph.push({
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: meta.title,
      description: meta.description,
      isPartOf: { "@id": websiteId },
      inLanguage: "en-IN",
    });

    if (meta.path === "/") {
      graph.unshift(organizationSchema, websiteSchema, faqSchema);
    } else {
      graph.push(breadcrumbSchema(meta.path, meta.label));
    }

    if (meta.path === "/services/") {
      graph.push(
        listSchema(
          meta.path,
          "Nexivo AI services",
          services.map((service) => ({
            name: service.title,
            url: `${absoluteUrl(meta.path)}#${service.slug}`,
          })),
        ),
      );
    }

    if (meta.path === "/sectors/") {
      graph.push(
        listSchema(
          meta.path,
          "Industries served by Nexivo AI",
          sectors.map((sector) => ({
            name: sector.name,
            url: `${absoluteUrl(meta.path)}#${sector.slug}`,
          })),
        ),
      );
    }
  }

  return {
    title: meta.title,
    description: meta.description,
    canonical,
    robots,
    image,
    imageAlt,
    graph: graph.length > 0 ? [{ "@context": "https://schema.org", "@graph": graph }] : [],
  };
}

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

/** Builds the full set of SEO tags as an HTML string. Used at build time. */
export function renderHeadTags(data: HeadData): string {
  const tags: string[] = [
    `<title data-seo>${escapeHtml(data.title)}</title>`,
    `<meta data-seo name="description" content="${escapeHtml(data.description)}">`,
    `<meta data-seo name="robots" content="${escapeHtml(data.robots)}">`,
    `<meta data-seo property="og:site_name" content="${escapeHtml(site.name)}">`,
    `<meta data-seo property="og:type" content="website">`,
    `<meta data-seo property="og:locale" content="${escapeHtml(site.locale)}">`,
    `<meta data-seo property="og:title" content="${escapeHtml(data.title)}">`,
    `<meta data-seo property="og:description" content="${escapeHtml(data.description)}">`,
    `<meta data-seo property="og:image" content="${escapeHtml(data.image)}">`,
    `<meta data-seo property="og:image:width" content="1200">`,
    `<meta data-seo property="og:image:height" content="630">`,
    `<meta data-seo property="og:image:alt" content="${escapeHtml(data.imageAlt)}">`,
    `<meta data-seo name="twitter:card" content="summary_large_image">`,
    `<meta data-seo name="twitter:title" content="${escapeHtml(data.title)}">`,
    `<meta data-seo name="twitter:description" content="${escapeHtml(data.description)}">`,
    `<meta data-seo name="twitter:image" content="${escapeHtml(data.image)}">`,
    `<meta data-seo name="twitter:image:alt" content="${escapeHtml(data.imageAlt)}">`,
  ];

  if (data.canonical) {
    tags.push(`<link data-seo rel="canonical" href="${escapeHtml(data.canonical)}">`);
    tags.push(`<meta data-seo property="og:url" content="${escapeHtml(data.canonical)}">`);
  }

  for (const json of data.graph) {
    const safeJson = JSON.stringify(json).replace(/</g, "\\u003c");
    tags.push(`<script data-seo type="application/ld+json">${safeJson}</script>`);
  }

  return tags.join("\n    ");
}

/** Applies SEO tags in the browser after client-side navigation. */
export function applyHead(data: HeadData): void {
  if (typeof document === "undefined") return;
  const head = document.head;
  head.querySelectorAll("[data-seo]").forEach((node) => node.remove());

  const template = document.createElement("template");
  template.innerHTML = renderHeadTags(data);
  const fragment = template.content;
  const nodes = Array.from(fragment.childNodes);
  for (const node of nodes) {
    if (node.nodeType === Node.ELEMENT_NODE) {
      (node as Element).setAttribute("data-seo", "");
    }
  }
  head.append(fragment);
}

/** Sitemap-ready paths. Used by scripts/prerender.mjs via the SSR entry. */
export const sitemapRoutes = routeMeta.filter((route) => route.sitemap);
