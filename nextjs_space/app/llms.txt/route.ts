// /llms.txt for AI answer engines (ChatGPT, Perplexity, Google AI Overviews).
// Generated at build time from the same content as the pages, so it never
// drifts from the site.
import { articlePath, getArticles, getService, servicePath, SERVICE_GROUPS, SITE } from '@/lib/content';
import { TEAM } from '@/lib/content/team';

export const dynamic = 'force-static';

export function GET() {
  const lines: string[] = [
    '# Verumpraxis',
    '',
    '> Verumpraxis (Верумпраксис) — юридическая фирма в Алматы, Казахстан. Юридическое сопровождение бизнеса; помощь иностранным компаниям и инвесторам при входе в Казахстан (ТОО с иностранным участием, МФЦА, Astana Hub, ВНЖ и РВП, банковские счета); выход казахстанских предпринимателей на рынок США; налоги США для иностранных владельцев компаний и нерезидентов; КИК и налоги Казахстана; налоговые заключения; международные договоры и споры. Налоги Казахстана и США ведёт одна команда.',
    '',
    '## Контакты',
    '',
    '- Адрес: Алматы, ул. Кожабекова 19, 4 этаж, офис 8 (050040)',
    '- Телефон / WhatsApp: +7 707 250 66 80',
    '- Email: info@verumpraxis.kz',
    '- Telegram: @verumpraxis',
    '- Языки: русский, казахский, английский, китайский',
    '- Работаем онлайн и в офисе в Алматы',
    '',
  ];

  for (const g of SERVICE_GROUPS) {
    lines.push(`## Услуги: ${g.h}`, '');
    for (const slug of g.slugs) {
      const p = getService('ru', slug);
      if (p) lines.push(`- [${p.name}](${SITE}${servicePath('ru', p.slug)}): ${p.card}`);
    }
    lines.push('');
  }

  lines.push('## Статьи', '');
  for (const a of getArticles('ru')) lines.push(`- [${a.h1}](${SITE}${articlePath('ru', a.slug)}): ${a.card}`);
  lines.push('');

  lines.push('## Команда', '');
  for (const p of TEAM) lines.push(`- ${p.name.ru} — ${p.role.ru}. ${p.spec.ru}.`);
  lines.push('', `Подробнее: ${SITE}/team/`, '');

  lines.push('## Другие страницы', '');
  lines.push(`- Все услуги: ${SITE}/services/`);
  lines.push(`- Публикации: ${SITE}/publications/`);
  lines.push(`- English: ${SITE}/en/`);
  lines.push(`- Қазақша: ${SITE}/kz/`);
  lines.push(`- 中文: ${SITE}/zh/`);
  lines.push('');

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
