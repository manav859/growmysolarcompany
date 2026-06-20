/**
 * Public content data layer used by pages/components.
 *
 * Single source of truth for "where content comes from":
 *  - If NEXT_PUBLIC_WORDPRESS_API_URL is unset (USE_SEED), returns local seed data.
 *  - Otherwise fetches the WP REST API, maps to the app shapes, and overlays onto
 *    seed defaults (mergeDefaults) so partial CMS content never blanks a section.
 *  - Every REST fetch is wrapped in try/catch and falls back to seed on error.
 *
 * Components/pages import from here only — never from /content directly — so the
 * data source can change without touching markup.
 */
import type { BlogCategory, BlogPost, CTA, FAQ, ImageRef, NavItem, Service } from "@/content/types";
import { USE_SEED, restGet, isPreview } from "./wp/rest";
import { mergeDefaults } from "./wp/merge";
import * as M from "./wp/map";

// ---- seed imports ----
import { site, primaryNav, headerCta, contactInfo, socialLinks, footer } from "@/content/site";
import {
  homeMeta, homeHero, trustBar, homeServices, whyChooseUs, results, blogPreview, finalCta, homeFaqSection,
} from "@/content/home";
import {
  aboutMeta, aboutHero, ourStory, whatWeBelieve, whoWeWorkWith, ourApproach, aboutNumbers, aboutCta,
} from "@/content/about";
import {
  servicesMeta, servicesHero, servicesIntro, services as seedServices, ourProcess, whyServicesBetter, servicesFinalCta,
} from "@/content/services";
import { homeFaqs } from "@/content/faqs";
import { blogIndex, blogCategories, posts as seedPosts, getPost, homeFeaturedSlugs } from "@/content/blog";

/* eslint-disable @typescript-eslint/no-explicit-any */

/* ============================ helpers ============================ */

async function load<T>(seed: T, fetcher: () => Promise<T>): Promise<T> {
  if (USE_SEED) return seed;
  try {
    return await fetcher();
  } catch (err) {
    console.error("[data] WP REST fetch failed — falling back to seed.", err);
    return seed;
  }
}

/**
 * Is a string field "present"? Treats empty string, null/undefined, and a bare
 * "#" all as absent — so empty CMS fields and dead "#" links never render.
 */
export function present(value?: string | null): boolean {
  const v = (value ?? "").trim();
  return v !== "" && v !== "#";
}

/** Fetch a Page by slug and return its inlined custom field group (or undefined). */
async function getPageFields(slug: string, key: string): Promise<Record<string, unknown> | undefined> {
  const pages = await restGet<any[]>("/wp/v2/pages", { params: { slug, per_page: 1 }, revalidate: 60 });
  const fields = Array.isArray(pages) ? pages[0]?.[key] : undefined;
  return fields && typeof fields === "object" ? (fields as Record<string, unknown>) : undefined;
}

/* ============================ global options ============================ */

export interface GlobalOptions {
  brandName: string;
  tagline: string;
  regions: string;
  logos: { light: ImageRef; dark: ImageRef; mark: ImageRef };
  headerCta: CTA;
  primaryNav: NavItem[];
  footerColumns: { title: string; links: { label: string; href: string }[] }[];
  contactInfo: { email: string; phone: string; location: string; hours: string };
  social: { label: string; href: string; icon: "facebook" | "instagram" | "linkedin" | "youtube" }[];
  copyright: string;
  legal: { label: string; href: string }[];
}

const seedOptions: GlobalOptions = {
  brandName: site.name,
  tagline: site.tagline,
  regions: site.regions,
  logos: { light: site.logos.light, dark: site.logos.dark, mark: site.logos.mark },
  headerCta,
  primaryNav,
  footerColumns: footer.columns.map((c) => ({ title: c.title, links: [...c.links] })),
  contactInfo: {
    email: contactInfo.email,
    phone: contactInfo.phone,
    location: contactInfo.location,
    hours: contactInfo.hours,
  },
  social: [...socialLinks],
  copyright: footer.copyright,
  legal: [...footer.legal],
};

/** Drop social/legal entries without a real URL (applies to both WP and seed). */
function cleanOptions(o: GlobalOptions): GlobalOptions {
  return {
    ...o,
    social: o.social.filter((s) => present(s.href)),
    legal: o.legal.filter((l) => present(l.href)),
  };
}

export async function getGlobalOptions(): Promise<GlobalOptions> {
  const opts = await load(seedOptions, async () => {
    // Custom read-only route: GET /gmsc/v1/site-settings -> { siteSettings: {...} }
    const data = await restGet<{ siteSettings?: unknown }>("/gmsc/v1/site-settings", { revalidate: 300 });
    return mergeDefaults(seedOptions, M.mapGlobalOptions(data?.siteSettings as never));
  });
  return cleanOptions(opts);
}

/* ============================ services ============================ */

export function getServices(): Promise<Service[]> {
  return load(seedServices, async () => {
    const items = await restGet<any[]>("/wp/v2/services", {
      params: { orderby: "menu_order", order: "asc", per_page: 100 },
      revalidate: 120,
    });
    const mapped = (items ?? []).map(M.restService).filter((s) => s.slug);
    return mapped.length ? mapped : seedServices;
  });
}

export function getServiceSlugs(): Promise<string[]> {
  return load(
    seedServices.map((s) => s.slug),
    async () => {
      const items = await restGet<any[]>("/wp/v2/services", { params: { per_page: 100, _fields: "slug" }, revalidate: 300 });
      const slugs = (items ?? []).map((n) => n.slug).filter(Boolean);
      return slugs.length ? slugs : seedServices.map((s) => s.slug);
    },
  );
}

/* ============================ faqs ============================ */

export function getFaqs(scope: "home" | "services" | "all" = "all"): Promise<FAQ[]> {
  return load(homeFaqs, async () => {
    const items = await restGet<any[]>("/wp/v2/faqs", {
      params: { orderby: "menu_order", order: "asc", per_page: 100 },
      revalidate: 120,
    });
    const all = M.restFaqNodes(items ?? []);
    const filtered = all.filter((f) => f.scope === "all" || f.scope === scope);
    const out = (filtered.length ? filtered : all).map(({ question, answer }) => ({ question, answer }));
    return out.length ? out : homeFaqs;
  });
}

/* ============================ posts ============================ */

export function getPosts(opts: { first?: number } = {}): Promise<BlogPost[]> {
  return load(seedPosts, async () => {
    const items = await restGet<any[]>("/wp/v2/posts", {
      params: { per_page: opts.first ?? 100, _embed: true, status: "publish" },
      revalidate: 120,
    });
    const mapped = (items ?? []).map(M.restPostCard).filter((p) => p.slug);
    return mapped.length ? mapped : seedPosts;
  });
}

export function getPostSlugs(): Promise<string[]> {
  return load(
    seedPosts.map((p) => p.slug),
    async () => {
      const items = await restGet<any[]>("/wp/v2/posts", { params: { per_page: 100, _fields: "slug", status: "publish" }, revalidate: 300 });
      const slugs = (items ?? []).map((n) => n.slug).filter(Boolean);
      return slugs.length ? slugs : seedPosts.map((p) => p.slug);
    },
  );
}

export function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const seed = getPost(slug);
  return load(seed, async () => {
    const preview = await isPreview();
    const items = await restGet<any[]>("/wp/v2/posts", {
      // In preview, fetch drafts with the edit context (needs Basic auth).
      params: { slug, _embed: true, status: preview ? "draft,publish" : "publish", context: preview ? "edit" : undefined },
      revalidate: 120,
      preview,
    });
    const post = Array.isArray(items) ? items[0] : undefined;
    return post ? M.restPostFull(post) : seed;
  });
}

export async function getRelatedPosts(slug: string, category?: BlogCategory): Promise<BlogPost[]> {
  // Derive from the full post list (REST or seed) — no extra endpoint needed.
  const all = await getPosts();
  const others = all.filter((p) => p.slug !== slug);
  const sameCat = category ? others.filter((p) => p.category === category) : [];
  const ordered = [...sameCat, ...others.filter((p) => !sameCat.some((s) => s.slug === p.slug))];
  return ordered.slice(0, 3);
}

export function getCategories(): Promise<(BlogCategory | "All")[]> {
  return load(blogCategories, async () => {
    const items = await restGet<any[]>("/wp/v2/categories", {
      params: { per_page: 100, hide_empty: false, _fields: "name,slug" },
      revalidate: 300,
    });
    const known: BlogCategory[] = ["Lead Generation", "SEO", "Paid Ads", "Conversion", "Industry"];
    const names = (items ?? []).map((n) => n.name as string);
    const present = known.filter((k) => names.some((n) => n.toLowerCase() === k.toLowerCase()));
    return present.length ? ["All", ...present] : blogCategories;
  });
}

/* ============================ page content ============================ */

const seedHome = {
  meta: homeMeta,
  hero: homeHero,
  trustBar,
  homeServices,
  whyChooseUs,
  results,
  blogPreview,
  finalCta,
  homeFaqSection,
  featuredPostSlugs: homeFeaturedSlugs,
};

export async function getHomeContent() {
  const core = await load(seedHome, async () => {
    const fields = await getPageFields("home", "homeFields");
    return mergeDefaults(seedHome, M.mapHomeFields(fields));
  });

  const [services, faqs, allPosts] = await Promise.all([getServices(), getFaqs("home"), getPosts()]);
  const slugs = core.featuredPostSlugs?.length ? core.featuredPostSlugs : homeFeaturedSlugs;
  const bySlug = slugs.map((s) => allPosts.find((p) => p.slug === s)).filter(Boolean) as BlogPost[];
  const featuredPosts = (bySlug.length ? bySlug : allPosts).slice(0, 3);

  return { ...core, services, faqs, featuredPosts };
}

const seedAbout = {
  meta: aboutMeta,
  hero: aboutHero,
  ourStory,
  whatWeBelieve,
  whoWeWorkWith,
  ourApproach,
  aboutNumbers,
  aboutCta,
};

export function getAboutContent() {
  return load(seedAbout, async () => {
    const fields = await getPageFields("about", "aboutFields");
    return mergeDefaults(seedAbout, M.mapAboutFields(fields));
  });
}

const seedServicesPage = {
  meta: servicesMeta,
  hero: servicesHero,
  intro: servicesIntro,
  ourProcess,
  whyServicesBetter,
  servicesFinalCta,
};

export async function getServicesContent() {
  const core = await load(seedServicesPage, async () => {
    const fields = await getPageFields("services", "servicesFields");
    return mergeDefaults(seedServicesPage, M.mapServicesFields(fields));
  });
  const services = await getServices();
  return { ...core, services };
}

/* ============================ blog index ============================ */

export async function getBlogIndexContent() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);
  const featured = posts.find((p) => p.featured) ?? posts[0];
  return { blogIndex, categories, posts, featured };
}
