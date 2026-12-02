import type { Metadata } from 'next';
import ContentShell from '../_components/content-shell';
import { SITE } from '@/lib/content';
import { TEAM } from '@/lib/content/team';

const url = `${SITE}/team/`;
const title = 'Команда Verumpraxis — юристы и налоговый консультант в Алматы';
const description = 'Юристы Verumpraxis: компании с иностранным участием и МФЦА, судебные споры и арбитраж, налоги Казахстана. Опыт, специализация, членство в профессиональных палатах.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', locale: 'ru_RU', siteName: 'Verumpraxis' },
};

const card = { backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 4 } as const;

export default function TeamPage() {
  const persons = TEAM.map((p) => ({
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${url}#${p.id}`,
    name: p.name.ru,
    alternateName: p.name.en,
    jobTitle: p.role.ru,
    description: p.bio.ru.join(' '),
    knowsAbout: p.knowsAbout,
    ...(p.photo ? { image: SITE + p.photo } : {}),
    ...(p.memberOf ? { memberOf: p.memberOf.map((name) => ({ '@type': 'Organization', name })) } : {}),
    worksFor: { '@type': 'LegalService', '@id': `${SITE}/#firm`, name: 'Verumpraxis', url: SITE },
  }));

  return (
    <ContentShell locale="ru">
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 pt-12 pb-24">
        <nav aria-label="breadcrumb" className="text-xs text-white/40 mb-6">
          <a href="/" className="hover:text-white">Главная</a><span className="mx-2">/</span><span className="text-white/60">Команда</span>
        </nav>
        <h1 className="font-heading text-3xl sm:text-4xl md:text-[44px] leading-tight text-white mb-6">Команда Verumpraxis</h1>
        <p className="text-base sm:text-lg leading-relaxed text-white/70 mb-12">Юристы, адвокат и налоговый консультант, которые ведут проекты клиентов лично.</p>
        <div className="space-y-8">
          {TEAM.map((p) => (
            <section key={p.id} id={p.id} className="p-6 sm:p-8 flex flex-col sm:flex-row gap-6" style={card}>
              {p.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.photo} alt={p.name.ru} className="w-36 h-44 object-cover flex-shrink-0" style={{ borderRadius: 4, objectPosition: 'center 10%' }} />
              ) : (
                <div className="w-36 h-44 flex-shrink-0 flex items-center justify-center text-xs text-white/30" style={{ backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: 4 }}>Фото скоро</div>
              )}
              <div>
                <h2 className="font-heading text-2xl text-white mb-1">{p.name.ru}</h2>
                <p className="text-sm font-semibold mb-1" style={{ color: 'var(--vp-accent)' }}>{p.role.ru}</p>
                <p className="text-xs text-white/40 mb-4">{p.spec.ru}</p>
                {p.bio.ru.map((b, i) => <p key={i} className="text-[15px] leading-relaxed text-white/65 mb-3">{b}</p>)}
              </div>
            </section>
          ))}
        </div>
        <section className="mt-8 p-6 sm:p-8" style={card}>
          <h2 className="font-heading text-2xl text-white mb-3">Налоги США</h2>
          <p className="text-[15px] leading-relaxed text-white/65">
            Налоговую отчётность в США и налоговые заключения по праву США ведёт налоговый специалист США, зарегистрированный в California Tax Education Council (CTEC), с правом электронной подачи отчётности в IRS (IRS e-file). Если вопрос уходит в апелляцию или взыскание IRS, к делу подключается специалист с неограниченным правом представительства — Enrolled Agent, CPA или налоговый адвокат.
          </p>
        </section>
      </div>
      {persons.map((d, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />)}
    </ContentShell>
  );
}
