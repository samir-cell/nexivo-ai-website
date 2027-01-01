/**
 * NEXIVO AI — CENTRAL SITE CONFIGURATION
 * ------------------------------------------------------------------
 * Edit this file to change contact details, navigation, the footer
 * and call-to-action labels across the whole website.
 *
 * AFTER EDITING: run `npm run build` (or `bun run build`) again.
 *
 * Contact fields start as placeholders on purpose. The website does
 * not invent business details. Replace the three bracketed values
 * below with the official details before launch. Contact links turn
 * on automatically once the values are valid.
 */

const isRealValue = (value: string): boolean => {
  const cleaned = value.trim();
  return cleaned.length > 0 && !cleaned.includes("[") && !cleaned.includes("]");
};

export const site = {
  name: "Nexivo AI",
  shortName: "Nexivo",
  domain: "nexivoai.com",
  url: "https://nexivoai.com",
  locale: "en_IN",
  language: "en-IN",
  themeColor: "#F8F9FC",
  tagline: "Practical AI automation for growing businesses.",
  description:
    "Nexivo AI helps businesses in Pune and beyond simplify everyday operations with practical AI and automation — so teams spend less time on repetitive work and more time growing the business.",

  // ---------- CONTACT DETAILS (edit here only) ----------
  contact: {
    /** Official business email. Example: "hello@nexivoai.com" */
    email: "[ADD OFFICIAL EMAIL]",
    /** Official phone number with country code. Example: "+91 98765 43210" */
    phone: "[ADD OFFICIAL PHONE]",
    /** Official LinkedIn company or founder profile URL. Example: "https://www.linkedin.com/company/nexivo-ai/" */
    linkedinUrl: "[ADD OFFICIAL LINKEDIN URL]",
  },

  // ---------- LOCATION ----------
  location: {
    city: "Pune",
    region: "Maharashtra",
    country: "India",
    countryCode: "IN",
    display: "Pune, Maharashtra, India",
    serviceArea: "Pune and beyond",
  },

  // ---------- OPTIONAL COMPANY DETAILS ----------
  // Not displayed unless you choose to add them to a page. Never publish
  // details you cannot verify.
  company: {
    legalName: "",
    foundedYear: "",
  },

  // ---------- HEADER NAVIGATION ----------
  // `hasDropdown` adds a desktop dropdown with links from that section.
  nav: [
    { label: "Services", href: "/services/", hasDropdown: false },
    { label: "Industries", href: "/sectors/", hasDropdown: true },
    { label: "How We Work", href: "/how-we-work/", hasDropdown: false },
    { label: "About", href: "/about/", hasDropdown: false },
    { label: "Contact", href: "/contact/", hasDropdown: false },
  ],

  // ---------- CALL-TO-ACTION LABELS & DESTINATIONS ----------
  // Change the words or the destination in one place. Internal paths
  // must start with "/" and end with "/".
  cta: {
    discussBusiness: { label: "Discuss Your Business", href: "/contact/" },
    exploreSolutions: { label: "Explore Solutions", href: "/services/" },
    exploreAllServices: { label: "Explore All Services", href: "/services/" },
    exploreService: { label: "Explore Service", href: "#" }, // href is built per card
    exploreSectors: { label: "Explore Solutions by Industry", href: "/sectors/" },
    seeHowWeWork: { label: "See How We Work", href: "/how-we-work/" },
    startConversation: { label: "Start a Conversation", href: "/contact/" },
    exploreServices: { label: "Explore Services", href: "/services/" },
    discussIndustry: { label: "Discuss Your Industry", href: "/contact/" },
    discussService: { label: "Discuss this service", href: "/contact/" },
    discussRequirements: { label: "Let's Discuss Your Requirements", href: "/contact/" },
    viewContactOptions: { label: "See Contact Options", href: "#contact-options" },
    aboutCta: { label: "Get to Know How We Can Help", href: "/services/" },
    backHome: { label: "Back to Homepage", href: "/" },
    emailUs: "Email Us",
    callUs: "Call Us",
    connectLinkedIn: "Connect on LinkedIn",
  },

  // ---------- FOOTER ----------
  footer: {
    description:
      "Nexivo AI helps businesses simplify everyday work with practical AI and automation. Less repetitive admin. Clearer processes. Better use of your team's time.",
    companyLinks: [
      { label: "About", href: "/about/" },
      { label: "How We Work", href: "/how-we-work/" },
      { label: "Contact", href: "/contact/" },
    ],
    credit: "Built with care in Pune.",
    copyrightText: "Nexivo AI. All rights reserved.",
  },

  // ---------- SOCIAL LINKS ----------
  // Add more social profiles here if you want them in the footer.
  social: [
    { label: "LinkedIn", hrefKey: "linkedin" as const, icon: "Linkedin" as const },
  ],
} as const;

export type SiteConfig = typeof site;

/** Derived contact links. `null` means the official detail is still a placeholder. */
export const contactLinks = {
  email: isRealValue(site.contact.email) ? `mailto:${site.contact.email.trim()}` : null,
  phone: (() => {
    if (!isRealValue(site.contact.phone)) return null;
    const digits = site.contact.phone.replace(/[^\d+]/g, "");
    return digits.replace(/\D/g, "").length >= 8 ? `tel:${digits}` : null;
  })(),
  linkedin: (() => {
    const value = site.contact.linkedinUrl.trim();
    return isRealValue(value) && /^https:\/\/(www\.)?linkedin\.com\//i.test(value) ? value : null;
  })(),
} as const;

/** True when at least one official contact link is ready to use. */
export const hasAnyContactLink =
  Boolean(contactLinks.email) || Boolean(contactLinks.phone) || Boolean(contactLinks.linkedin);

/** True when every official contact detail has been filled in. */
export const hasAllContactLinks =
  Boolean(contactLinks.email) && Boolean(contactLinks.phone) && Boolean(contactLinks.linkedin);
