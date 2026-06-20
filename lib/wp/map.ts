/**
 * Map raw WP responses -> the app content shapes (content/types.ts).
 * Field-group transforms (mapHomeFields, mapGlobalOptions, mapService, ...) are
 * source-agnostic; REST-specific wrapper handling lives in the REST normalizers
 * at the bottom of this file. Everything is defensive: missing fields collapse
 * to undefined/[], and the data layer overlays these onto seed via mergeDefaults().
 */
import type {
  ArticleBlock,
  Author,
  BlogCategory,
  BlogPost,
  CTA,
  FAQ,
  FeatureBlock,
  ImageRef,
  Service,
  Stat,
} from "@/content/types";

/* ---------------- helpers ---------------- */

export function stripHtml(html?: string | null): string {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

/** Split a textarea/HTML field into paragraphs. */
export function toParagraphs(text?: string | null): string[] {
  if (!text) return [];
  const cleaned = text.includes("<") ? text.replace(/<\/p>/gi, "\n\n").replace(/<[^>]*>/g, "") : text;
  return cleaned
    .split(/\n{2,}|\r\n\r\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

type RepeaterRow = { item?: string | null } | null;
export function toStringList(rows?: RepeaterRow[] | null): string[] {
  if (!Array.isArray(rows)) return [];
  return rows.map((r) => r?.item?.trim() ?? "").filter(Boolean);
}

interface MediaNode {
  node?: {
    sourceUrl?: string | null;
    altText?: string | null;
    mediaDetails?: { width?: number | null; height?: number | null } | null;
  } | null;
}
export function toImage(media?: MediaNode | null, fallbackAlt = ""): ImageRef | undefined {
  const node = media?.node;
  if (!node?.sourceUrl) return undefined;
  return {
    src: node.sourceUrl,
    alt: node.altText || fallbackAlt,
    width: node.mediaDetails?.width ?? 1280,
    height: node.mediaDetails?.height ?? 720,
  };
}

export function cta(label?: string | null, href?: string | null, fallback?: CTA): CTA | undefined {
  if (!label && !href) return fallback;
  return { label: label ?? fallback?.label ?? "", href: href ?? fallback?.href ?? "#" };
}

function readingTime(explicit?: string | null, text?: string | null): string {
  if (explicit?.trim()) return explicit.trim();
  const words = stripHtml(text).split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 200));
  return `${mins} min read`;
}

function displayDate(iso?: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

const CATEGORY_FALLBACK: BlogCategory = "Industry";
const KNOWN_CATEGORIES: BlogCategory[] = ["Lead Generation", "SEO", "Paid Ads", "Conversion", "Industry"];
function toCategory(name?: string | null): BlogCategory {
  const match = KNOWN_CATEGORIES.find((c) => c.toLowerCase() === (name ?? "").toLowerCase());
  return match ?? CATEGORY_FALLBACK;
}

/* ---------------- services ---------------- */

interface RawService {
  slug?: string | null;
  title?: string | null;
  serviceFields?: {
    icon?: string | null;
    shortDescription?: string | null;
    headline?: string | null;
    body?: string | null;
    included?: RepeaterRow[] | null;
    bestFor?: string | null;
    ctaLabel?: string | null;
    ctaHref?: string | null;
  } | null;
}

export function mapService(raw: RawService): Service {
  const f = raw.serviceFields ?? {};
  return {
    slug: raw.slug ?? "",
    icon: (f.icon as Service["icon"]) || "target",
    name: raw.title ?? "",
    shortDescription: f.shortDescription ?? "",
    title: f.headline ?? raw.title ?? "",
    body: toParagraphs(f.body),
    included: toStringList(f.included),
    bestFor: f.bestFor ?? "",
    cta: cta(f.ctaLabel, f.ctaHref, { label: "Get Your Free Solar Marketing Audit", href: "/contact" })!,
  };
}

export function mapServices(nodes?: RawService[] | null): Service[] {
  return (nodes ?? []).map(mapService).filter((s) => s.slug);
}

/* ---------------- faqs ---------------- */

interface RawFaq {
  title?: string | null;
  faqFields?: { answer?: string | null; scope?: string | null } | null;
}
export function mapFaqs(nodes?: RawFaq[] | null): (FAQ & { scope: string })[] {
  return (nodes ?? []).map((n) => ({
    question: n.title ?? "",
    answer: n.faqFields?.answer ?? "",
    scope: (n.faqFields?.scope ?? "all").toLowerCase(),
  }));
}

/* ---------------- posts ---------------- */

interface RawPostCard {
  slug?: string | null;
  title?: string | null;
  excerpt?: string | null;
  date?: string | null;
  readingTime?: { readingTime?: string | null } | null;
  postFields?: { readingTime?: string | null } | null;
  categories?: { nodes?: { name?: string | null; slug?: string | null }[] | null } | null;
  featuredImage?: MediaNode | null;
}

const FALLBACK_IMG: ImageRef = {
  src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1280&q=80&auto=format&fit=crop",
  alt: "Solar panels",
  width: 1280,
  height: 720,
};

const FALLBACK_AUTHOR: Author = {
  name: "Grow My Solar Company",
  role: "Solar Marketing Team",
  bio: "Solar-only marketing strategy for installers, EPCs, and distributors across the US and India.",
  avatar: {
    src: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=160&q=80&auto=format&fit=crop",
    alt: "Author",
    width: 160,
    height: 160,
  },
};

function basePost(raw: RawPostCard): Omit<BlogPost, "body"> {
  const catNode = raw.categories?.nodes?.[0];
  return {
    slug: raw.slug ?? "",
    title: stripHtml(raw.title) || (raw.title ?? ""),
    excerpt: stripHtml(raw.excerpt),
    category: toCategory(catNode?.name),
    readingTime: readingTime(raw.readingTime?.readingTime ?? raw.postFields?.readingTime),
    date: raw.date ?? "",
    displayDate: displayDate(raw.date),
    author: FALLBACK_AUTHOR,
    image: toImage(raw.featuredImage, stripHtml(raw.title)) ?? FALLBACK_IMG,
  };
}

export function mapPostCard(raw: RawPostCard): BlogPost {
  return { ...basePost(raw), body: [] };
}

export function mapPostCards(nodes?: RawPostCard[] | null): BlogPost[] {
  return (nodes ?? []).map(mapPostCard).filter((p) => p.slug);
}

interface RawPostFull extends RawPostCard {
  content?: string | null;
  author?: {
    node?: {
      name?: string | null;
      description?: string | null;
      avatar?: { url?: string | null } | null;
      authorFields?: { role?: string | null } | null;
    } | null;
  } | null;
}

export function mapPostFull(raw: RawPostFull): BlogPost {
  const a = raw.author?.node;
  const author: Author = a
    ? {
        name: a.name ?? FALLBACK_AUTHOR.name,
        role: a.authorFields?.role ?? FALLBACK_AUTHOR.role,
        bio: stripHtml(a.description) || FALLBACK_AUTHOR.bio,
        avatar: a.avatar?.url
          ? { src: a.avatar.url, alt: a.name ?? "Author", width: 160, height: 160 }
          : FALLBACK_AUTHOR.avatar,
      }
    : FALLBACK_AUTHOR;

  const body: ArticleBlock[] = raw.content
    ? [{ type: "html", html: raw.content }]
    : [];

  return { ...basePost(raw), readingTime: readingTime(raw.postFields?.readingTime, raw.content), author, body };
}

/* ---------------- global options ---------------- */

interface RawOptions {
  brandName?: string | null;
  tagline?: string | null;
  regions?: string | null;
  logoLight?: MediaNode | null;
  logoDark?: MediaNode | null;
  logoMark?: MediaNode | null;
  headerCtaLabel?: string | null;
  headerCtaHref?: string | null;
  primaryNav?: { label?: string | null; href?: string | null }[] | null;
  footerColumns?: { title?: string | null; links?: { label?: string | null; href?: string | null }[] | null }[] | null;
  contactEmail?: string | null;
  contactPhone?: string | null;
  contactLocation?: string | null;
  contactHours?: string | null;
  socialLinks?: { platform?: string | null; href?: string | null }[] | null;
  copyright?: string | null;
  legalLinks?: { label?: string | null; href?: string | null }[] | null;
}

const SOCIAL_ICONS = ["facebook", "instagram", "linkedin", "youtube"] as const;
type SocialIcon = (typeof SOCIAL_ICONS)[number];

export function mapGlobalOptions(raw?: RawOptions | null) {
  if (!raw) return undefined;
  const nav = (raw.primaryNav ?? [])
    .map((n) => ({ label: n.label ?? "", href: n.href ?? "#" }))
    .filter((n) => n.label);
  const footerColumns = (raw.footerColumns ?? []).map((c) => ({
    title: c.title ?? "",
    links: (c.links ?? []).map((l) => ({ label: l.label ?? "", href: l.href ?? "#" })),
  }));
  const social = (raw.socialLinks ?? [])
    .map((s) => {
      const icon = (s.platform ?? "").toLowerCase() as SocialIcon;
      return SOCIAL_ICONS.includes(icon) ? { label: s.platform ?? "", href: s.href ?? "#", icon } : null;
    })
    .filter(Boolean);

  return {
    brandName: raw.brandName ?? undefined,
    tagline: raw.tagline ?? undefined,
    regions: raw.regions ?? undefined,
    logos: {
      light: toImage(raw.logoLight),
      dark: toImage(raw.logoDark),
      mark: toImage(raw.logoMark),
    },
    headerCta: cta(raw.headerCtaLabel, raw.headerCtaHref),
    primaryNav: nav.length ? nav : undefined,
    footerColumns: footerColumns.length ? footerColumns : undefined,
    contactInfo: {
      email: raw.contactEmail ?? undefined,
      phone: raw.contactPhone ?? undefined,
      location: raw.contactLocation ?? undefined,
      hours: raw.contactHours ?? undefined,
    },
    social: social.length ? social : undefined,
    copyright: raw.copyright ?? undefined,
    legal: (raw.legalLinks ?? []).map((l) => ({ label: l.label ?? "", href: l.href ?? "#" })),
  };
}

/* ---------------- page content transforms ---------------- */
/* Each returns a partial shaped like the seed grouping; mergeDefaults overlays. */

function blocks(rows?: { icon?: string | null; title?: string | null; body?: string | null }[] | null): FeatureBlock[] | undefined {
  if (!rows?.length) return undefined;
  return rows.map((b) => ({ icon: (b.icon as FeatureBlock["icon"]) || undefined, title: b.title ?? "", body: b.body ?? "" }));
}

export function mapHomeFields(f: Record<string, any> | null | undefined) {
  if (!f) return {};
  return {
    meta: { title: f.metaTitle, description: f.metaDescription },
    hero: {
      eyebrow: f.heroEyebrow,
      title: f.heroTitle,
      body: toParagraphs(f.heroBody),
      primaryCta: cta(f.heroPrimaryCtaLabel, f.heroPrimaryCtaHref),
      secondaryCta: cta(f.heroSecondaryCtaLabel, f.heroSecondaryCtaHref),
      trustLine: f.heroTrustLine,
    },
    trustBar: toStringList(f.trustBar),
    homeServices: {
      eyebrow: f.servicesEyebrow,
      title: f.servicesTitle,
      intro: f.servicesIntro,
      cta: cta(f.servicesCtaLabel, f.servicesCtaHref),
    },
    whyChooseUs: {
      eyebrow: f.whyEyebrow,
      title: f.whyTitle,
      intro: f.whyIntro,
      blocks: blocks(f.whyBlocks),
      cta: cta(f.whyCtaLabel, f.whyCtaHref),
    },
    results: {
      eyebrow: f.resultsEyebrow,
      title: f.resultsTitle,
      intro: f.resultsIntro,
      audiences: f.resultsAudiences?.length
        ? f.resultsAudiences.map((a: any) => ({ title: a.title ?? "", body: a.body ?? "" }))
        : undefined,
      cta: cta(f.resultsCtaLabel, f.resultsCtaHref),
    },
    blogPreview: {
      eyebrow: f.blogEyebrow,
      title: f.blogTitle,
      intro: f.blogIntro,
      cta: cta(f.blogCtaLabel, f.blogCtaHref),
    },
    featuredPostSlugs: toSlugList(f.featuredPostSlugs),
    finalCta: {
      title: f.finalCtaTitle,
      body: toParagraphs(f.finalCtaBody),
      cta: cta(f.finalCtaLabel, f.finalCtaHref),
    },
    homeFaqSection: {
      eyebrow: f.faqEyebrow,
      title: f.faqTitle,
      intro: f.faqIntro,
      cta: cta(f.faqCtaLabel, f.faqCtaHref),
    },
  };
}

export function mapAboutFields(f: Record<string, any> | null | undefined) {
  if (!f) return {};
  return {
    meta: { title: f.metaTitle, description: f.metaDescription },
    hero: { eyebrow: f.heroEyebrow, title: f.heroTitle, body: toParagraphs(f.heroBody) },
    ourStory: {
      eyebrow: f.storyEyebrow,
      title: f.storyTitle,
      lead: f.storyLead,
      problems: toStringList(f.storyProblems),
      body: toParagraphs(f.storyBody),
      principles: toStringList(f.storyPrinciples),
      closing: f.storyClosing,
    },
    whatWeBelieve: {
      eyebrow: f.believeEyebrow,
      title: f.believeTitle,
      values: f.believeValues?.length
        ? f.believeValues.map((v: any) => ({ title: v.title ?? "", body: toParagraphs(v.body) }))
        : undefined,
    },
    whoWeWorkWith: {
      eyebrow: f.whoEyebrow,
      title: f.whoTitle,
      intro: f.whoIntro,
      items: toStringList(f.whoItems),
      footnote: f.whoFootnote,
    },
    ourApproach: { eyebrow: f.approachEyebrow, title: f.approachTitle, body: toParagraphs(f.approachBody) },
    aboutNumbers: {
      eyebrow: f.numbersEyebrow,
      title: f.numbersTitle,
      stats: f.numbersStats?.length
        ? f.numbersStats.map(
            (s: any): Stat => ({
              prefix: s.prefix || undefined,
              value: Number(s.value) || 0,
              suffix: s.suffix || undefined,
              label: s.label ?? "",
            }),
          )
        : undefined,
    },
    aboutCta: { title: f.ctaTitle, body: toParagraphs(f.ctaBody), cta: cta(f.ctaLabel, f.ctaHref) },
  };
}

export function mapServicesFields(f: Record<string, any> | null | undefined) {
  if (!f) return {};
  return {
    meta: { title: f.metaTitle, description: f.metaDescription },
    hero: { eyebrow: f.heroEyebrow, title: f.heroTitle, body: toParagraphs(f.heroBody), cta: cta(f.heroCtaLabel, f.heroCtaHref) },
    intro: { eyebrow: f.introEyebrow, title: f.introTitle, body: toParagraphs(f.introBody) },
    ourProcess: {
      eyebrow: f.processEyebrow,
      title: f.processTitle,
      steps: f.processSteps?.length
        ? f.processSteps.map((s: any) => ({ step: s.step ?? "", title: s.title ?? "", body: s.body ?? "" }))
        : undefined,
    },
    whyServicesBetter: { eyebrow: f.whyEyebrow, title: f.whyTitle, blocks: blocks(f.whyBlocks) },
    servicesFinalCta: {
      title: f.finalCtaTitle,
      body: toParagraphs(f.finalCtaBody),
      cta: cta(f.finalCtaLabel, f.finalCtaHref),
      supportingLine: f.finalCtaSupporting,
    },
  };
}

function toSlugList(rows?: { slug?: string | null }[] | null): string[] {
  if (!Array.isArray(rows)) return [];
  return rows.map((r) => r?.slug?.trim() ?? "").filter(Boolean);
}

/* ---------------- REST normalizers ---------------- *
 * The WP REST API exposes the custom field groups (serviceFields, faqFields,
 * postFields, homeFields, ...) as top-level keys with the same names the mappers
 * above expect. Only the wrapper differs: title/excerpt/content are { rendered },
 * and media/author/terms come via ?_embed. These helpers normalize REST shapes
 * into the Raw* shapes the mappers already accept, so the logic is reused 1:1.   */

function restRendered(v: unknown): string | undefined {
  if (typeof v === "string") return v;
  if (v && typeof v === "object" && "rendered" in (v as Record<string, unknown>)) {
    return (v as { rendered?: string }).rendered;
  }
  return undefined;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function restMediaNode(it: any) {
  const m = it?._embedded?.["wp:featuredmedia"]?.[0];
  if (!m?.source_url) return null;
  return {
    sourceUrl: m.source_url,
    altText: m.alt_text ?? "",
    mediaDetails: { width: m.media_details?.width, height: m.media_details?.height },
  };
}

function restTermNodes(it: any) {
  const terms = it?._embedded?.["wp:term"]?.[0];
  return Array.isArray(terms) ? terms.map((t: any) => ({ name: t.name, slug: t.slug })) : [];
}

function restCardRaw(it: any): RawPostCard {
  return {
    slug: it?.slug ?? "",
    title: restRendered(it?.title),
    excerpt: restRendered(it?.excerpt),
    date: it?.date,
    postFields: it?.postFields ?? null,
    categories: { nodes: restTermNodes(it) },
    featuredImage: { node: restMediaNode(it) },
  };
}

/** REST `/wp/v2/services` item -> Service. */
export function restService(it: any): Service {
  return mapService({
    slug: it?.slug ?? "",
    title: restRendered(it?.title) ?? "",
    serviceFields: it?.serviceFields ?? null,
  });
}

/** REST `/wp/v2/faqs` items -> FAQ list (with scope, like mapFaqs). */
export function restFaqNodes(items: any[]) {
  return mapFaqs(
    (items ?? []).map((it) => ({
      title: restRendered(it?.title),
      faqFields: it?.faqFields ?? null,
    })),
  );
}

/** REST post (list/card) -> BlogPost. */
export function restPostCard(it: any): BlogPost {
  return mapPostCard(restCardRaw(it));
}

/** REST single post (with ?_embed) -> full BlogPost. */
export function restPostFull(it: any): BlogPost {
  const a = it?._embedded?.author?.[0];
  return mapPostFull({
    ...restCardRaw(it),
    content: restRendered(it?.content),
    author: a
      ? {
          node: {
            name: a.name,
            description: a.description,
            avatar: { url: a.avatar_urls?.["96"] ?? a.avatar_urls?.["48"] ?? null },
            authorFields: a.authorFields ?? null,
          },
        }
      : null,
  });
}
/* eslint-enable @typescript-eslint/no-explicit-any */
