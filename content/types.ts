/**
 * Shared content types.
 *
 * These mirror the shape the headless WordPress backend returns over the WP REST
 * API. Components consume these types via props only — so the data source (seed
 * vs. WP REST) can change without any component changes.
 */

export type IconName =
  | "search"
  | "target"
  | "layout"
  | "file"
  | "mail"
  | "edit"
  | "share"
  | "star"
  | "shield"
  | "trending-up"
  | "users"
  | "compass"
  | "audit"
  | "strategy"
  | "build"
  | "optimize";

export interface CTA {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ImageRef {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface Eyebrowed {
  eyebrow: string;
  title: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Stat {
  /** Numeric portion used for the count-up animation. */
  value: number;
  /** Text shown before the number (e.g. "$"). */
  prefix?: string;
  /** Text shown after the number (e.g. "+", "%", "x"). */
  suffix?: string;
  label: string;
}

export interface FeatureBlock {
  icon?: IconName;
  title: string;
  body: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  body: string;
}

export interface Service {
  /** Anchor id + route slug fragment, e.g. "solar-seo". */
  slug: string;
  icon: IconName;
  /** Short name used on the home services grid. */
  name: string;
  /** Short description for the home services grid card. */
  shortDescription: string;
  /** Full headline for the dedicated services section. */
  title: string;
  /** Body paragraphs for the services section. */
  body: string[];
  included: string[];
  bestFor: string;
  cta: CTA;
}

export type BlogCategory =
  | "Lead Generation"
  | "SEO"
  | "Paid Ads"
  | "Conversion"
  | "Industry";

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "cta"; label: string; href: string; text?: string }
  // Raw HTML body coming from the WordPress editor (rendered as styled prose).
  | { type: "html"; html: string };

export interface Author {
  name: string;
  role: string;
  bio: string;
  avatar: ImageRef;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  readingTime: string;
  date: string; // ISO
  displayDate: string;
  author: Author;
  image: ImageRef;
  featured?: boolean;
  body: ArticleBlock[];
}
