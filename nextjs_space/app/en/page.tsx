import type { Metadata } from 'next';
import ClientApp from '../_components/client-app';
import { HOME_LANGUAGES } from '@/lib/content';


const LANGUAGES = HOME_LANGUAGES;

export const metadata: Metadata = {
  title: {
    absolute: 'Law Firm in Almaty for Business and Foreign Companies | Verumpraxis',
  },
  description:
    'Law firm in Almaty, Kazakhstan: company formation with foreign shareholders, AIFC, residence permits, Kazakhstan and US tax, contracts and disputes.',
  alternates: {
    canonical: 'https://verumpraxis.kz/en/',
    languages: LANGUAGES,
  },
  openGraph: {
    title: 'Law Firm in Almaty for Business and Foreign Companies | Verumpraxis',
    description:
      'English speaking lawyers in Almaty, Kazakhstan. Legal services for international investors and businesses: corporate law, M&A, tax, AIFC, dispute resolution, employment law, IP and digital law across Kazakhstan and Central Asia.',
    url: 'https://verumpraxis.kz/en/',
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['ru_RU', 'kk_KZ', 'zh_CN'],
    siteName: 'Verumpraxis',
    images: [{ url: '/images/og_image.png', width: 1200, height: 630, alt: 'Verumpraxis — law firm in Almaty, Kazakhstan' }],
  },
};

export default function EnglishHome() {
  return <ClientApp initialLocale="en" />;
}
