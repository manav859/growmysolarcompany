import type { CTA, Stat } from "./types";

/** About page copy — transferred verbatim from About_Us_Page_Copy.docx.
 *  Note: the source used an "[Agency Name]" placeholder; replaced with the brand. */

export const aboutMeta = {
  title: "About | Grow My Solar Company",
  description:
    "A solar-focused marketing agency helping installers, EPCs, distributors, and renewable energy brands generate better leads and a predictable pipeline.",
};

export const aboutHero = {
  eyebrow: "About Us",
  title: "We Do Marketing for Solar Companies. That’s It.",
  body: [
    "We are a solar-focused marketing agency helping installers, EPCs, distributors, and renewable energy brands generate better leads and build a more predictable pipeline.",
    "We do not work across every industry. We focus on solar, so we can move faster, understand your buyers better, and build campaigns that are made for your market.",
  ],
};

export const ourStory = {
  eyebrow: "Our Story",
  title: "Built for Solar Businesses Tired of Wasted Marketing",
  lead: "Grow My Solar Company was created because too many solar companies were being let down by the same two problems.",
  problems: [
    "Generalist agencies did not understand solar.",
    "Lead vendors kept selling the same contacts to multiple installers.",
  ],
  body: [
    "We saw good solar companies spending money on ads with weak targeting, sending traffic to generic websites, and chasing leads that were never truly theirs.",
    "So we built a different kind of agency.",
  ],
  principles: [
    "One that works only with solar businesses.",
    "One that builds exclusive lead-generation systems.",
    "One that measures success by qualified enquiries, booked consultations, pipeline, and revenue.",
  ],
  closing: "Not vanity metrics.",
};

export interface ValueItem {
  title: string;
  body: string[];
}

export const whatWeBelieve = {
  eyebrow: "What We Believe",
  title: "What We Believe",
  values: [
    {
      title: "Focus Beats Guesswork",
      body: [
        "Solar is not like every other industry. Buyers compare options carefully, incentives change by market, and the sales cycle can take time.",
        "Because we focus only on solar, we bring industry knowledge into every campaign from day one.",
      ],
    },
    {
      title: "Your Leads Should Belong to You",
      body: [
        "We do not sell shared leads.",
        "We build demand for your brand, your offer, and your market. That means your sales team speaks with prospects who came to you, not a list being passed around to competitors.",
      ],
    },
    {
      title: "Honest Strategy Beats Big Promises",
      body: [
        "If we believe something will not work in your market, we will tell you clearly.",
        "Our goal is not to sell you every service. Our goal is to recommend what will actually help you get better leads and stronger growth.",
      ],
    },
    {
      title: "Build the System, Not Just the Campaign",
      body: [
        "Paid ads can bring fast leads, but your business should not depend only on ad spend or third-party lead vendors.",
        "We help you build a stronger marketing system with SEO, landing pages, content, follow-up, and conversion tracking.",
      ],
    },
  ] satisfies ValueItem[],
};

export const whoWeWorkWith = {
  eyebrow: "Who We Work With",
  title: "Solar Businesses We Help",
  intro: "We work with:",
  items: [
    "Residential solar installers",
    "Commercial solar companies",
    "EPC firms",
    "Solar distributors and dealers",
    "Battery storage companies",
    "Renewable energy brands",
  ],
  footnote: "We support solar businesses across the United States and India.",
};

export const ourApproach = {
  eyebrow: "Our Approach",
  title: "Simple Marketing. Better Solar Leads.",
  body: [
    "We start by understanding your market, offer, sales process, and current lead sources.",
    "Then we identify where your pipeline is leaking and build a focused plan to fix it.",
    "That may include SEO, paid ads, landing pages, website improvements, lead nurture, content, or reputation building.",
    "The goal is always the same: help you attract serious buyers and turn more of them into real opportunities.",
  ],
};

export const aboutNumbers = {
  eyebrow: "By the Numbers",
  title: "Momentum You Can Measure",
  // Placeholder figures per source note ("Use this section only when the
  // numbers are real."). Swap for real metrics from the CMS before launch.
  stats: [
    { value: 150, suffix: "+", label: "Solar companies served" },
    { value: 25000, suffix: "+", label: "Qualified leads generated" },
    { prefix: "$", value: 80, suffix: "M+", label: "In client pipeline created" },
    { value: 38, suffix: "%", label: "Average reduction in cost per lead" },
    { value: 12, suffix: "+", label: "Markets served across the US and India" },
  ] satisfies Stat[],
};

export const aboutCta = {
  title: "Let’s Build a Better Lead System for Your Solar Business",
  body: [
    "Book a free strategy call and we’ll review your current marketing, find the gaps, and show you what to improve first.",
  ],
  cta: { label: "Book a Free Strategy Call", href: "/contact" } as CTA,
};
