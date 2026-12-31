/**
 * HOW WE WORK PAGE CONTENT
 * ------------------------------------------------------------------
 * The six-step process, what clients can expect and what we need
 * from them. Edit the words here; the page layout stays the same.
 */

import type { IconName } from "../lib/icons";

export type ExpectationColumn = {
  title: string;
  icon: IconName;
  items: string[];
};

export type DetailedStep = {
  number: string;
  title: string;
  tagline: string;
  description: string;
  activities: string[];
  outcome: string;
};

export const howWeWorkContent = {
  hero: {
    eyebrow: "How we work",
    headline: "Start with the problem. Build the right solution.",
    intro:
      "A good automation project is not about adding the most tools. It is about understanding how work really happens, removing avoidable friction and making sure the result is reliable when your team depends on it.",
    supporting:
      "Here is the full process, from the first conversation to handover — including what we need from you and what we will never promise.",
    highlights: ["Plain-language updates", "Clear scope before build", "Testing before launch"],
  },

  steps: [
    {
      number: "01",
      title: "Business Discovery",
      tagline: "Understand before suggesting.",
      description:
        "We start with a conversation about your business, not a product demo. The goal is to understand how work actually flows today, which tools your team uses and where the friction shows up.",
      activities: [
        "Walk through the processes that take the most time",
        "Review the applications and spreadsheets already in use",
        "Clarify what a good outcome would look like for your team",
      ],
      outcome: "A shared picture of the current process and the problems worth solving.",
    },
    {
      number: "02",
      title: "Opportunity Identification",
      tagline: "Find the few changes that matter most.",
      description:
        "Not every task should be automated. We look at frequency, effort, error risk and business impact to find the processes where AI or automation is a sensible fit — and say so when it is not.",
      activities: [
        "Rank repetitive tasks by time used and business impact",
        "Check whether each task is rule-based, repetitive and stable enough to automate",
        "Identify what should stay human",
      ],
      outcome: "A short, honest shortlist of opportunities and a recommended starting point.",
    },
    {
      number: "03",
      title: "Solution Planning",
      tagline: "Agree exactly what will be built.",
      description:
        "Before building, we define how the new workflow should behave. You see the steps, the tools involved, the exceptions and the boundaries in plain language.",
      activities: [
        "Map the proposed workflow step by step",
        "Agree what information moves, where it goes and who is notified",
        "Define scope, assumptions, responsibilities and a realistic timeline",
      ],
      outcome: "A clear plan that you can review and approve before development starts.",
    },
    {
      number: "04",
      title: "Development & Integration",
      tagline: "Build around your actual tools.",
      description:
        "We build the agreed workflow and connect the required applications. Where a direct integration is not possible, we explain the options instead of forcing a workaround that creates new problems.",
      activities: [
        "Configure automations and AI steps",
        "Connect the approved tools and data sources",
        "Keep you updated at agreed checkpoints",
      ],
      outcome: "A working solution connected to your real business tools.",
    },
    {
      number: "05",
      title: "Testing & Refinement",
      tagline: "Check the normal, the odd and the failure.",
      description:
        "A workflow is only useful if it behaves reliably when real life gets messy. We test normal scenarios, unusual cases, missing information, failed connections and recovery behaviour before launch.",
      activities: [
        "Run everyday scenarios and edge cases",
        "Check what happens when a tool is unavailable or data is incomplete",
        "Fix issues, refine the flow and review results with you",
      ],
      outcome: "A tested solution, with known limits and a clear way to handle exceptions.",
    },
    {
      number: "06",
      title: "Handover & Support",
      tagline: "Make sure your team is comfortable.",
      description:
        "We walk your team through how the solution works, what to expect day to day and what to do when something needs attention. Agreed documentation and a support arrangement are provided at handover.",
      activities: [
        "Live or online walkthrough in plain language",
        "Agreed documentation for the workflow and its key settings",
        "A clear support path for questions and future improvements",
      ],
      outcome: "Your team understands the solution and knows where to turn for help.",
    },
  ] satisfies DetailedStep[],

  expectations: {
    eyebrow: "Working together",
    heading: "Clear from the first call. No surprises at handover.",
    columns: [
      {
        title: "What you can expect",
        icon: "Handshake",
        items: [
          "Honest advice about whether automation is worth it for a particular task.",
          "Plain-language explanations of what will change and why.",
          "A clear written scope before development begins.",
          "Regular updates at agreed checkpoints.",
          "Testing that considers unusual cases, not just the happy path.",
          "A handover walkthrough, agreed documentation and a support path.",
        ],
      },
      {
        title: "What may be helpful from you",
        icon: "ClipboardList",
        items: [
          "A walkthrough of how the process works today, including the workarounds.",
          "Access to the relevant tools, or screenshots and exports if access is not possible yet.",
          "One person who can answer day-to-day questions about the process.",
          "Examples of typical enquiries, records or requests.",
          "Feedback at the agreed review points.",
          "A clear view of who needs to approve the final scope.",
        ],
      },
      {
        title: "What we will not promise",
        icon: "ShieldCheck",
        items: [
          "Specific time savings or revenue percentages before the work is understood.",
          "That every application can be integrated — some tools do not allow it.",
          "That AI will be right every time. We design checks, handovers and fallbacks for that reason.",
          "That automation replaces the need for people in judgement-based work.",
          "A fixed price or timeline before discovery is complete.",
        ],
      },
    ] satisfies ExpectationColumn[],
  },

  fitNote: {
    heading: "A good project starts with a real problem, not a technology looking for a use.",
    copy: "If we do not believe automation is the right answer, we will say so. That may mean recommending a simpler process change or a different order of work before any build.",
  },

  cta: {
    heading: "Ready to look at your process together?",
    copy: "Tell us what is slowing your team down. We will ask a few practical questions and suggest a sensible next step.",
  },
};
