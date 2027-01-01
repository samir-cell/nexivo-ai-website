import type { IconName } from "../lib/icons";

/**
 * HOMEPAGE CONTENT
 * ------------------------------------------------------------------
 * Edit text for the homepage here. Services, sectors and FAQs come
 * from their own files (services.ts, sectors.ts, faqs.ts).
 */

export const hero = {
  eyebrow: "AI automation · Pune, India",
  headline: "Automate Routine Work. Focus on What Matters.",
  supporting:
    "From missed enquiries and repetitive admin to slow follow-ups and disconnected tools, Nexivo AI helps businesses simplify everyday work with practical AI and automation.",
  smallLine: "Practical AI automation for businesses in Pune and beyond.",
  traits: ["Works with your existing tools", "Clear, plain-language advice", "Built around your real process"],
};

/**
 * Interactive workflow on the homepage.
 * The first step is selected by default. Visitors can click each step
 * to read what happens at that point in the workflow.
 */
export const homeWorkflow = {
  label: "One everyday workflow",
  title: "From enquiry to follow-up, without the chasing.",
  caption: "Select a step to see what changes for your team and your customer.",
  steps: [
    {
      id: "enquiry",
      label: "Enquiry",
      title: "Customer Enquiry",
      short: "A question arrives by email, website form or phone.",
      detail:
        "The workflow picks up the enquiry from the channel you already use, so nothing sits unseen in a shared inbox.",
      benefit: "No enquiry waits for someone to notice it.",
      icon: "Inbox" as IconName,
    },
    {
      id: "capture",
      label: "Capture",
      title: "Lead Captured",
      short: "Key details are saved to your lead list or CRM.",
      detail:
        "Name, contact details and the reason for getting in touch are organised in one place. No copy-paste between tools.",
      benefit: "Your lead list stays complete without manual data entry.",
      icon: "Database" as IconName,
    },
    {
      id: "respond",
      label: "Respond",
      title: "AI Response",
      short: "A timely reply and reminder go out automatically.",
      detail:
        "AI drafts and sends a quick acknowledgement with a clear next step. Your team reviews what matters and does not reply from scratch.",
      benefit: "Customers hear back quickly, even during busy hours.",
      icon: "Sparkles" as IconName,
    },
    {
      id: "notify",
      label: "Notify",
      title: "Team Notified",
      short: "The right person gets a short summary.",
      detail:
        "A sales or support owner receives the context they need and knows exactly what to do next.",
      benefit: "The right person takes over without chasing updates.",
      icon: "Bell" as IconName,
    },
    {
      id: "follow-up",
      label: "Follow-up",
      title: "Follow-up Completed",
      short: "Progress updates keep the customer informed.",
      detail:
        "When something changes or a follow-up is due, the customer hears about it without waiting for someone to send a manual update.",
      benefit: "Follow-ups happen on time, not only when someone remembers.",
      icon: "CheckCircle2" as IconName,
    },
  ],
};

export const problemsSection = {
  eyebrow: "The everyday reality",
  heading: "Your team should focus on business, not repetitive tasks.",
  intro:
    "Most growing businesses do not have a technology problem. They have a few everyday processes that quietly use up time, energy and opportunities.",
  problems: [
    {
      title: "Missed enquiries",
      copy: "Potential customers lose interest when responses take too long.",
      icon: "Inbox" as IconName,
    },
    {
      title: "Repetitive admin work",
      copy: "Your team spends hours copying information, updating records and completing routine tasks.",
      icon: "Repeat2" as IconName,
    },
    {
      title: "Inconsistent follow-ups",
      copy: "Leads and customers get forgotten when everything depends on manual reminders.",
      icon: "CalendarClock" as IconName,
    },
    {
      title: "Disconnected business tools",
      copy: "Information gets scattered across emails, spreadsheets and different applications.",
      icon: "Unplug" as IconName,
    },
    {
      title: "Slow internal processes",
      copy: "Simple tasks take longer because multiple people need to coordinate manually.",
      icon: "Hourglass" as IconName,
    },
    {
      title: "Limited visibility",
      copy: "It becomes difficult to know what is happening across everyday business operations.",
      icon: "EyeOff" as IconName,
    },
  ],
};

export const benefitsSection = {
  eyebrow: "Why automation matters",
  heading: "Make everyday business operations easier.",
  intro:
    "You do not need a complete digital overhaul. A few well-chosen automations can remove a surprising amount of daily friction.",
  benefits: [
    {
      title: "Save Time",
      copy: "Reduce repetitive manual work so your team can concentrate on customers, sales and growth.",
      icon: "Clock3" as IconName,
    },
    {
      title: "Respond Faster",
      copy: "Handle enquiries and follow-ups more consistently, even during your busiest hours.",
      icon: "Zap" as IconName,
    },
    {
      title: "Reduce Errors",
      copy: "Minimise avoidable mistakes from repeated manual data entry and missed handovers.",
      icon: "ShieldCheck" as IconName,
    },
    {
      title: "Stay Organised",
      copy: "Keep information and tasks moving between your business tools, with a clear record of what happened.",
      icon: "ListChecks" as IconName,
    },
  ],
  before: {
    label: "Before",
    title: "Everything depends on memory",
    steps: [
      "Enquiry arrives",
      "Someone notices it later",
      "Details copied manually",
      "Follow-up depends on reminders",
    ],
  },
  after: {
    label: "After",
    title: "The process keeps itself moving",
    steps: [
      "Enquiry arrives",
      "Information captured automatically",
      "AI assists with initial response",
      "Lead assigned to the right person",
      "Follow-up triggered automatically",
    ],
  },
};

export const servicesSection = {
  eyebrow: "What we help with",
  heading: "Practical solutions for everyday business challenges.",
  intro:
    "Start with the task that costs your team the most time. Each service below can stand alone or connect with the others.",
  cardLinkLabel: "Explore Service",
};

export const processSection = {
  eyebrow: "How it works",
  heading: "A simple process. Built around your business.",
  intro:
    "No long discovery documents that go nowhere. We start with your actual work, find the friction and build only what makes sense.",
  steps: [
    {
      number: "01",
      title: "Understand",
      copy: "Understand your current business processes and identify repetitive work.",
    },
    {
      number: "02",
      title: "Identify",
      copy: "Find where time, opportunities or resources are being wasted.",
    },
    {
      number: "03",
      title: "Build",
      copy: "Create and connect a suitable automation solution around your actual requirements.",
    },
    {
      number: "04",
      title: "Improve",
      copy: "Test the solution, refine it and help ensure it works reliably in everyday operations.",
    },
  ],
};

export const outcomesSection = {
  eyebrow: "What better looks like",
  heading: "More time for the work that moves your business forward.",
  intro:
    "The goal is not automation for its own sake. It is a business that runs with less friction, fewer dropped balls and clearer information.",
  outcomes: [
    {
      title: "Fewer repetitive tasks",
      copy: "Routine steps run on their own, so your team can stay on higher-value work.",
    },
    {
      title: "Faster customer communication",
      copy: "Enquiries get a timely first response, even during busy periods.",
    },
    {
      title: "Better organised enquiries",
      copy: "New leads and requests land in the right place, with the details your team needs.",
    },
    {
      title: "More consistent follow-ups",
      copy: "Reminders and next steps happen on time, not only when someone remembers.",
    },
    {
      title: "Smoother internal operations",
      copy: "Handovers move between people without chasing or duplicate entry.",
    },
    {
      title: "Better use of existing tools",
      copy: "The applications you already pay for stay connected and up to date.",
    },
  ],
  note: "Every business is different. These are the practical outcomes we work toward. We do not promise specific percentages or guaranteed results.",
};

export const whySection = {
  eyebrow: "Why Nexivo AI",
  heading: "Technology should make business simpler.",
  intro:
    "AI is useful when it removes friction from real work. It should not add complexity, buzzwords or another system your team has to fight.",
  reasons: [
    {
      title: "Business-first thinking",
      copy: "We start with how your business operates, not with a tool we want to sell.",
      icon: "Target" as IconName,
    },
    {
      title: "Built on actual needs",
      copy: "Every solution is shaped around a real operational need and a clear reason to exist.",
      icon: "Compass" as IconName,
    },
    {
      title: "Practical use of AI",
      copy: "We use AI and automation where they genuinely help, and keep human judgement where it matters.",
      icon: "Sparkles" as IconName,
    },
    {
      title: "Fits your existing tools",
      copy: "Where practical, we work with the applications your team already uses every day.",
      icon: "Blocks" as IconName,
    },
    {
      title: "Clear communication",
      copy: "We explain what will change in plain language. You should never need a technical background to understand the plan.",
      icon: "MessageCircle" as IconName,
    },
    {
      title: "Reliable by design",
      copy: "We think about unusual cases, failures and recovery before launch, so everyday work is not held up.",
      icon: "ShieldCheck" as IconName,
    },
  ],
};

export const faqSection = {
  eyebrow: "FAQ",
  heading: "Straight answers to common questions.",
  intro:
    "Straight answers about automation, AI and what working with Nexivo AI looks like. If your question is not here, ask us directly.",
};

export const integrationsSection = {
  eyebrow: "Integrations",
  heading: "Connect the tools your business already uses.",
  intro:
    "Automation works best when it fits the tools your team already opens every day. We connect the applications that genuinely need to share information — no rip-and-replace required.",
  note:
    "We build these connections through each platform's supported APIs and integrations. This is not a list of partnerships, certifications or official affiliations. If a tool you use is not shown, ask us — we will tell you honestly what is possible.",
  tools: [
    { name: "WhatsApp Business", icon: "MessageCircle" as IconName, note: "Enquiry capture and customer updates" },
    { name: "Google Sheets", icon: "ClipboardList" as IconName, note: "Lead lists and simple trackers" },
    { name: "Gmail", icon: "Mail" as IconName, note: "Enquiry intake and replies" },
    { name: "Google Drive", icon: "Database" as IconName, note: "Document collection and storage" },
    { name: "HubSpot", icon: "Target" as IconName, note: "CRM updates and lead routing" },
    { name: "Slack", icon: "MessagesSquare" as IconName, note: "Team notifications" },
    { name: "Notion", icon: "FileText" as IconName, note: "Notes, SOPs and handovers" },
    { name: "Shopify", icon: "ShoppingBag" as IconName, note: "Order updates and support" },
    { name: "WordPress", icon: "Blocks" as IconName, note: "Website enquiries and content" },
    { name: "n8n", icon: "Workflow" as IconName, note: "Workflow orchestration" },
    { name: "CRM platforms", icon: "UserRoundCheck" as IconName, note: "Customer records and follow-ups" },
  ],
};

export const finalCta = {
  eyebrow: "Let's talk",
  heading: "Where is your business spending time unnecessarily?",
  supporting:
    "Tell us about your everyday business challenges. Let's explore where AI and automation could make things simpler.",
};
