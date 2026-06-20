import type { CTA } from "./types";

/** Contact page copy — transferred verbatim from Contact_Us_Page_Copy.docx.
 *  Form field definitions are data-driven so the form UI maps over them and a
 *  CMS / form provider can supply them later. */

export const contactMeta = {
  title: "Contact | Grow My Solar Company",
  description:
    "Tell us about your solar business and the leads you need. We respond within one business day with clear next steps and a free marketing audit.",
};

export const contactHero = {
  eyebrow: "Contact",
  title: "Let’s Talk About Growing Your Solar Business",
  body: [
    "Tell us what you’re working on, where you want to grow, and what kind of leads you need.",
    "We’ll review your message and get back to you within one business day with clear next steps.",
    "If it makes sense, we’ll also offer a free solar marketing audit.",
  ],
};

export type FieldType = "text" | "email" | "tel" | "select" | "textarea";

export interface FormField {
  name: string;
  label: string;
  type: FieldType;
  required: boolean;
  placeholder?: string;
  /** Options for select fields. */
  options?: string[];
  /** Layout hint: half-width on desktop where two fields share a row. */
  half?: boolean;
  autoComplete?: string;
}

export const contactForm = {
  heading: "Send Us a Message",
  subheading: "Use the form below and we’ll get back to you soon.",
  fields: [
    {
      name: "fullName",
      label: "Full Name",
      type: "text",
      required: true,
      half: true,
      autoComplete: "name",
    },
    {
      name: "company",
      label: "Company Name",
      type: "text",
      required: true,
      half: true,
      autoComplete: "organization",
    },
    {
      name: "email",
      label: "Email Address",
      type: "email",
      required: true,
      half: true,
      autoComplete: "email",
    },
    {
      name: "phone",
      label: "Phone Number",
      type: "tel",
      required: true,
      half: true,
      autoComplete: "tel",
    },
    {
      name: "market",
      label: "Country / Market",
      type: "select",
      required: false,
      half: true,
      options: ["US", "India", "Other"],
    },
    {
      name: "businessType",
      label: "Type of Business",
      type: "select",
      required: false,
      half: true,
      options: [
        "Solar Installer",
        "EPC",
        "Distributor",
        "Renewable Energy Brand",
        "Other",
      ],
    },
    {
      name: "budget",
      label: "Monthly Marketing Budget",
      type: "select",
      required: false,
      // Source marked this "Optional dropdown" without options — suggested ranges.
      options: [
        "Less than $1,000 / month",
        "$1,000 – $3,000 / month",
        "$3,000 – $7,500 / month",
        "$7,500 – $15,000 / month",
        "$15,000+ / month",
        "Not sure yet",
      ],
    },
    {
      name: "message",
      label: "How can we help?",
      type: "textarea",
      required: true,
      placeholder: "Tell us about your solar business and goals…",
    },
  ] satisfies FormField[],
  auditCheckboxLabel: "I’d like a free solar marketing audit",
  submitLabel: "Send My Message",
  successMessage:
    "Thanks! Your message has been received. We’ll get back to you within one business day.",
};

export const directContact = {
  title: "Prefer to Contact Us Directly?",
  // Placeholders from source — swap for real details / CMS before launch.
  details: [
    { label: "Email", value: "[Email]" },
    { label: "Phone / WhatsApp", value: "[Phone]" },
    { label: "Location", value: "[City]" },
    { label: "Hours", value: "[Business hours / time zones]" },
  ],
  regions: "Serving solar businesses across the US and India",
};

export const bookCall = {
  title: "Book a Call",
  heading: "Want to speak directly?",
  body: "Book a 30-minute solar growth strategy call at a time that works for you.",
  cta: { label: "Book a Strategy Call", href: "#" } as CTA,
};
