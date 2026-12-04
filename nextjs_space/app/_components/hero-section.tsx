'use client';

import { useI18n } from '@/lib/i18n/context';

// First screen: headline, one plain-language paragraph, two actions, and three
// verifiable facts about the team (no stat counters, no eyebrow label).
export default function HeroSection() {
  const { t } = useI18n();
  const facts = t('hero.facts') ?? [];

  return (
    <section
      className="relative min-h-screen flex flex-col z-[1]"
      style={{
        background: 'radial-gradient(ellipse at 70% 50%, #1D4E5F 0%, #0D2B36 70%)',
        paddingTop: 72,
      }}
    >
      <div className="relative z-10 max-w-[1100px] w-full mx-auto px-5 sm:px-8 py-16 sm:py-24 md:py-32 flex-1 flex flex-col justify-center">
        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[56px] text-white leading-[1.15] mb-6 sm:mb-8 max-w-4xl whitespace-pre-line">
          {t('hero.title') ?? ''}
        </h1>

        <p
          className="text-base md:text-lg max-w-2xl mb-10 sm:mb-12 text-white/75 leading-relaxed"
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        >
          {t('hero.subtitle') ?? ''}
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#contact"
            className="flex items-center justify-center px-8 py-3.5 font-semibold text-white transition-[filter] duration-200 hover:brightness-110 text-sm sm:text-base"
            style={{ backgroundColor: 'var(--vp-accent)', borderRadius: 4, fontFamily: "'Open Sans', sans-serif" }}
          >
            {t('hero.cta') ?? ''}
          </a>
          <a
            href="#services"
            className="flex items-center justify-center px-8 py-3.5 font-semibold text-white border border-white/25 hover:border-white/50 transition-colors duration-200 text-sm sm:text-base"
            style={{ borderRadius: 4, fontFamily: "'Open Sans', sans-serif" }}
          >
            {t('hero.cta2') ?? ''}
          </a>
        </div>
      </div>

      {Array.isArray(facts) && facts.length > 0 && (
        <div className="relative z-10 mt-auto" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <ul className="max-w-[1100px] mx-auto grid md:grid-cols-3" style={{ fontFamily: "'Open Sans', sans-serif" }}>
            {facts.map((fact: string, i: number) => (
              <li
                key={i}
                className={`px-5 sm:px-8 py-4 md:py-5 text-sm leading-relaxed text-white/70 ${
                  i > 0 ? 'border-t md:border-t-0 md:border-l border-white/10' : ''
                }`}
              >
                {fact}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
