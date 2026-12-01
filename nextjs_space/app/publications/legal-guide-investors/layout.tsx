import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    absolute: 'Юридический гайд для иностранных инвесторов в Казахстане | Verumpraxis',
  },
  description: 'Гайд для иностранных инвесторов: регистрация компании в Казахстане, МФЦА, налоги, трудовое право, споры и защита интеллектуальной собственности.',
  alternates: {
    canonical: 'https://verumpraxis.kz/publications/legal-guide-investors/',
  },
  openGraph: {
    title: 'Юридический гайд для иностранных инвесторов в Казахстане',
    description: 'Регистрация компании, МФЦА, налоги, трудовое право, споры и интеллектуальная собственность — обзор для инвесторов, которые заходят в Казахстан.',
    url: 'https://verumpraxis.kz/publications/legal-guide-investors/',
    type: 'article',
    locale: 'ru_RU',
    images: [{ url: '/images/og_image.png', width: 1200, height: 630, alt: 'Юридический гайд для иностранных инвесторов в Казахстане — Verumpraxis' }],
  },
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Юридический гайд для иностранных инвесторов в Казахстане: корпоративное право, налоги, МФЦА',
  description: 'A comprehensive overview of the legal landscape for international businesses and investors entering Kazakhstan and Central Asia — from company registration and the AIFC advantage to tax structuring, employment law, dispute resolution and intellectual property protection.',
  image: 'https://verumpraxis.kz/images/og_image.png',
  datePublished: '2026-05-01',
  dateModified: '2026-05-01',
  inLanguage: 'ru',
  author: { '@type': 'Organization', name: 'Verumpraxis', url: 'https://verumpraxis.kz' },
  publisher: {
    '@type': 'Organization',
    name: 'Verumpraxis',
    logo: { '@type': 'ImageObject', url: 'https://verumpraxis.kz/images/og_image.png' },
  },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://verumpraxis.kz/publications/legal-guide-investors/' },
  about: ['Foreign investment Kazakhstan', 'AIFC', 'Corporate law Kazakhstan', 'Tax structuring', 'Doing business in Kazakhstan', 'Инвестиции в Казахстан'],
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Главная', item: 'https://verumpraxis.kz/' },
    { '@type': 'ListItem', position: 2, name: 'Публикации', item: 'https://verumpraxis.kz/publications/' },
    { '@type': 'ListItem', position: 3, name: 'Юридический гайд для иностранных инвесторов', item: 'https://verumpraxis.kz/publications/legal-guide-investors/' },
  ],
};

export default function InvestorGuideLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {children}
    </>
  );
}
