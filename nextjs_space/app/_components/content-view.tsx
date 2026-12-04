// Server-rendered views for service landing pages and articles. No client
// state here: every word is in the static HTML, FAQ uses native <details>.
import type { Article, Block, ContentLang, Faq, ServicePage } from '@/lib/content/types';
import { articlePath, getArticle, getService, servicePath, SITE, servicesHubPath, articlesHubPath } from '@/lib/content';
import { getPerson } from '@/lib/content/team';

const L = {
  ru: {
    home: 'Главная', services: 'Услуги', publications: 'Публикации',
    forWhom: 'С чем к нам приходят', steps: 'Как мы работаем', deliverables: 'Что вы получаете',
    faq: 'Частые вопросы', related: 'Читайте по теме', relatedServices: 'Услуги по теме',
    ctaTitle: 'Обсудим вашу задачу', ctaText: 'Короткий звонок или переписка: разберём ситуацию, скажем, что нужно сделать, сколько это займёт и сколько стоит.',
    ctaForm: 'Оставить заявку', summary: 'Коротко', author: 'Автор', updated: 'Обновлено',
    team: 'Команда Verumpraxis', otherLang: 'English version', otherLangCode: 'en',
    disclaimer: 'Материал носит справочный характер и не заменяет консультацию по вашей ситуации. Нормы проверены на дату обновления.',
  },
  en: {
    home: 'Home', services: 'Services', publications: 'Insights',
    forWhom: 'Typical situations', steps: 'How we work', deliverables: 'What you get',
    faq: 'Frequently asked questions', related: 'Further reading', relatedServices: 'Related services',
    ctaTitle: 'Let’s discuss your project', ctaText: 'A short call or message: we look at your situation and tell you what needs to be done, how long it takes and what it costs.',
    ctaForm: 'Send an enquiry', summary: 'Key points', author: 'Author', updated: 'Updated',
    team: 'Verumpraxis team', otherLang: 'Русская версия', otherLangCode: 'ru',
    disclaimer: 'This article is for general information and is not legal advice on your situation. Rules checked as of the update date.',
  },
} as const;

const homePath = (lang: ContentLang) => (lang === 'en' ? '/en/' : '/');
// Only Russian service and article pages are built on verumpraxis.kz; the
// English texts are for verumpraxis.com, so no "English version" links here.
const BUILT_LANGS = new Set<ContentLang>(['ru']);
const other = (lang: ContentLang): ContentLang => (lang === 'en' ? 'ru' : 'en');

const S = {
  wrap: 'max-w-[860px] mx-auto px-5 sm:px-8',
  h2: 'font-heading text-2xl sm:text-[28px] text-white mt-14 mb-5',
  p: 'text-[15px] sm:text-base leading-relaxed text-white/65 mb-4',
  card: { backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 4 } as const,
  accent: { color: 'var(--vp-accent)' } as const,
};

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function Breadcrumbs({ lang, items }: { lang: ContentLang; items: { name: string; href: string }[] }) {
  const all = [{ name: L[lang].home, href: homePath(lang) }, ...items];
  return (
    <>
      <nav aria-label="breadcrumb" className="text-xs text-white/40 mb-6" style={{ fontFamily: "'Open Sans', sans-serif" }}>
        {all.map((it, i) => (
          <span key={it.href}>
            {i > 0 && <span className="mx-2">/</span>}
            {i < all.length - 1 ? <a href={it.href} className="hover:text-white">{it.name}</a> : <span className="text-white/60">{it.name}</span>}
          </span>
        ))}
      </nav>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: all.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: SITE + it.href })),
        }}
      />
    </>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 mb-4">
      {items.map((it, i) => (
        <li key={i} className="flex items-start gap-3 text-[15px] sm:text-base leading-relaxed text-white/65">
          <span className="mt-2.5 w-1.5 h-1.5 flex-shrink-0 rounded-full" style={{ backgroundColor: 'var(--vp-accent)' }} />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <section key={i}>
          <h2 className={S.h2}>{b.h}</h2>
          {b.p?.map((p, j) => <p key={j} className={S.p}>{p}</p>)}
          {b.list && <Bullets items={b.list} />}
          {b.table && (
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm text-left text-white/70 border-collapse">
                <thead>
                  <tr>
                    {b.table.head.map((h, j) => (
                      <th key={j} className="py-3 pr-4 font-semibold text-white border-b border-white/15">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.table.rows.map((r, j) => (
                    <tr key={j}>
                      <td className="py-3 pr-4 align-top border-b border-white/[0.07]">{r[0]}</td>
                      <td className="py-3 align-top border-b border-white/[0.07]">{r[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}
    </>
  );
}

function FaqList({ lang, faq }: { lang: ContentLang; faq: Faq[] }) {
  if (!faq.length) return null;
  return (
    <section>
      <h2 className={S.h2}>{L[lang].faq}</h2>
      <div className="space-y-3">
        {faq.map((f, i) => (
          <details key={i} className="group p-5" style={S.card}>
            <summary className="cursor-pointer list-none flex justify-between gap-4 font-heading text-base sm:text-lg text-white">
              <span>{f.q}</span>
              <span className="flex-shrink-0 transition-transform group-open:rotate-45" style={S.accent}>+</span>
            </summary>
            <p className="mt-3 text-[15px] leading-relaxed text-white/65">{f.a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />
    </section>
  );
}

function Cta({ lang }: { lang: ContentLang }) {
  const t = L[lang];
  return (
    <section className="mt-16 p-7 sm:p-9" style={{ ...S.card, backgroundColor: 'rgba(58,154,191,0.08)' }}>
      <h2 className="font-heading text-2xl text-white mb-3">{t.ctaTitle}</h2>
      <p className="text-[15px] leading-relaxed text-white/65 mb-6">{t.ctaText}</p>
      <div className="flex flex-col sm:flex-row gap-3 text-sm font-semibold" style={{ fontFamily: "'Open Sans', sans-serif" }}>
        <a href="https://wa.me/77072506680" target="_blank" rel="noopener noreferrer" className="px-6 py-3 text-center text-white" style={{ backgroundColor: 'var(--vp-accent)', borderRadius: 4 }}>WhatsApp +7 707 250 66 80</a>
        <a href="https://t.me/verumpraxis" target="_blank" rel="noopener noreferrer" className="px-6 py-3 text-center text-white border border-white/20 hover:border-white/40" style={{ borderRadius: 4 }}>Telegram @verumpraxis</a>
        <a href={`${homePath(lang)}#contact`} className="px-6 py-3 text-center text-white border border-white/20 hover:border-white/40" style={{ borderRadius: 4 }}>{t.ctaForm}</a>
      </div>
    </section>
  );
}

function LinkCards({ title, items }: { title: string; items: { href: string; name: string; text: string }[] }) {
  if (!items.length) return null;
  return (
    <section>
      <h2 className={S.h2}>{title}</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {items.map((it) => (
          <a key={it.href} href={it.href} className="block p-5 hover:bg-white/[0.05] transition-colors" style={S.card}>
            <span className="block font-heading text-lg text-white mb-2">{it.name}</span>
            <span className="block text-sm leading-relaxed text-white/55">{it.text}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function AltLangLink({ lang, href }: { lang: ContentLang; href?: string }) {
  if (!href) return null;
  return (
    <p className="mt-10 text-sm">
      <a href={href} hrefLang={L[lang].otherLangCode} className="underline underline-offset-4" style={S.accent}>{L[lang].otherLang}</a>
    </p>
  );
}

const orgRef = { '@type': 'LegalService', '@id': `${SITE}/#firm`, name: 'Verumpraxis', url: SITE };

export function ServiceView({ page }: { page: ServicePage }) {
  const { lang } = page;
  const t = L[lang];
  const url = SITE + servicePath(lang, page.slug);
  const altHref = page.alt && BUILT_LANGS.has(other(lang)) && getService(other(lang), page.alt) ? servicePath(other(lang), page.alt) : undefined;
  const related = (page.related ?? [])
    .map((s) => getArticle(lang, s))
    .filter((a): a is Article => !!a)
    .map((a) => ({ href: articlePath(lang, a.slug), name: a.h1, text: a.card }));

  return (
    <article className={`${S.wrap} pt-12 pb-24`}>
      <Breadcrumbs lang={lang} items={[{ name: t.services, href: servicesHubPath(lang) }, { name: page.name, href: servicePath(lang, page.slug) }]} />
      <h1 className="font-heading text-3xl sm:text-4xl md:text-[44px] leading-tight text-white mb-6">{page.h1}</h1>
      <p className="text-base sm:text-lg leading-relaxed text-white/75 mb-8">{page.lead}</p>

      {page.forWhom && page.forWhom.length > 0 && (
        <section>
          <h2 className={S.h2}>{t.forWhom}</h2>
          <Bullets items={page.forWhom} />
        </section>
      )}

      <Blocks blocks={page.blocks} />

      {page.steps && page.steps.length > 0 && (
        <section>
          <h2 className={S.h2}>{t.steps}</h2>
          <ol className="space-y-4">
            {page.steps.map((s, i) => (
              <li key={i} className="flex gap-4 p-5" style={S.card}>
                <span className="font-heading text-2xl flex-shrink-0 w-8" style={S.accent}>{i + 1}</span>
                <span>
                  <span className="block text-white font-semibold mb-1">{s.t}</span>
                  <span className="block text-[15px] leading-relaxed text-white/60">{s.d}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {page.deliverables && page.deliverables.length > 0 && (
        <section>
          <h2 className={S.h2}>{t.deliverables}</h2>
          <Bullets items={page.deliverables} />
        </section>
      )}

      <FaqList lang={lang} faq={page.faq} />
      <Cta lang={lang} />
      <LinkCards title={t.related} items={related} />
      <AltLangLink lang={lang} href={altHref} />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${url}#service`,
          name: page.name,
          description: page.description,
          url,
          inLanguage: lang,
          provider: orgRef,
          areaServed: [{ '@type': 'Country', name: 'Kazakhstan' }, { '@type': 'Country', name: 'United States' }],
        }}
      />
    </article>
  );
}

export function ArticleView({ article }: { article: Article }) {
  const { lang } = article;
  const t = L[lang];
  const url = SITE + articlePath(lang, article.slug);
  const person = article.author === 'tair' ? getPerson('tair-buirakulov') : undefined;
  const altHref = article.alt && BUILT_LANGS.has(other(lang)) && getArticle(other(lang), article.alt) ? articlePath(other(lang), article.alt) : undefined;
  const services = article.services
    .map((s) => getService(lang, s))
    .filter((s): s is ServicePage => !!s)
    .map((s) => ({ href: servicePath(lang, s.slug), name: s.name, text: s.card }));
  const date = new Date(article.updated).toLocaleDateString(lang === 'en' ? 'en-GB' : 'ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <article className={`${S.wrap} pt-12 pb-24`}>
      <Breadcrumbs lang={lang} items={[{ name: t.publications, href: articlesHubPath(lang) }, { name: article.h1, href: articlePath(lang, article.slug) }]} />
      <p className="text-xs tracking-[0.15em] uppercase mb-4" style={{ ...S.accent, fontFamily: "'Open Sans', sans-serif" }}>{article.category}</p>
      <h1 className="font-heading text-3xl sm:text-4xl md:text-[44px] leading-tight text-white mb-6">{article.h1}</h1>
      <p className="text-sm text-white/45 mb-10">
        {t.author}: {person ? <a href={`/team/#${person.id}`} className="underline underline-offset-4">{person.name[lang]}</a> : t.team}
        {' · '}{t.updated} <time dateTime={article.updated}>{date}</time>
      </p>

      <section className="p-6 sm:p-7 mb-6" style={{ ...S.card, borderLeft: '3px solid var(--vp-accent)' }}>
        <h2 className="font-heading text-xl text-white mb-4">{t.summary}</h2>
        <Bullets items={article.summary} />
      </section>

      <Blocks blocks={article.blocks} />
      <FaqList lang={lang} faq={article.faq} />
      <p className="mt-10 text-xs leading-relaxed text-white/35">{t.disclaimer}</p>
      <Cta lang={lang} />
      <LinkCards title={t.relatedServices} items={services} />
      <AltLangLink lang={lang} href={altHref} />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.h1,
          description: article.description,
          inLanguage: lang,
          datePublished: article.published,
          dateModified: article.updated,
          mainEntityOfPage: { '@type': 'WebPage', '@id': url },
          image: `${SITE}/images/og_image.png`,
          author: person
            ? { '@type': 'Person', name: person.name[lang], jobTitle: person.role[lang], url: `${SITE}/team/#${person.id}`, worksFor: orgRef }
            : { '@type': 'Organization', name: 'Verumpraxis', url: SITE },
          publisher: { '@type': 'Organization', name: 'Verumpraxis', logo: { '@type': 'ImageObject', url: `${SITE}/images/logo.png` } },
        }}
      />
    </article>
  );
}

export { L as CONTENT_LABELS };
