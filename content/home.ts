import type { CTA, FeatureBlock } from "./types";

/** Home page copy — transferred verbatim from Home_Page_content.docx. */

export const homeMeta = {
  title: "Solar Marketing Agency for Exclusive Solar Leads",
  description:
    "Get exclusive solar leads with a solar-only marketing agency. SEO, paid ads, landing pages, and automation built to help solar companies grow.",
};

export const homeHero = {
  eyebrow: "Solar-Only Marketing Agency",
  title: "A Solar Marketing Agency Built to Generate Better Leads",
  body: [
    "We help solar companies generate high-intent leads that are built for your business, not shared with five other installers.",
    "As a solar-only marketing agency, we create simple, focused campaigns that bring in qualified homeowners and businesses ready to talk.",
  ],
  primaryCta: { label: "Get Your Free Solar Marketing Audit", href: "/contact" } as CTA,
  secondaryCta: { label: "See How It Works", href: "/services" } as CTA,
  trustLine:
    "Trusted by solar installers, EPCs, and distributors across the US and India.",
};

export const trustBar: string[] = [
  "100% Solar-Focused",
  "Exclusive Leads Only",
  "Qualified Lead Generation",
  "US + India Market Experience",
  "Reporting Built Around Revenue",
];

export const homeServices = {
  eyebrow: "What We Do",
  title: "Solar Marketing Built to Bring You Better Leads",
  intro:
    "Everything we do is designed around one goal: helping your solar business get more qualified enquiries and turn them into installs.",
  cta: { label: "Explore All Services", href: "/services" } as CTA,
};

export const whyChooseUs = {
  eyebrow: "Why Choose Us",
  title: "Why Solar Companies Work With Us",
  intro:
    "Most agencies need months to understand solar. We already know the market, the buyer journey, and the lead quality problems that slow solar companies down.",
  blocks: [
    {
      icon: "target",
      title: "We Only Work With Solar Companies",
      body: "We understand solar search behavior, seasonal demand, incentives, long sales cycles, and what buyers need before they request a quote.",
    },
    {
      icon: "shield",
      title: "Your Leads Stay Yours",
      body: "We do not sell shared leads. We build demand for your brand, so your team speaks with prospects who are not being chased by multiple competitors.",
    },
    {
      icon: "trending-up",
      title: "We Focus on Revenue, Not Vanity Metrics",
      body: "Clicks and impressions are not enough. We look at lead quality, close rates, cost per lead, booked consultations, and real pipeline growth.",
    },
    {
      icon: "compass",
      title: "We Build for Long Sales Cycles",
      body: "Solar buyers often take time to decide. Our campaigns, retargeting, and nurture systems help you stay in front of them until they are ready.",
    },
  ] satisfies FeatureBlock[],
  cta: { label: "Book a Free Strategy Call", href: "/contact" } as CTA,
};

export const results = {
  eyebrow: "Results",
  title: "Built for Real Solar Growth",
  intro:
    "Every market is different, but the goal stays the same: better leads, lower waste, and a pipeline your team can actually manage.",
  audiences: [
    {
      title: "Residential Solar Installers",
      body: "We help installers move away from shared lead vendors by building their own lead-generation system with SEO, paid ads, and landing pages.",
    },
    {
      title: "Commercial Solar & EPC Companies",
      body: "We help commercial solar businesses build visibility, educate decision-makers, and generate more qualified project enquiries.",
    },
    {
      title: "Solar Distributors & Dealers",
      body: "We help filter out low-intent enquiries and focus campaigns on prospects who are more likely to book a site visit or request a serious quote.",
    },
  ],
  cta: { label: "See How It Works", href: "/services" } as CTA,
};

export const blogPreview = {
  eyebrow: "Insights",
  title: "Solar Marketing Insights",
  intro:
    "Simple, practical advice to help your solar business generate better leads and close more installs.",
  cta: { label: "Read the Blog", href: "/blog" } as CTA,
};

export const finalCta = {
  title: "Ready for a More Predictable Solar Pipeline?",
  body: [
    "Get a free solar marketing audit. We will review your current online presence, show you where leads are leaking, and give you a clear plan to improve.",
    "No pressure. No long pitch. Just practical next steps.",
  ],
  cta: { label: "Claim My Free Audit", href: "/contact" } as CTA,
};

export const homeFaqSection = {
  eyebrow: "FAQ",
  title: "Solar Marketing, Answered",
  intro:
    "The questions solar companies ask us most before getting started.",
  cta: { label: "Still Have Questions? Talk to Us", href: "/contact" } as CTA,
};
