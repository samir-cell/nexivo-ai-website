/**
 * CONTACT PAGE CONTENT
 * ------------------------------------------------------------------
 * Contact details themselves live in src/config/site.ts so they stay
 * consistent in the header, footer and every page.
 *
 * This is a static website. There is no form handler and no fake
 * "message sent" message. Visitors use email, phone or LinkedIn.
 */

export const contactContent = {
  hero: {
    eyebrow: "Contact",
    headline: "Tell us what is slowing your business down.",
    copy: "You don't need to know anything about AI or automation. Just tell us what you would like to make easier.",
    smallLine: "No long forms. No obligation. Just a practical conversation.",
  },

  channels: {
    eyebrow: "Choose what suits you",
    heading: "Reach us directly.",
    intro:
      "Email is usually the easiest way to share a little context. A call works well if you would rather talk it through. LinkedIn is there if you prefer to connect professionally first.",
    emailHint: "Share a few lines about the process that takes the most time.",
    phoneHint: "Talk through your requirement with a real person.",
    linkedinHint: "Connect and send a short message when you are ready.",
    placeholderNotice:
      "Official contact details are being added. Each option above becomes an active link as soon as its detail is published.",
    placeholderLabel: "Being added",
  },

  whatToMention: {
    eyebrow: "Helpful to mention",
    heading: "You do not need a brief. A few details are enough.",
    items: [
      "The task that takes the most time or causes the most frustration.",
      "The tools your team uses today, even if they are just email and spreadsheets.",
      "What you would like to happen next when an enquiry or request comes in.",
      "Anything you have already tried, and why it did not work.",
    ],
  },

  nextSteps: {
    eyebrow: "What happens next",
    heading: "A simple, unhurried first conversation.",
    steps: [
      {
        number: "01",
        title: "You reach out",
        copy: "Send a short email, call, or connect on LinkedIn. Share as much or as little as you are comfortable with.",
      },
      {
        number: "02",
        title: "We talk it through",
        copy: "A short conversation to understand how the process works today and what you want to make easier. No technical knowledge needed.",
      },
      {
        number: "03",
        title: "You get a clear next step",
        copy: "If there is a sensible opportunity, we explain what a first project could look like. If not, we will tell you honestly.",
      },
    ],
  },

  closing: {
    heading: "Prefer to keep it simple?",
    copy: "Write one or two lines about what slows your team down. That is enough to start.",
  },
};
