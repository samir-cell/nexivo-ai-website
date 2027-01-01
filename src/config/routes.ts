/**
 * ROUTE METADATA — edit page titles and descriptions here.
 * Used by the SEO helper and by the prerender script.
 */

export type RouteMeta = {
  path: string;
  label: string;
  title: string;
  description: string;
  /** Include this route in sitemap.xml */
  sitemap: boolean;
  /** Exclude from search engines */
  noindex?: boolean;
  changeFrequency?: "weekly" | "monthly" | "yearly";
  priority?: number;
};

export const routeMeta: RouteMeta[] = [
  {
    path: "/",
    label: "Home",
    title: "Nexivo AI | AI Automation Agency in Pune",
    description:
      "Nexivo AI is an AI automation agency in Pune. We help businesses reduce repetitive work, automate leads and follow-ups, and streamline everyday processes with practical AI and business automation.",
    sitemap: true,
    changeFrequency: "monthly",
    priority: 1.0,
  },
  {
    path: "/services/",
    label: "Services",
    title: "AI Workflow & Business Automation Services | Nexivo AI",
    description:
      "Explore practical AI workflow automation services in Pune: lead automation, WhatsApp Business and customer communication, process workflows, AI assistants, tool integrations and reporting.",
    sitemap: true,
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/sectors/",
    label: "Industries",
    title: "AI Automation by Industry in Pune | Nexivo AI",
    description:
      "See how AI and automation can fit real estate, clinics, retail, education, professional services, manufacturing, hospitality and other growing businesses.",
    sitemap: true,
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/how-we-work/",
    label: "How We Work",
    title: "How We Work | A Clear Automation Process | Nexivo AI",
    description:
      "A clear six-step process: understand the problem, find the right opportunities, plan, build, test and hand over a reliable automation solution.",
    sitemap: true,
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/about/",
    label: "About",
    title: "About Nexivo AI | Practical Automation from Pune",
    description:
      "Nexivo AI is a Pune-based AI and automation startup. We focus on practical, responsible solutions that make everyday business operations simpler.",
    sitemap: true,
    changeFrequency: "yearly",
    priority: 0.6,
  },
  {
    path: "/contact/",
    label: "Contact",
    title: "Contact Nexivo AI | Discuss Your Business",
    description:
      "Tell us what slows your business down. Contact Nexivo AI in Pune to explore where AI and automation could make everyday work easier.",
    sitemap: true,
    changeFrequency: "yearly",
    priority: 0.8,
  },
  {
    path: "/404",
    label: "Page Not Found",
    title: "Page Not Found | Nexivo AI",
    description:
      "The page you are looking for may have moved or no longer exists. Return to the Nexivo AI homepage or explore our automation services.",
    sitemap: false,
    noindex: true,
  },
];

export const notFoundMeta: RouteMeta = routeMeta.find((route) => route.path === "/404")!;

/** Keep paths consistent: leading slash, trailing slash (except files). */
export function normalizePath(pathname: string): string {
  let path = (pathname.split("?")[0] || "/").split("#")[0];
  if (!path.startsWith("/")) path = `/${path}`;
  if (path !== "/" && !path.endsWith("/")) path = `${path}/`;
  return path;
}

export function getRouteMeta(pathname: string): RouteMeta | undefined {
  const normalized = normalizePath(pathname);
  return routeMeta.find((route) => route.path === normalized);
}
