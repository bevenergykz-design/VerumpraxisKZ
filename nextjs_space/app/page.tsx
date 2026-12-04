import ClientApp from './_components/client-app';
import { getServices, servicePath, SERVICE_GROUPS } from '@/lib/content';

// Russian homepage: services are real links to landing pages. Only names and
// one-line cards go to the client bundle, not the full page texts.
export default function Home() {
  const all = getServices('ru');
  const serviceGroups = SERVICE_GROUPS.map((g) => ({
    h: g.h,
    items: g.slugs
      .map((s) => all.find((p) => p.slug === s))
      .filter((p): p is NonNullable<typeof p> => !!p)
      .map((p) => ({ href: servicePath('ru', p.slug), name: p.name, card: p.card })),
  })).filter((g) => g.items.length > 0);

  // Locked to Russian: a language remembered from /en/ or /kz/ must not
  // switch this page after it loads.
  return <ClientApp initialLocale="ru" serviceGroups={serviceGroups} />;
}
