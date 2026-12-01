import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ContentShell from '../../_components/content-shell';
import { ServiceView } from '../../_components/content-view';
import { getService, getServices, servicePath, SITE } from '@/lib/content';

export const dynamicParams = false;

export function generateStaticParams() {
  return getServices('ru').map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = getService('ru', params.slug);
  if (!page) return {};
  const url = SITE + servicePath('ru', page.slug);
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: url },
    openGraph: { title: page.title, description: page.description, url, type: 'website', locale: 'ru_RU', siteName: 'Verumpraxis', images: [{ url: '/images/og_image.png', width: 1200, height: 630 }] },
  };
}

export default function ServicePageRoute({ params }: { params: { slug: string } }) {
  const page = getService('ru', params.slug);
  if (!page) notFound();
  return (
    <ContentShell locale="ru">
      <ServiceView page={page} />
    </ContentShell>
  );
}
