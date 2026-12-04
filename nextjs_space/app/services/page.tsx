import type { Metadata } from 'next';
import ContentShell from '../_components/content-shell';
import { getServices, servicePath, SERVICE_GROUPS, SITE } from '@/lib/content';

const url = `${SITE}/services/`;
const title = 'Услуги юриста в Алматы: цены на юридические услуги — Verumpraxis';
const description = 'Услуги юриста в Алматы для бизнеса и иностранцев с ценами: регистрация ТОО под ключ, МФЦА, ВНЖ, открытие компании в США, налоги США и КИК, договоры, споры.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', locale: 'ru_RU', siteName: 'Verumpraxis' },
};

const card = { backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 4 } as const;

export default function ServicesHub() {
  const all = getServices('ru');
  return (
    <ContentShell locale="ru">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8 pt-12 pb-24">
        <nav aria-label="breadcrumb" className="text-xs text-white/40 mb-6">
          <a href="/" className="hover:text-white">Главная</a><span className="mx-2">/</span><span className="text-white/60">Услуги</span>
        </nav>
        <h1 className="font-heading text-3xl sm:text-4xl md:text-[44px] leading-tight text-white mb-6">Услуги юриста в Алматы для бизнеса и иностранцев</h1>
        <p className="text-base sm:text-lg leading-relaxed text-white/70 max-w-3xl">
          Все услуги Verumpraxis с ориентиром по цене. Юрист для бизнеса и юрист по международным делам, регистрация ТОО под ключ и помощь иностранцам, открытие компании в США и налоговый консультант по США, уведомления о КИК. Работаем в Алматы, с Астаной и удалённо.
        </p>
        {SERVICE_GROUPS.map((g) => {
          const items = g.slugs.map((s) => all.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => !!p);
          if (!items.length) return null;
          return (
            <section key={g.h}>
              <h2 className="font-heading text-2xl sm:text-[28px] text-white mt-14 mb-6">{g.h}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((p) => (
                  <a key={p.slug} href={servicePath('ru', p.slug)} className="block p-6 hover:bg-white/[0.05] transition-colors" style={card}>
                    <h3 className="font-heading text-lg text-white mb-2">{p.name}</h3>
                    <p className="text-sm leading-relaxed text-white/55">{p.card}</p>
                  </a>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </ContentShell>
  );
}
