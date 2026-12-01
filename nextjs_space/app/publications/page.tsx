import type { Metadata } from 'next';
import ContentShell from '../_components/content-shell';
import { articlePath, getArticles, SITE } from '@/lib/content';

const url = `${SITE}/publications/`;
const title = 'Статьи о бизнесе в Казахстане, налогах США и КИК — Verumpraxis';
const description = 'Практические статьи юристов Verumpraxis: как иностранцу открыть ТОО, ТОО или МФЦА, ВНЖ для предпринимателя, форма 5472, письма IRS, КИК, налоговое заключение.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', locale: 'ru_RU', siteName: 'Verumpraxis' },
};

// Older articles that live in their own folders.
const LEGACY = [
  { href: '/publications/legal-guide-investors/', title: 'Юридический гайд для иностранных инвесторов в Казахстане', card: 'Корпоративное право, МФЦА, налоги, трудовое право и споры — обзор для инвесторов.', category: 'Инвестиции', date: '2026-05-01' },
  { href: '/publications/digital-assets/', title: 'Регулирование цифровых активов в Казахстане', card: 'Криптовалюта, токены, МФЦА и лицензирование.', category: 'Цифровое право', date: '2026-04-01' },
];

const card = { backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 4 } as const;

export default function PublicationsPage() {
  const items = [
    ...getArticles('ru').map((a) => ({ href: articlePath('ru', a.slug), title: a.h1, card: a.card, category: a.category, date: a.updated })),
    ...LEGACY,
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Публикации Verumpraxis',
    url,
    inLanguage: 'ru',
    isPartOf: { '@id': `${SITE}/#website` },
    hasPart: items.map((i) => ({ '@type': 'Article', headline: i.title, url: SITE + i.href })),
  };

  return (
    <ContentShell locale="ru">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8 pt-12 pb-24">
        <nav aria-label="breadcrumb" className="text-xs text-white/40 mb-6">
          <a href="/" className="hover:text-white">Главная</a><span className="mx-2">/</span><span className="text-white/60">Публикации</span>
        </nav>
        <h1 className="font-heading text-3xl sm:text-4xl md:text-[44px] leading-tight text-white mb-6">Публикации</h1>
        <p className="text-base sm:text-lg leading-relaxed text-white/70 max-w-3xl mb-12">
          Разбираем вопросы, с которыми к нам приходят чаще всего: как зайти в Казахстан иностранной компании, как выйти на рынок США и что при этом происходит с налогами в обеих странах.
        </p>
        <div className="grid sm:grid-cols-2 gap-5">
          {items.map((i) => (
            <a key={i.href} href={i.href} className="block p-6 hover:bg-white/[0.05] transition-colors" style={card}>
              <span className="block text-xs tracking-[0.12em] uppercase mb-3" style={{ color: 'var(--vp-accent)' }}>{i.category}</span>
              <h2 className="font-heading text-xl text-white mb-3">{i.title}</h2>
              <p className="text-sm leading-relaxed text-white/55">{i.card}</p>
            </a>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </ContentShell>
  );
}
