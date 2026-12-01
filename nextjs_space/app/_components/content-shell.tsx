'use client';

import { I18nProvider } from '@/lib/i18n/context';
import type { Locale } from '@/lib/i18n/translations';
import Header from './header';
import FooterSection from './footer-section';
import FloatingButtons from './floating-buttons';
import ScrollProgress from './scroll-progress';

// Chrome (header, footer, floating buttons) around server-rendered content.
// The page body is passed in as children, so it stays plain static HTML.
export default function ContentShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <I18nProvider initialLocale={locale}>
      <ScrollProgress />
      <Header />
      <main style={{ paddingTop: 72 }}>{children}</main>
      <FooterSection />
      <FloatingButtons />
    </I18nProvider>
  );
}
