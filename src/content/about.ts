import type { IconName } from "../lib/icons";

/**
 * ABOUT PAGE CONTENT
 * ------------------------------------------------------------------
 * Nexivo AI is presented as a Pune-based AI and automation startup.
 * Do not add founding years, founder bios, team size, client counts,
 * awards, partnerships or testimonials unless they are verified.
 */

/**
 * OPTIONAL COMPANY FACTS
 * If you later want to publish verified facts (for example a founding
 * year or registered legal name), add them here and render them in
 * src/pages/AboutPage.tsx. Left empty on purpose — nothing is invented.
 *
 * Example:
 *   { label: "Founded", value: "2026" }
 */
export type CompanyFact = { label: string; value: string };
export const companyFacts: CompanyFact[] = [];

export const aboutContent = {
  hero: {
    eyebrow: "About Nexivo AI",
    headline: "Making business technology more practical.",
    intro:
      "Nexivo AI is a Pune-based AI and automation startup. We help businesses simplify everyday operations with practical solutions that fit how their teams already work.",
    supporting:
      "We believe useful technology should feel like less work, not more. Our focus is on removing repetitive friction, keeping people in control and making the result easy to understand and maintain.",
    chips: ["Based in Pune", "Working across India and beyond", "Business-first automation"],
  },

  story: {
    eyebrow: "Why we exist",
    heading: "Most businesses do not need more software. They need fewer workarounds.",
    paragraphs: [
      "Growing businesses often end up with a set of tools and habits that each made sense at the time. An enquiry lands in one inbox, a customer record lives in a spreadsheet, a reminder sits in someone's head. Nothing is badly broken, but the workarounds add up.",
      "Nexivo AI exists to remove those workarounds where it makes practical sense. That usually means starting small: one process, a clear problem and a sensible solution that your team can actually use.",
      "We are not interested in technology for its own sake. AI and automation are useful when they give your team time back, help customers hear from you sooner and make everyday operations easier to manage.",
    ],
  },

  beliefs: {
    eyebrow: "What guides our work",
    heading: "Simple principles. Applied consistently.",
    items: [
      {
        title: "Practical problem-solving",
        copy: "We begin with the work that needs to improve, not a tool we want to use. If a simpler fix is better, we will say so.",
        icon: "Wrench" as IconName,
      },
      {
        title: "Business-first approach",
        copy: "Decisions are judged by whether they help your team and customers, not by how clever the technology looks.",
        icon: "Target" as IconName,
      },
      {
        title: "Responsible use of technology",
        copy: "We use AI where it adds value, keep human oversight for important decisions and handle business information with care.",
        icon: "ShieldCheck" as IconName,
      },
      {
        title: "Simplicity and transparency",
        copy: "Clear scope, honest trade-offs and plain-language explanations. You should always know what the solution does and why.",
        icon: "MessageCircle" as IconName,
      },
      {
        title: "Useful, maintainable solutions",
        copy: "We build workflows that can be understood, checked and improved over time, with documentation your team can use.",
        icon: "RefreshCw" as IconName,
      },
    ],
  },

  approach: {
    eyebrow: "How we think about a project",
    heading: "Small enough to start. Solid enough to rely on.",
    points: [
      {
        title: "Start with one real bottleneck",
        copy: "A focused first project is easier to test, easier to explain and quicker to show value. We can expand from there when the foundation works.",
      },
      {
        title: "Keep people where people matter",
        copy: "Automation handles the repetitive steps. Your team keeps judgement, relationships, exceptions and the final say where it counts.",
      },
      {
        title: "Design for the untidy days",
        copy: "Missing information, duplicate enquiries and unavailable tools will happen. We plan for those cases rather than pretending they will not.",
      },
      {
        title: "Leave you with understanding",
        copy: "A solution your team does not understand is fragile. Handover includes a walkthrough, agreed documentation and a support path.",
      },
    ],
  },

  fit: {
    eyebrow: "Who we work best with",
    heading: "Good fits for a first conversation.",
    forYou: [
      "You have a repetitive process that consumes hours every week.",
      "Enquiries or follow-ups depend on people remembering to check.",
      "Your team uses several tools that do not share information well.",
      "You want a practical starting point, not a long transformation programme.",
      "You value clear communication and honest advice.",
    ],
    notForYou: [
      "You need an off-the-shelf product with no process review.",
      "You want a guarantee of specific savings before any discovery.",
      "You are looking for automation to replace judgement-based roles entirely.",
    ],
  },

  location: {
    heading: "Based in Pune. Working with businesses beyond it.",
    copy: "Pune, Maharashtra is our home base. We work with businesses across India and in other countries, and most conversations and project work can happen online with clear communication and scheduled reviews.",
  },

  cta: {
    heading: "Want to see what this could look like in your business?",
    copy: "Explore the practical solutions we offer, or start a conversation about the task that takes up most of your team's time.",
  },
};
