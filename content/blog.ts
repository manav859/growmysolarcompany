import type { Author, BlogCategory, BlogPost, ArticleBlock } from "./types";

/** Blog content. Placeholder posts for now — shaped to mirror the WP REST
 *  `/wp/v2/posts` shape so the listing/article components need no changes when
 *  the CMS is wired up. Featured article titles come from Home_Page_content.docx. */

export const blogMeta = {
  title: "Solar Marketing Insights | Grow My Solar Company",
  description:
    "Practical solar marketing advice on lead generation, SEO, paid ads, and conversion — written for installers, EPCs, and distributors.",
};

export const blogIndex = {
  eyebrow: "Insights",
  title: "Solar Marketing Insights",
  intro:
    "Simple, practical advice to help your solar business generate better leads and close more installs.",
};

export const blogCategories: (BlogCategory | "All")[] = [
  "All",
  "Lead Generation",
  "SEO",
  "Paid Ads",
  "Conversion",
  "Industry",
];

export const newsletter = {
  title: "Get solar marketing tips in your inbox",
  body: "One practical email a month on generating better solar leads. No spam, unsubscribe anytime.",
  placeholder: "you@solarcompany.com",
  cta: "Subscribe",
};

const author: Author = {
  name: "Priya Nair",
  role: "Head of Solar Strategy",
  bio: "Priya leads solar marketing strategy at Grow My Solar Company, helping installers and EPCs across the US and India build lead-generation systems that actually own their demand.",
  avatar: {
    src: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=160&q=80&auto=format&fit=crop",
    alt: "Priya Nair",
    width: 160,
    height: 160,
  },
};

const IMG = {
  panels:
    "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1280&q=80&auto=format&fit=crop",
  roof:
    "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1280&q=80&auto=format&fit=crop",
  field:
    "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1280&q=80&auto=format&fit=crop",
  install:
    "https://images.unsplash.com/photo-1591866036937-0a3e6b9b6f3a?w=1280&q=80&auto=format&fit=crop",
};

function body(intro: string, points: string[]): ArticleBlock[] {
  return [
    { type: "paragraph", text: intro },
    { type: "heading", level: 2, text: "Why this matters for solar companies" },
    {
      type: "paragraph",
      text: "Solar is a high-consideration purchase. Buyers compare options carefully, incentives change by market, and the sales cycle can take weeks or months. The marketing that works is the marketing built around that reality.",
    },
    { type: "list", items: points },
    {
      type: "quote",
      text: "We don’t sell shared leads. We help you build demand for your brand, so your team speaks with prospects who came to you — not a list being passed around to competitors.",
    },
    { type: "heading", level: 3, text: "What to do next" },
    {
      type: "paragraph",
      text: "Start by auditing where your pipeline is leaking today: your website, your ads, your SEO, and your follow-up. Fix the biggest gap first, then build the system around it.",
    },
    {
      type: "cta",
      label: "Get Your Free Solar Marketing Audit",
      href: "/contact",
      text: "Want us to review your current marketing and show you where leads are leaking?",
    },
  ];
}

export const posts: BlogPost[] = [
  {
    slug: "stop-wasting-money-on-shared-leads",
    title: "How Solar Companies Can Stop Wasting Money on Shared Leads",
    excerpt:
      "Shared lead vendors sell the same enquiry to multiple installers. Here’s how to build a lead system that your business actually owns.",
    category: "Lead Generation",
    readingTime: "6 min read",
    date: "2026-05-28",
    displayDate: "May 28, 2026",
    author,
    image: { src: IMG.panels, alt: "Solar panels on a sunny rooftop", width: 1280, height: 720 },
    featured: true,
    body: body(
      "If you’re buying solar leads from a vendor, you’re probably paying for an enquiry that three or four of your competitors are calling at the same time. That’s not a lead — it’s a race.",
      [
        "Shared leads convert worse because buyers are fielding multiple calls.",
        "Cost per acquisition climbs as you compete on speed, not fit.",
        "You never build brand equity — the vendor owns the demand, not you.",
        "Owning your funnel (SEO, ads, landing pages) compounds over time.",
      ]
    ),
  },
  {
    slug: "real-cost-per-solar-lead-2026",
    title: "The Real Cost Per Solar Lead in 2026",
    excerpt:
      "Cost per lead is only half the story. Here’s how to think about cost per booked consultation and cost per install instead.",
    category: "Lead Generation",
    readingTime: "7 min read",
    date: "2026-05-14",
    displayDate: "May 14, 2026",
    author,
    image: { src: IMG.field, alt: "A field of solar panels at sunrise", width: 1280, height: 720 },
    body: body(
      "Two solar companies can have the same cost per lead and wildly different results. The number that matters isn’t what you pay for a click or a form fill — it’s what you pay for a booked, qualified consultation.",
      [
        "Track cost per booked consultation, not just cost per lead.",
        "Measure lead quality and close rate by channel.",
        "Filter low-intent enquiries before they hit your sales team.",
        "Reinvest in the channels that produce real pipeline.",
      ]
    ),
  },
  {
    slug: "why-your-solar-website-isnt-generating-leads",
    title: "Why Your Solar Website Is Not Generating Leads",
    excerpt:
      "Most solar websites look fine but convert poorly. The fixes are usually structural, not cosmetic.",
    category: "Conversion",
    readingTime: "5 min read",
    date: "2026-04-30",
    displayDate: "April 30, 2026",
    author,
    image: { src: IMG.roof, alt: "Solar installer working on a roof", width: 1280, height: 720 },
    body: body(
      "Your website should do more than look good. It should explain your offer, build trust, and make it easy for prospects to take the next step. When it doesn’t, traffic leaks away quietly.",
      [
        "Unclear offer and weak headlines lose visitors in seconds.",
        "Calls to action are buried or generic.",
        "Slow, non-mobile-first pages tank conversion.",
        "No trust signals: reviews, proof points, or local relevance.",
      ]
    ),
  },
  {
    slug: "local-seo-for-solar-installers",
    title: "Local SEO for Solar Installers: A Practical Guide",
    excerpt:
      "How to rank for “solar installer near me” and own the map pack in your service area.",
    category: "SEO",
    readingTime: "8 min read",
    date: "2026-04-16",
    displayDate: "April 16, 2026",
    author,
    image: { src: IMG.panels, alt: "Close-up of solar panels", width: 1280, height: 720 },
    body: body(
      "When homeowners search for solar companies in your area, you want to be impossible to miss. Local SEO is how you get there without paying for every single click.",
      [
        "Optimize your Google Business Profile relentlessly.",
        "Build location pages for each service area.",
        "Earn local reviews and respond to every one.",
        "Target high-intent, location-based keywords.",
      ]
    ),
  },
  {
    slug: "google-ads-for-solar-cutting-wasted-spend",
    title: "Google Ads for Solar: Cutting Wasted Spend",
    excerpt:
      "Negative keywords, buyer-intent targeting, and better landing pages — where solar ad budgets leak and how to plug them.",
    category: "Paid Ads",
    readingTime: "6 min read",
    date: "2026-04-02",
    displayDate: "April 2, 2026",
    author,
    image: { src: IMG.field, alt: "Solar panels against a blue sky", width: 1280, height: 720 },
    body: body(
      "Paid ads can bring leads quickly — but only when the targeting, message, and landing page are right. Most solar accounts waste a big share of spend on clicks that were never going to convert.",
      [
        "Aggressive negative keyword lists stop irrelevant clicks.",
        "Buyer-intent targeting beats broad reach.",
        "Every campaign needs a dedicated landing page.",
        "Track lead quality, not just conversions.",
      ]
    ),
  },
  {
    slug: "landing-pages-that-book-solar-consultations",
    title: "Landing Pages That Book Solar Consultations",
    excerpt:
      "One page, one action. How focused solar landing pages turn ad clicks into booked calls.",
    category: "Conversion",
    readingTime: "5 min read",
    date: "2026-03-19",
    displayDate: "March 19, 2026",
    author,
    image: { src: IMG.roof, alt: "Technician installing solar panels", width: 1280, height: 720 },
    body: body(
      "Most ad campaigns fail because traffic is sent to a weak or generic page. A landing page built for one clear action will out-convert your homepage every time.",
      [
        "Lead with a clear headline and a single offer.",
        "Keep the form short and the next step obvious.",
        "Add trust-building proof above the fold.",
        "Test headlines and offers continuously.",
      ]
    ),
  },
  {
    slug: "solar-buyer-behavior-2026",
    title: "Solar Buyer Behavior: What the Data Shows in 2026",
    excerpt:
      "Solar buyers research for weeks before they enquire. Here’s how to stay in front of them the whole way.",
    category: "Industry",
    readingTime: "7 min read",
    date: "2026-03-05",
    displayDate: "March 5, 2026",
    author,
    image: { src: IMG.panels, alt: "Rows of solar panels", width: 1280, height: 720 },
    body: body(
      "Solar is rarely an instant decision. Buyers compare options, check incentives, read reviews, and revisit your site multiple times before they ever pick up the phone.",
      [
        "Expect long, non-linear buying journeys.",
        "Retargeting and nurture keep you top of mind.",
        "Education content shortens the path to a quote.",
        "Local trust signals tip the final decision.",
      ]
    ),
  },
  {
    slug: "meta-ads-vs-google-ads-for-solar",
    title: "Meta Ads vs Google Ads for Solar Leads",
    excerpt:
      "Demand capture vs demand generation — how to split budget between Google and Meta for solar.",
    category: "Paid Ads",
    readingTime: "6 min read",
    date: "2026-02-19",
    displayDate: "February 19, 2026",
    author,
    image: { src: IMG.field, alt: "Solar farm aerial view", width: 1280, height: 720 },
    body: body(
      "Google captures people already searching for solar. Meta creates demand among people who haven’t started looking yet. The best solar accounts use both — deliberately.",
      [
        "Use Google for high-intent search capture.",
        "Use Meta for awareness and retargeting.",
        "Match the offer to the buyer’s stage.",
        "Measure blended cost per booked consultation.",
      ]
    ),
  },
  {
    slug: "seo-topics-every-solar-site-needs",
    title: "Content That Ranks: SEO Topics Every Solar Site Needs",
    excerpt:
      "The buyer questions your content should answer to rank and earn trust before the sales call.",
    category: "SEO",
    readingTime: "6 min read",
    date: "2026-02-05",
    displayDate: "February 5, 2026",
    author,
    image: { src: IMG.roof, alt: "Solar panels installed on a home", width: 1280, height: 720 },
    body: body(
      "Solar buyers have questions long before they’re ready to buy: pricing, savings, incentives, timelines, warranties, financing. Content that answers them ranks — and builds trust.",
      [
        "Cover pricing and savings transparently.",
        "Explain incentives and rebates by market.",
        "Document installation timelines and warranties.",
        "Build FAQ and buyer-guide content for SEO.",
      ]
    ),
  },
];

export const featuredPost = posts.find((p) => p.featured) ?? posts[0];
export const homeFeaturedSlugs = [
  "stop-wasting-money-on-shared-leads",
  "real-cost-per-solar-lead-2026",
  "why-your-solar-website-isnt-generating-leads",
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function relatedPosts(slug: string, count = 3): BlogPost[] {
  const current = getPost(slug);
  if (!current) return posts.slice(0, count);
  return posts
    .filter((p) => p.slug !== slug)
    .sort((a, b) => (a.category === current.category ? -1 : 0) - (b.category === current.category ? -1 : 0))
    .slice(0, count);
}
