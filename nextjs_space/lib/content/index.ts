import type { Article, ContentLang, ServicePage } from './types';
import { servicesRuBusiness } from './services-ru-business';
import { servicesRuForeign } from './services-ru-foreign';
import { servicesRuUs } from './services-ru-us';
import { servicesRuNew } from './services-ru-new';
import { articlesRuKz } from './articles-ru-kz';
import { articlesRuUs } from './articles-ru-us';
import { articlesRuNew } from './articles-ru-new';
import { servicesEn, articlesEn } from './content-en';

export const SITE = 'https://verumpraxis.kz';

// Homepage language variants. verumpraxis.com is a separate site, so
// hreflang stays within verumpraxis.kz.
export const HOME_LANGUAGES = {
  ru: `${SITE}/`,
  en: `${SITE}/en/`,
  kk: `${SITE}/kz/`,
  zh: `${SITE}/zh/`,
  'x-default': `${SITE}/`,
};

// Order here is the order on hub pages and in menus: business first.
const SERVICES: Record<ContentLang, ServicePage[]> = {
  ru: [...servicesRuBusiness.slice(0, 1), servicesRuNew[0], ...servicesRuForeign, ...servicesRuUs, ...servicesRuBusiness.slice(1), servicesRuNew[1]],
  en: servicesEn,
};

const ARTICLES: Record<ContentLang, Article[]> = {
  ru: [...articlesRuKz, ...articlesRuUs, ...articlesRuNew],
  en: articlesEn,
};

// Grouping of RU services on the hub page, homepage and footer.
export const SERVICE_GROUPS: { h: string; slugs: string[] }[] = [
  { h: 'Юрист для бизнеса и международных дел', slugs: ['business-legal-support', 'international-lawyer', 'contracts', 'disputes'] },
  { h: 'Юридические услуги иностранцам в Казахстане', slugs: ['foreign-companies-kazakhstan', 'company-registration-kazakhstan', 'aifc-company-registration', 'astana-hub', 'residence-permit-kazakhstan'] },
  { h: 'Компания в США и налоги США', slugs: ['us-market-entry', 'us-tax', 'us-tax-opinion', 'irs-letters', 'international-structuring'] },
  { h: 'Налоговый консультант по Казахстану', slugs: ['cfc-kazakhstan', 'tax-opinion'] },
];

export const getServices =(lang: ContentLang) => SERVICES[lang];
export const getArticles = (lang: ContentLang) => ARTICLES[lang];
export const getService = (lang: ContentLang, slug: string) => SERVICES[lang].find((s) => s.slug === slug);
export const getArticle = (lang: ContentLang, slug: string) => ARTICLES[lang].find((a) => a.slug === slug);

const prefix = (lang: ContentLang) => (lang === 'en' ? '/en' : '');
export const servicePath = (lang: ContentLang, slug: string) => `${prefix(lang)}/services/${slug}/`;
export const articlePath = (lang: ContentLang, slug: string) => `${prefix(lang)}/publications/${slug}/`;
export const servicesHubPath = (lang: ContentLang) => `${prefix(lang)}/services/`;
export const articlesHubPath = (lang: ContentLang) => `${prefix(lang)}/publications/`;
