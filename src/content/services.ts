import type { IconName } from "../lib/icons";

/**
 * SERVICES CONTENT
 * ------------------------------------------------------------------
 * Edit a service here and it updates the homepage preview and the
 * /services/ page.
 *
 * To show a service on the homepage, set `featured: true`.
 * To add a service, copy a block and give it a unique `slug`.
 * `flow` is the small step-by-step visual on the Services page.
 */

export type ServiceTone = "canvas" | "surface" | "ink";

export type Service = {
  slug: string;
  title: string;
  icon: IconName;
  featured: boolean;
  /** Short line used on homepage cards */
  summary: string;
  /** Business problem */
  problem: string;
  /** How the solution helps */
  solution: string;
  /** Example everyday use case */
  example: string;
  /** Expected operational benefit */
  benefit: string;
  /** Steps shown in the service visual */
  flow: [string, string, string, string];
  /** Visual treatment for this service section */
  tone: ServiceTone;
};

export const servicesIntro = {
  eyebrow: "Services",
  headline: "Remove the repetitive work slowing your business down.",
  intro:
    "Every service is designed around a real operational challenge — the kind that takes time away from customers, sales or the work that actually grows your business.",
  supporting:
    "You do not need to know which service you need before we talk. Tell us what is frustrating your team, and we will help you find the right starting point.",
  note: "Not sure where to start? A short conversation is usually enough to identify one or two processes worth improving first.",
  engagementHeading: "A clear way to work, whatever the project.",
  engagementIntro:
    "The scope changes from one business to the next. The standards do not. You should always know what is being built, how it was checked and how to get help after launch.",
  engagementIncludes: [
    {
      title: "A clear scope",
      copy: "You know what the solution will do, what it will not do, and how success will be checked.",
    },
    {
      title: "Testing before launch",
      copy: "Normal cases, unusual cases and failure handling are checked before everyday work depends on it.",
    },
    {
      title: "A clean handover",
      copy: "Your team gets a plain-language walkthrough, agreed documentation and a clear support path.",
    },
  ],
  cta: {
    heading: "Have a process in mind that takes too much time?",
    copy: "Tell us how it works today. We will help you see whether automation is a sensible fit.",
  },
};

export const services: Service[] = [
  {
    slug: "ai-business-automation",
    title: "AI Business Automation",
    icon: "Bot",
    featured: true,
    summary: "Simplify repetitive business processes and reduce manual work.",
    problem:
      "Your team spends hours every week forwarding information, updating records and completing the same routine steps. The work is necessary, but it leaves little time for customers, sales or improvement.",
    solution:
      "We map the routine process, remove unnecessary steps and use AI and automation to handle the repetitive parts. Your team stays in control of decisions, exceptions and relationships.",
    example:
      "A new enquiry arrives by email. The workflow picks out the key details, adds them to your lead list and sends a short summary to the right person — without anyone copying the message by hand.",
    benefit: "Less repetitive admin, fewer manual handovers and more time for work that needs human attention.",
    flow: ["Incoming request", "AI reads and sorts it", "The right action starts", "Your team stays informed"],
    tone: "surface",
  },
  {
    slug: "lead-sales-automation",
    title: "Lead & Sales Automation",
    icon: "UserRoundCheck",
    featured: true,
    summary: "Capture enquiries, organise leads and support consistent follow-ups.",
    problem:
      "Enquiries arrive from several places and sit in different inboxes. Some get a quick reply. Others wait until someone remembers to follow up.",
    solution:
      "New enquiries are collected in one place, given a clear owner and supported by timely acknowledgements and follow-up reminders. Your team can see what needs attention next.",
    example:
      "Someone submits a website enquiry on a Friday evening. They receive an acknowledgement straight away, the lead is assigned on Monday morning, and a follow-up reminder is created so the conversation does not go cold.",
    benefit: "Every enquiry gets a clear next step, and fewer opportunities depend on someone remembering to check an inbox.",
    flow: ["New enquiry arrives", "Lead is captured", "An owner is assigned", "Follow-up reminder is set"],
    tone: "canvas",
  },
  {
    slug: "customer-communication-automation",
    title: "Customer Communication Automation",
    icon: "MessagesSquare",
    featured: true,
    summary: "Help customers receive timely updates and responses.",
    problem:
      "Customers ask for updates, send routine questions and wait while your team is busy. The same answers get typed again and again.",
    solution:
      "Routine acknowledgements, status updates and common replies can be sent automatically, with unusual questions passed to a person with the full context.",
    example:
      "When an order, application or service request moves to the next stage, the customer receives a short update without a team member writing it from scratch.",
    benefit: "Customers feel informed, and your team spends less time on repetitive messages while keeping a human tone where it matters.",
    flow: ["Customer gets in touch", "Request is understood", "Update or reply is sent", "A person steps in if needed"],
    tone: "surface",
  },
  {
    slug: "workflow-process-automation",
    title: "Workflow & Process Automation",
    icon: "Workflow",
    featured: true,
    summary: "Connect routine business tasks and keep operations moving.",
    problem:
      "Simple internal tasks slow down because they wait on approvals, reminders or someone spotting that the previous step is finished.",
    solution:
      "We connect the steps of a routine process so the next action starts when it should. Approvals, handovers and record updates move forward without repeated chasing.",
    example:
      "A team member requests a document approval. The right approver is notified, the decision is recorded and the next team is alerted automatically — whether the answer is yes or no.",
    benefit: "Fewer bottlenecks, clearer ownership and a process that keeps moving when people are busy.",
    flow: ["Task is requested", "Approval is routed", "Next step starts", "Records are updated"],
    tone: "ink",
  },
  {
    slug: "ai-assistants",
    title: "AI Assistants & Business Support",
    icon: "Sparkles",
    featured: true,
    summary: "Make it easier to access information and handle common business requests.",
    problem:
      "Your team answers the same internal questions repeatedly, searches through documents for simple answers and loses time switching between tools.",
    solution:
      "A focused AI assistant can answer common questions from the information you approve, guide routine requests and hand over to a person when the answer is not clear.",
    example:
      "A new team member needs to know how to raise a purchase request. They ask the assistant and get the correct steps from your own process document, with a link to the full policy.",
    benefit: "Quicker answers for your team, less interruption for experienced staff and a consistent response to common questions.",
    flow: ["A team question is asked", "Assistant checks approved sources", "A clear answer is given", "A person takes over when needed"],
    tone: "canvas",
  },
  {
    slug: "business-application-integrations",
    title: "Business Tool Integrations",
    icon: "Plug",
    featured: true,
    summary: "Connect the applications your team already uses.",
    problem:
      "Customer details live in one tool, tasks in another and the latest update in a spreadsheet. Someone becomes the human link between them.",
    solution:
      "We connect the applications that genuinely need to share information, so updates flow between them and your team works from one reliable version of the facts.",
    example:
      "A deal is marked as won in your sales tool. The delivery team's task board is updated and the customer record is prepared for onboarding, with no manual re-typing.",
    benefit: "Less duplicate data entry, fewer mismatched records and better use of the tools you already pay for.",
    flow: ["One tool is updated", "The change is passed on", "The other tool stays in sync", "No manual copy-paste"],
    tone: "surface",
  },
  {
    slug: "data-reporting-automation",
    title: "Data & Reporting Automation",
    icon: "ChartNoAxesCombined",
    featured: false,
    summary: "Keep everyday business information tidy, current and easy to review.",
    problem:
      "Reports are rebuilt by hand from exports, spreadsheets and different tools. By the time the numbers are ready, they are already out of date.",
    solution:
      "We connect the sources that matter, tidy the information as it arrives and refresh routine reports on a schedule. Your team spends its time reviewing the picture instead of assembling it.",
    example:
      "Every Monday morning, a simple summary of new enquiries, open tasks and overdue follow-ups is ready for the team — collected from the tools they already use.",
    benefit: "Reports are ready sooner, less time is lost on manual spreadsheet work and decisions rest on current information.",
    flow: ["Data is collected", "Records are cleaned", "The report refreshes", "Your team reviews the picture"],
    tone: "ink",
  },
];

export const featuredServices = services.filter((service) => service.featured);
