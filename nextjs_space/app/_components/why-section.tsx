'use client';

import { useI18n } from '@/lib/i18n/context';

// Plain two-column list: heading and one or two sentences per reason.
// No icons, no card boxes, no hover lift.
export default function WhySection() {
  const { t } = useI18n();
  const cards = t('why.cards') ?? [];

  return (
    <section id="why" className="gradient-dark py-24 sm:py-28 md:py-36">
      <div className="max-w-[1000px] mx-auto px-5 sm:px-8">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-[42px] text-white mb-12 sm:mb-16">
          {t('why.title') ?? ''}
        </h2>
        <div className="grid md:grid-cols-2 gap-x-14">
          {Array.isArray(cards) && cards.map((card: any, i: number) => (
            <div key={i} className="py-6 border-t border-white/10">
              <h3 className="font-heading text-xl text-white mb-2">{card?.title ?? ''}</h3>
              <p className="text-[15px] leading-relaxed text-white/65" style={{ fontFamily: "'Open Sans', sans-serif" }}>
                {card?.text ?? ''}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
