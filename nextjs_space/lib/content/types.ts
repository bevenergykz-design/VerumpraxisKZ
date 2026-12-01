// Content model for server-rendered landing pages (services) and articles.
// Everything here is rendered to static HTML at build time, so crawlers and
// AI answer engines read the full text without running JavaScript.

export type ContentLang = 'ru' | 'en';

export interface Faq {
  q: string;
  a: string;
}

export interface Block {
  h: string;
  p?: string[];
  list?: string[];
  /** Optional two-column table: [label, value] rows. */
  table?: { head: [string, string]; rows: [string, string][] };
}

export interface Step {
  t: string;
  d: string;
}

export interface ServicePage {
  slug: string;
  lang: ContentLang;
  /** Short name for menus, cards and breadcrumbs. */
  name: string;
  /** <title>, ~60 chars, main query first. */
  title: string;
  /** Meta description, ~150–160 chars. */
  description: string;
  h1: string;
  /** Lead paragraph: a direct answer to "what is it and who is it for". */
  lead: string;
  /** Who typically comes with this request. */
  forWhom?: string[];
  blocks: Block[];
  steps?: Step[];
  /** Plain-language "what you get" list. */
  deliverables?: string[];
  faq: Faq[];
  /** Article slugs (same language). */
  related?: string[];
  /** Slug of the same page in the other language, if it exists. */
  alt?: string;
  /** Card text on hub pages. */
  card: string;
}

export interface Article {
  slug: string;
  lang: ContentLang;
  title: string;
  description: string;
  h1: string;
  /** ISO dates. */
  published: string;
  updated: string;
  author: 'tair' | 'team';
  category: string;
  /** Short answer up top — what answer engines quote. */
  summary: string[];
  blocks: Block[];
  faq: Faq[];
  /** Service slugs (same language). */
  services: string[];
  alt?: string;
  card: string;
}
