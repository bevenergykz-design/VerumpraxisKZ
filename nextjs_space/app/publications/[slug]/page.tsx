import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ContentShell from '../../_components/content-shell';
import { ArticleView } from '../../_components/content-view';
import { articlePath, getArticle, getArticles, SITE } from '@/lib/content';

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles('ru').map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = getArticle('ru', params.slug);
  if (!a) return {};
  const url = SITE + articlePath('ru', a.slug);
  return {
    title: { absolute: a.title },
    description: a.description,
    alternates: { canonical: url },
    openGraph: { title: a.title, description: a.description, url, type: 'article', locale: 'ru_RU', siteName: 'Verumpraxis', publishedTime: a.published, modifiedTime: a.updated, images: [{ url: '/images/og_image.png', width: 1200, height: 630 }] },
  };
}

export default function ArticlePageRoute({ params }: { params: { slug: string } }) {
  const a = getArticle('ru', params.slug);
  if (!a) notFound();
  return (
    <ContentShell locale="ru">
      <ArticleView article={a} />
    </ContentShell>
  );
}
