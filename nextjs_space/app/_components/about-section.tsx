'use client';

import { useI18n } from '@/lib/i18n/context';

export default function AboutSection() {
  const { t } = useI18n();

  return (
    <section id="mission" className="gradient-dark py-24 sm:py-28 md:py-36">
      <div className="max-w-[1000px] mx-auto px-5 sm:px-8">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-[42px] text-white mb-10 sm:mb-12">
          {t('about.title') ?? ''}
        </h2>

        <div className="space-y-5 text-base sm:text-[17px] max-w-3xl leading-relaxed" style={{ color: 'var(--vp-text-light)' }}>
          <p>{t('about.p1') ?? ''}</p>
          <p>{t('about.p2') ?? ''}</p>
          <p>{t('about.p3') ?? ''}</p>
        </div>

        <p
          className="mt-12 sm:mt-14 max-w-3xl pl-6 font-heading text-xl sm:text-2xl text-white leading-relaxed"
          style={{ borderLeft: '3px solid var(--vp-accent)' }}
        >
          {t('about.mission') ?? ''}
        </p>
      </div>
    </section>
  );
}
