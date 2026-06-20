import type { CTA, FeatureBlock, ProcessStep, Service } from "./types";

/** Services page copy — transferred verbatim from Our_Services_Page_Copy.docx.
 *  Short descriptions are the home services-grid copy from Home_Page_content.docx. */

export const servicesMeta = {
  title: "Solar Marketing Services | Grow My Solar Company",
  description:
    "SEO, paid ads, landing pages, websites, content, lead nurture, social, and reputation management — built only for the solar industry.",
};

export const servicesHero = {
  eyebrow: "Our Services",
  title: "Solar Marketing Services Built to Generate Better Leads",
  body: [
    "We help solar companies attract qualified enquiries, improve conversions, and build a more predictable sales pipeline.",
    "From SEO and paid ads to landing pages, websites, content, and lead nurture, our services are built only for the solar industry.",
  ],
  cta: { label: "Get Your Free Solar Marketing Audit", href: "/contact" } as CTA,
};

export const servicesIntro = {
  eyebrow: "Complete Marketing Systems",
  title: "Everything Your Solar Business Needs to Grow",
  body: [
    "Solar buyers do not convert from one click alone.",
    "They search, compare, ask questions, check reviews, visit your website, and often take time before booking a consultation.",
    "That is why we build complete marketing systems, not disconnected campaigns.",
    "You can start with one service or let us build the full lead-generation engine for your solar business.",
  ],
};

export const services: Service[] = [
  {
    slug: "solar-seo",
    icon: "search",
    name: "SEO",
    shortDescription:
      "Show up when buyers search for solar companies in your area. We help you rank for high-intent keywords and reduce your dependence on paid leads.",
    title: "Get Found by People Searching for Solar",
    body: [
      "When homeowners or businesses search for solar companies in your area, your business should be easy to find.",
      "Our solar SEO service helps you rank for high-intent searches like “solar installer near me,” “solar company in [city],” and “commercial solar installation.”",
      "We focus on traffic that can turn into real enquiries, not just rankings.",
    ],
    included: [
      "Solar keyword research",
      "Local SEO",
      "Google Business Profile optimization",
      "On-page SEO",
      "Location page strategy",
      "SEO content planning",
      "Technical SEO recommendations",
    ],
    bestFor:
      "Solar companies that want long-term lead generation without depending only on paid ads.",
    cta: { label: "Improve My Solar SEO", href: "/contact" },
  },
  {
    slug: "paid-ads",
    icon: "target",
    name: "Paid Ads",
    shortDescription:
      "We run Google and Meta campaigns built around real solar buyer intent, with targeting that filters out low-quality enquiries.",
    title: "Turn Ad Spend Into Qualified Solar Enquiries",
    body: [
      "Paid ads can bring leads quickly, but only when the targeting, message, and landing page are right.",
      "We build Google and Meta ad campaigns for solar companies using buyer-intent targeting, clear offers, and filters that reduce low-quality enquiries.",
      "The goal is simple: fewer wasted clicks and more serious prospects.",
    ],
    included: [
      "Google Search campaigns",
      "Meta ads for Facebook and Instagram",
      "Solar-specific audience targeting",
      "Negative keyword management",
      "Ad copywriting",
      "Campaign landing pages",
      "Lead quality tracking",
    ],
    bestFor:
      "Solar businesses that want faster lead flow and better control over cost per lead.",
    cta: { label: "Launch Better Solar Ads", href: "/contact" },
  },
  {
    slug: "website-design",
    icon: "layout",
    name: "Website Design",
    shortDescription:
      "We build fast, mobile-friendly solar websites that explain your offer clearly and turn visitors into leads.",
    title: "Build a Website That Converts Visitors Into Leads",
    body: [
      "Your website should do more than look good. It should explain your offer, build trust, and make it easy for prospects to take action.",
      "We create fast, mobile-friendly solar websites designed around lead generation.",
      "Every page is built to support your sales process and help visitors move from interest to enquiry.",
    ],
    included: [
      "Solar website design",
      "Mobile-first page layouts",
      "Clear service and location pages",
      "Lead-focused calls to action",
      "Trust sections and proof points",
      "SEO-friendly structure",
      "Speed and performance recommendations",
    ],
    bestFor:
      "Solar companies with outdated websites, low conversions, or unclear messaging.",
    cta: { label: "Build My Solar Website", href: "/contact" },
  },
  {
    slug: "landing-pages",
    icon: "file",
    name: "Landing Pages",
    shortDescription:
      "Campaign-specific pages designed to convert clicks into booked consultations.",
    title: "Convert More Clicks Into Booked Consultations",
    body: [
      "Most ad campaigns fail because the traffic is sent to a weak or generic page.",
      "We build solar landing pages designed for one clear action, such as booking a consultation, requesting a quote, or claiming a free audit.",
      "These pages help improve conversion rates and make your marketing budget work harder.",
    ],
    included: [
      "Campaign-specific landing pages",
      "Clear headline and offer positioning",
      "Lead capture forms",
      "Trust-building sections",
      "Mobile-first design direction",
      "A/B testing recommendations",
      "Conversion rate improvements",
    ],
    bestFor:
      "Solar companies running paid ads or campaigns that need stronger conversion rates.",
    cta: { label: "Improve My Landing Pages", href: "/contact" },
  },
  {
    slug: "lead-nurture",
    icon: "mail",
    name: "Lead Nurture",
    shortDescription:
      "Email and SMS follow-up systems that keep prospects engaged through the full solar buying journey.",
    title: "Keep Solar Leads Warm Until They Are Ready to Buy",
    body: [
      "Solar is not always an instant decision. Many prospects need follow-up, education, reminders, and trust before they move forward.",
      "We help you create email, SMS, and CRM follow-up systems that keep your brand in front of leads after they enquire.",
      "This helps reduce lead drop-off and improves close rates.",
    ],
    included: [
      "Email nurture sequences",
      "SMS follow-up flows",
      "CRM workflow planning",
      "Lead segmentation",
      "Re-engagement campaigns",
      "Retargeting recommendations",
      "Sales follow-up messaging",
    ],
    bestFor:
      "Solar companies that generate leads but lose too many before consultation or closing.",
    cta: { label: "Fix My Follow-Up System", href: "/contact" },
  },
  {
    slug: "content-marketing",
    icon: "edit",
    name: "Content Marketing",
    shortDescription:
      "Helpful blogs, guides, and resources that build trust, improve SEO, and educate buyers before they speak to your team.",
    title: "Educate Buyers and Build Long-Term Trust",
    body: [
      "Solar buyers have questions before they make a decision.",
      "They want to understand pricing, savings, incentives, installation timelines, warranties, financing, and whether solar is right for them.",
      "We create helpful content that answers those questions, builds authority, and supports SEO growth.",
    ],
    included: [
      "SEO blog writing",
      "Buyer guides",
      "Service page content",
      "Incentive and rebate explainers",
      "Case study content",
      "FAQ content",
      "Content strategy",
    ],
    bestFor:
      "Solar businesses that want to build authority, rank on Google, and educate buyers before sales calls.",
    cta: { label: "Build My Content Strategy", href: "/contact" },
  },
  {
    slug: "social-media",
    icon: "share",
    name: "Social Media Marketing",
    shortDescription:
      "Clear, consistent content that builds awareness, educates your market, and keeps your solar brand visible.",
    title: "Build a Solar Brand Buyers Recognize and Trust",
    body: [
      "Social media helps your solar company stay visible, educate your audience, and build trust before prospects are ready to enquire.",
      "We create content that explains solar clearly, highlights your work, answers buyer questions, and supports your overall lead-generation strategy.",
    ],
    included: [
      "Social media strategy",
      "Monthly content planning",
      "Facebook and Instagram content",
      "LinkedIn content",
      "Short-form video ideas",
      "Educational post copy",
      "Campaign support content",
    ],
    bestFor:
      "Solar companies that want stronger brand visibility and more consistent communication with their market.",
    cta: { label: "Grow My Solar Brand", href: "/contact" },
  },
  {
    slug: "reputation",
    icon: "star",
    name: "Reputation Management",
    shortDescription:
      "Review generation and trust-building systems that help more prospects choose you with confidence.",
    title: "Turn Trust Into More Solar Sales",
    body: [
      "In solar, buyers compare companies carefully. Reviews, testimonials, and online reputation can decide who gets the call.",
      "We help you build a stronger reputation by encouraging reviews, improving trust signals, and making your credibility easier to see across your marketing.",
    ],
    included: [
      "Review generation strategy",
      "Review request messaging",
      "Testimonial planning",
      "Reputation monitoring recommendations",
      "Website trust section improvements",
      "Google Business Profile review support",
      "Social proof placement",
    ],
    bestFor:
      "Solar companies that want to increase trust, improve close rates, and stand out in competitive markets.",
    cta: { label: "Build More Trust", href: "/contact" },
  },
];

export const ourProcess = {
  eyebrow: "Our Process",
  title: "How We Work",
  steps: [
    {
      step: "01",
      title: "Audit",
      body: "We review your current website, ads, SEO, lead sources, and sales process to find where your pipeline is leaking.",
    },
    {
      step: "02",
      title: "Strategy",
      body: "We create a focused plan based on your market, goals, budget, and growth stage.",
    },
    {
      step: "03",
      title: "Build",
      body: "We create the campaigns, pages, content, and systems needed to generate and manage better leads.",
    },
    {
      step: "04",
      title: "Optimize",
      body: "We track performance, improve what is working, and reduce wasted spend over time.",
    },
  ] satisfies ProcessStep[],
};

export const whyServicesBetter = {
  eyebrow: "Why It Works",
  title: "Why Our Services Work Better for Solar",
  blocks: [
    {
      icon: "users",
      title: "We Understand Solar Buyer Behavior",
      body: "Solar is a high-consideration purchase. Buyers need education, trust, and clear reasons to take the next step.",
    },
    {
      icon: "target",
      title: "We Focus on Lead Quality",
      body: "More leads are not always better. We care about serious enquiries that can turn into booked consultations and revenue.",
    },
    {
      icon: "build",
      title: "We Build Systems, Not One-Off Campaigns",
      body: "SEO, ads, landing pages, content, follow-up, and reputation all work better when they support each other.",
    },
    {
      icon: "shield",
      title: "We Do Not Sell Shared Leads",
      body: "We help you build your own lead-generation system, so your business owns the demand.",
    },
  ] satisfies FeatureBlock[],
};

export const servicesFinalCta = {
  title: "Not Sure Which Service You Need First?",
  body: [
    "Start with a free solar marketing audit.",
    "We’ll review your current marketing, show you where leads are being lost, and recommend the services that can make the biggest difference first.",
  ],
  cta: { label: "Get My Free Solar Marketing Audit", href: "/contact" } as CTA,
  supportingLine:
    "No pressure. No obligation. Just a clear plan for better solar leads.",
};
