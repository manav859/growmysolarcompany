import type { CTA, NavItem } from "./types";

/**
 * Global site chrome content: brand, navigation, footer, contact placeholders.
 * Served from the WP REST route /gmsc/v1/site-settings (with seed fallback).
 */

export const site = {
  name: "Grow My Solar Company",
  /** Short tagline used in the footer. */
  tagline: "Solar-only marketing that generates exclusive leads.",
  regions: "Serving solar businesses across the US and India",
  logos: {
    light: { src: "/logo-light.png", alt: "Grow My Solar Company", width: 1500, height: 500 },
    dark: { src: "/logo-dark.png", alt: "Grow My Solar Company", width: 1500, height: 500 },
    mark: { src: "/logo-mark.png", alt: "Grow My Solar Company", width: 500, height: 500 },
  },
} as const;

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const headerCta: CTA = {
  label: "Get Your Free Solar Marketing Audit",
  href: "/contact",
};

export const contactInfo = {
  // Only real values — empty fields are omitted everywhere they render, and must
  // not be reintroduced as fallbacks when WP has them empty. (email + instagram only)
  email: "hello@growmysolarcompany.com",
  phone: "",
  location: "",
  hours: "",
  regions: "Serving solar businesses across the US and India",
};

export const socialLinks: { label: string; href: string; icon: "facebook" | "instagram" | "linkedin" | "youtube" }[] = [
  // Only platforms with a real URL. Add others here when they have live links.
  { label: "Instagram", href: "https://www.instagram.com/growmysolarcompany", icon: "instagram" },
];

export const footer = {
  columns: [
    {
      title: "Company",
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Services", href: "/services" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Solar SEO", href: "/services#solar-seo" },
        { label: "Paid Ads", href: "/services#paid-ads" },
        { label: "Website Design", href: "/services#website-design" },
        { label: "Landing Pages", href: "/services#landing-pages" },
        { label: "Lead Nurture", href: "/services#lead-nurture" },
        { label: "Content Marketing", href: "/services#content-marketing" },
      ],
    },
  ],
  copyright: `© ${new Date().getFullYear()} Grow My Solar Company. All rights reserved.`,
  // Only links with a real URL. Empty -> the legal row is omitted entirely.
  legal: [] as { label: string; href: string }[],
} as const;
