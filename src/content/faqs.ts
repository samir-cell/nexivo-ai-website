/**
 * FAQ CONTENT
 * ------------------------------------------------------------------
 * Shown on the homepage and used for FAQ structured data.
 * Keep answers honest and avoid guaranteed outcomes.
 */

export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "What is business automation?",
    answer:
      "Business automation uses software to carry out routine steps in a process with little or no manual effort. A simple example is a new enquiry being saved to your lead list and a follow-up reminder being created automatically. The aim is not to remove people. It is to free them from repetitive coordination.",
  },
  {
    question: "How can AI automation help a small business?",
    answer:
      "It can reduce time spent on repeated admin such as copying details, sending standard replies, assigning tasks and chasing updates. AI can also help sort information and answer routine requests. People stay in control of decisions, relationships and anything unusual.",
  },
  {
    question: "Do I need technical knowledge to use automation?",
    answer:
      "No. You describe how your business works today and what you want to make easier. We handle the technical design, building and testing. During handover, we explain what the solution does in plain language and show your team what to do if something needs attention.",
  },
  {
    question: "Can automation work with my existing business software?",
    answer:
      "Often, yes — if the tools can exchange data through an API (a built-in connection method) or supported exports. We review your current applications during discovery and say clearly what can be connected and what may need a different approach. We do not assume every tool can be integrated.",
  },
  {
    question: "Which business processes can be automated?",
    answer:
      "The best candidates are usually repeatable, rule-based and time-consuming. Examples include capturing enquiries, sending acknowledgements and reminders, assigning tasks, moving data between tools, collecting documents and preparing routine reports. Processes that need judgement, negotiation or empathy should keep a person involved.",
  },
  {
    question: "Is automation suitable for small and medium-sized businesses?",
    answer:
      "Often, yes — provided it starts with a specific problem worth solving. A small team can gain meaningful time by removing a few hours of repetitive work each week. We will tell you honestly if automation is not the most sensible next step.",
  },
  {
    question: "How long does an automation project take?",
    answer:
      "It depends on the requirements. A focused workflow using existing tools is usually simpler than a project that spans several systems, handles sensitive data or needs AI to understand unstructured requests. After discovery, you receive a clear scope and timeline. We do not promise fixed durations before understanding the work.",
  },
  {
    question: "Can an existing workflow be improved instead of replaced?",
    answer:
      "Yes. In many cases we keep the tools and steps that already work well and improve only the parts causing delays, duplicate entry or missed follow-ups. Replacing a whole system is a bigger decision and is not usually the first step.",
  },
  {
    question: "Does Nexivo AI work with businesses outside Pune?",
    answer:
      "Yes. We are based in Pune, Maharashtra, and work with businesses in other cities and countries. Most conversations and project work can happen online, with clear written communication and scheduled reviews. Pricing depends on scope and is discussed after we understand the requirements.",
  },
];
