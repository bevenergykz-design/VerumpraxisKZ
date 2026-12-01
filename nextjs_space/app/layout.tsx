import type { Metadata } from 'next';
import './globals.css';
import { getServices, HOME_LANGUAGES, servicePath } from '@/lib/content';

export const metadata: Metadata = {
  metadataBase: new URL('https://verumpraxis.kz'),
  title: {
    default: 'Юридические услуги для бизнеса в Алматы — Verumpraxis',
    template: '%s | Verumpraxis',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  description: 'Юридическая фирма в Алматы: сопровождение бизнеса, регистрация ТОО с иностранным участием, МФЦА, выход на рынок США, налоги США и КИК, договоры и споры.',
  openGraph: {
    title: 'Юридические услуги для бизнеса в Алматы — Verumpraxis',
    description: 'Сопровождение бизнеса, иностранные компании и инвесторы в Казахстане, выход на рынок США, налоги Казахстана и США в одной команде.',
    images: [{ url: '/images/og_image.png', width: 1200, height: 630, alt: 'Verumpraxis — юридическая фирма в Алматы' }],
    type: 'website',
    locale: 'ru_RU',
    alternateLocale: ['en_US', 'kk_KZ', 'zh_CN'],
    siteName: 'Verumpraxis',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // Homepage canonical + hreflang. Every other page sets its own canonical.
  alternates: {
    canonical: 'https://verumpraxis.kz/',
    languages: HOME_LANGUAGES,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="google-site-verification" content="bboY_ALC-2rVj72g0ZUrN0y56JcCznSNHOs9b4BXfhE" />
        <meta name="yandex-verification" content="22a7fce8568c34e6" />
        <style
          dangerouslySetInnerHTML={{
            __html: `
              [style*="opacity:0"], [style*="opacity: 0"] {
                opacity: 1 !important;
                transform: none !important;
              }
            `,
          }}
        />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-Z0YL95T9MS" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-Z0YL95T9MS');
            `,
          }}
        />
        {/* Yandex.Metrika counter 113697545. No <noscript> pixel: Next.js auto-preloads
            its <img>, which would send a second hit on every visit. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();
              for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
              k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
              (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
              ym(113697545, "init", {
                clickmap: true,
                trackLinks: true,
                accurateTrackBounce: true,
                webvisor: true
              });
            `,
          }}
        />
      </head>
      <body className="font-body antialiased">
        {children}
        <SchemaMarkup />
      </body>
    </html>
  );
}

function SchemaMarkup() {
  const siteUrl = 'https://verumpraxis.kz';
  const logoUrl = `${siteUrl}/images/logo.png`;

  const firm = {
    '@type': 'LegalService',
    name: 'Verumpraxis',
    alternateName: 'Верумпраксис',
    url: `${siteUrl}/`,
    logo: logoUrl,
    image: `${siteUrl}/images/og_image.png`,
    telephone: '+77072506680',
    email: 'info@verumpraxis.kz',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Кожабекова 19, 4 этаж, офис 8',
      addressLocality: 'Алматы',
      addressRegion: 'Алматы',
      postalCode: '050040',
      addressCountry: 'KZ',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 43.2007061, longitude: 76.8956557 },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '10:00',
      closes: '19:00',
    },
    sameAs: [
      'https://www.youtube.com/channel/UCIK_cLugg7uYfo9krFh9_XQ',
      'https://www.instagram.com/verumpraxis',
      'https://www.tiktok.com/@verumpraxis_kz',
      'https://t.me/verumpraxis',
      'https://maps.google.com/?cid=14520602359486416757',
    ],
  };

  const schemas = [
    {
      '@context': 'https://schema.org',
      ...firm,
      '@id': `${siteUrl}/#firm`,
      description: 'Юридическая фирма в Алматы. Юридическое сопровождение бизнеса, регистрация ТОО с иностранным участием, компании в МФЦА и Astana Hub, ВНЖ и РВП для предпринимателей, выход на рынок США, налоги и отчётность в США, КИК, налоговые заключения, международные договоры и споры.',
      areaServed: [{ '@type': 'Country', name: 'Kazakhstan' }, { '@type': 'Country', name: 'United States' }],
      availableLanguage: ['Russian', 'Kazakh', 'English', 'Chinese'],
      foundingDate: '2023',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Юридические услуги',
        itemListElement: getServices('ru').map((p) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: p.name, description: p.card, url: siteUrl + servicePath('ru', p.slug) },
        })),
      },
      knowsAbout: [
        'Юридическое сопровождение бизнеса', 'Регистрация ТОО с иностранным участием', 'МФЦА', 'AIFC', 'Astana Hub',
        'ВНЖ и РВП для бизнес-иммигрантов', 'Выход на рынок США', 'Налоги США для нерезидентов', 'Форма 5472',
        'КИК', 'Налоговое заключение', 'Международные договоры', 'Арбитраж', 'Корпоративные споры',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: 'Verumpraxis',
      url: `${siteUrl}/`,
      inLanguage: 'ru',
      publisher: { '@id': `${siteUrl}/#firm` },
    },
  ];

  return (
    <>
      {schemas?.map?.((schema: any, i: number) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}