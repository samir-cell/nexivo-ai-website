import type { IconName } from "../lib/icons";

/**
 * SECTORS / INDUSTRIES CONTENT
 * ------------------------------------------------------------------
 * Used on the homepage (problem / how it helps / benefit) and on the
 * /sectors/ page (challenges, opportunities, benefits and workflow).
 *
 * Add a sector by copying a block and giving it a unique `slug`.
 * Keep language practical and avoid guarantees or regulated claims.
 */

export type Sector = {
  slug: string;
  name: string;
  icon: IconName;
  /** Homepage card: a relatable business problem */
  problem: string;
  /** Homepage card: how AI or automation can help */
  help: string;
  /** Homepage card: expected operational benefit */
  benefit: string;
  /** Sectors page: common operational challenges */
  challenges: string[];
  /** Sectors page: practical automation opportunities */
  opportunities: string[];
  /** Sectors page: customer or employee benefits */
  benefits: string[];
  /** Sectors page: example workflow, 4 steps */
  workflow: [string, string, string, string];
};

export const sectorsIntro = {
  eyebrow: "Industries",
  headline: "Automation that fits the way your business works.",
  homeIntro:
    "Different industries have different pressures. The right starting point is the everyday process that costs your team the most time.",
  pageIntro:
    "Every industry works differently. Your customers, your tools and your bottlenecks are not the same as the business next door — so your automation should not be either.",
  pageSupporting:
    "Below are common challenges and practical places to start in each sector. They are examples to spark a useful conversation, not fixed packages. We shape the solution around your actual process.",
  note: "We do not recommend automating everything. We look for the few steps where automation makes a clear, practical difference and keeps people in control where they should be.",
  cta: {
    heading: "Do not see your exact situation here?",
    copy: "That is normal. Tell us how your business works today and where the time goes. We will start from there.",
  },
};

export const sectors: Sector[] = [
  {
    slug: "real-estate",
    name: "Real Estate",
    icon: "Building2",
    problem:
      "Property enquiries arrive through portals, calls and walk-ins, and it is hard to reply quickly while also showing properties.",
    help:
      "Each enquiry can be captured in one place, assigned to the right person and followed by timely acknowledgements and reminders.",
    benefit:
      "Faster first responses and a clearer view of who is following up with each prospect.",
    challenges: [
      "Enquiries arrive from property portals, phone calls, messages and walk-ins, often in different formats.",
      "Site visit requests and follow-ups depend on someone remembering to check a list.",
      "Customer notes and property preferences are spread across phones and spreadsheets.",
    ],
    opportunities: [
      "Collect new enquiries in one place and assign an owner automatically.",
      "Send an instant acknowledgement and create follow-up reminders.",
      "Share visit confirmations and next steps with the customer and the team.",
    ],
    benefits: [
      "Prospects hear back sooner, even during busy site-visit days.",
      "Sales staff start each day knowing which leads need attention.",
      "Managers can see enquiry status without asking for manual updates.",
    ],
    workflow: ["Property enquiry received", "Lead recorded and assigned", "Acknowledgement sent", "Follow-up reminder created"],
  },
  {
    slug: "healthcare-clinics",
    name: "Healthcare & Clinics",
    icon: "Stethoscope",
    problem:
      "Front-desk teams handle appointment requests, reminders and routine questions while also looking after people at the clinic.",
    help:
      "Appointment reminders, routine intake steps and common administrative requests can be handled automatically, with staff stepping in when needed.",
    benefit:
      "Less front-desk pressure and fewer avoidable gaps in routine communication.",
    challenges: [
      "Appointment requests arrive by phone, message and walk-in while the front desk is busy.",
      "Reminders, rescheduling and document requests are tracked manually.",
      "Staff answer the same administrative questions about timings, directions and preparation many times a day.",
    ],
    opportunities: [
      "Send appointment confirmations and reminders on a reliable schedule.",
      "Collect routine, non-clinical details before a visit through a simple digital process.",
      "Answer common administrative questions and route anything else to the front desk.",
    ],
    benefits: [
      "Front-desk staff spend less time on repetitive calls and messages.",
      "Patients receive clear administrative information before their visit.",
      "Clinical and medical decisions stay with qualified people — they are not automated.",
    ],
    workflow: ["Appointment requested", "Booking confirmed", "Reminder sent before visit", "Front desk alerted to changes"],
  },
  {
    slug: "ecommerce-retail",
    name: "E-commerce & Retail",
    icon: "ShoppingBag",
    problem:
      "Orders, returns and customer questions grow faster than a small team can handle by hand.",
    help:
      "Order updates, routine customer replies and stock-related admin can be connected so information moves without constant manual work.",
    benefit:
      "Quicker customer updates and fewer repetitive checks during busy periods.",
    challenges: [
      "Order status questions repeat across email, social messages and phone calls.",
      "Return or exchange requests arrive in different formats and need manual sorting.",
      "Stock updates and sales summaries are copied between spreadsheets and store tools.",
    ],
    opportunities: [
      "Send automatic order and delivery updates when a status changes.",
      "Acknowledge return requests, collect routine details and route exceptions to the team.",
      "Refresh simple stock and sales summaries from connected tools.",
    ],
    benefits: [
      "Customers get timely updates without waiting for a reply.",
      "Support staff have more time for complex queries and sales support.",
      "Exceptions reach the right person with the context they need.",
    ],
    workflow: ["Order status changes", "Customer update triggered", "Common question answered", "Exception routed to the team"],
  },
  {
    slug: "education-training",
    name: "Education & Training",
    icon: "GraduationCap",
    problem:
      "Admissions teams answer the same questions and chase incomplete applications again and again.",
    help:
      "Enquiry responses, application reminders and routine student communication can be automated around your admission and batch process.",
    benefit:
      "Faster replies to prospective students and less manual follow-up for staff.",
    challenges: [
      "Admission enquiries arrive from several channels and are easy to lose during peak intake.",
      "Incomplete applications need repeated manual reminders.",
      "Batch schedules and routine updates are sent by hand to different groups.",
    ],
    opportunities: [
      "Answer common admission questions and route serious enquiries to a counsellor.",
      "Send automatic reminders for missing documents or next steps.",
      "Share schedule or batch updates with the right group at the right time.",
    ],
    benefits: [
      "Prospective students get timely answers during busy admission periods.",
      "Staff spend less time chasing routine follow-ups.",
      "Students and parents receive consistent, timely updates.",
    ],
    workflow: ["Enquiry or application arrives", "Common questions answered", "Missing-item reminder sent", "Counsellor alerted for follow-up"],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    icon: "Briefcase",
    problem:
      "Client updates, document requests and project admin pull billable time away from the actual work.",
    help:
      "Client onboarding, document collection and routine status updates can be turned into a repeatable workflow that runs in the background.",
    benefit:
      "Less admin between projects and a more consistent experience for every client.",
    challenges: [
      "Client onboarding steps vary depending on who is handling the engagement.",
      "Documents are requested and tracked through long email threads.",
      "Progress updates depend on someone remembering to send them.",
    ],
    opportunities: [
      "Create a consistent onboarding checklist and handover workflow.",
      "Request documents automatically and send polite reminders when items are pending.",
      "Schedule routine progress updates from information your team already records.",
    ],
    benefits: [
      "Clients experience the same clear process every time.",
      "Fewer internal status meetings and reminder emails are needed.",
      "More of your team's time goes to client work rather than coordination.",
    ],
    workflow: ["Engagement confirmed", "Onboarding steps created", "Document reminders sent", "Client update shared"],
  },
  {
    slug: "manufacturing-distribution",
    name: "Manufacturing & Distribution",
    icon: "Factory",
    problem:
      "Order updates, stock queries and dispatch coordination often depend on spreadsheets and phone calls.",
    help:
      "Order tracking, stock alerts and routine internal summaries can be connected to reduce manual handovers between teams.",
    benefit:
      "Fewer status calls and quicker access to everyday operational information.",
    challenges: [
      "Order and dispatch status lives in more than one spreadsheet or system.",
      "Stock queries and updates move between teams by phone and email.",
      "Daily or weekly reports take hours of copying and checking.",
    ],
    opportunities: [
      "Alert the right team when an order, stock level or dispatch status changes.",
      "Give sales and support a simple way to check current order status.",
      "Generate scheduled summaries from the records your team already keeps.",
    ],
    benefits: [
      "Staff make fewer calls to ask for status updates.",
      "Issues such as low stock or delayed dispatch are noticed sooner.",
      "Routine reports are ready without hours of manual preparation.",
    ],
    workflow: ["Order or stock changes", "Record updated automatically", "Right team alerted", "Daily summary generated"],
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    icon: "UtensilsCrossed",
    problem:
      "Booking requests, event enquiries and guest questions arrive while staff are busy on the floor.",
    help:
      "Booking confirmations, event enquiry routing and common guest replies can be automated without losing the personal touch.",
    benefit:
      "Guests get quicker answers and staff spend less time repeating routine messages.",
    challenges: [
      "Booking and event enquiries arrive through several channels during service hours.",
      "Guests ask the same questions about timings, directions, menus and policies.",
      "Group bookings and special requests need careful handovers between shifts.",
    ],
    opportunities: [
      "Acknowledge booking requests instantly and route event enquiries to the right person.",
      "Answer common guest questions and pass anything unusual to staff.",
      "Share booking details and special requests with the team before the shift.",
    ],
    benefits: [
      "Guests receive a quick response even at the busiest times.",
      "Staff have more time for people in front of them.",
      "Important requests are handed over clearly between shifts.",
    ],
    workflow: ["Guest enquiry arrives", "Request acknowledged", "Right team member notified", "Confirmed details shared"],
  },
  {
    slug: "other-businesses",
    name: "Other Growing Businesses",
    icon: "Store",
    problem:
      "Every growing business has its own mix of tools, spreadsheets and manual workarounds that worked once but now slow things down.",
    help:
      "We map the everyday tasks that use the most time, then connect the tools already in use to remove the avoidable steps.",
    benefit:
      "A tailored improvement that fits how the business actually operates, not a generic package.",
    challenges: [
      "A process that worked for a small team becomes a bottleneck as the team grows.",
      "The same information is entered into more than one place.",
      "Nobody is sure how much time a particular task really takes.",
    ],
    opportunities: [
      "Map one process end to end and find where the delays happen.",
      "Connect the existing tools so information is entered once.",
      "Start with one repetitive task, check the result and then improve the next.",
    ],
    benefits: [
      "The team spends less time on low-value coordination.",
      "Business owners get a clearer view of how work actually flows.",
      "Improvements can start small and grow without a risky overhaul.",
    ],
    workflow: ["Review the current process", "Choose one repetitive task", "Connect existing tools", "Check results and refine"],
  },
];
