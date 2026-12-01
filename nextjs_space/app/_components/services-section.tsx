'use client';

import { useState } from 'react';
import { useI18n } from '@/lib/i18n/context';
import { motion } from 'framer-motion';
import { Users, Globe, Monitor, User, TrendingUp, Calculator, Gavel, Building, Briefcase, Lightbulb, CheckCircle, Plus, Minus, ArrowRight } from 'lucide-react';

const ACCORDION_ICONS = [Users, Globe, Monitor, User, TrendingUp, Calculator, Gavel, Building, Briefcase, Lightbulb];

export interface ServiceGroup {
  h: string;
  items: { href: string; name: string; card: string }[];
}

const card = { backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 4 } as const;

// Russian homepage: every service is a link to its own landing page.
function ServiceLinks({ groups }: { groups: ServiceGroup[] }) {
  const { t } = useI18n();
  return (
    <section id="services" className="gradient-dark py-24 sm:py-28 md:py-36">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-[42px] text-white text-center mb-5">
          {t('services.title') ?? ''}
        </h2>
        <p className="text-center text-white/55 max-w-2xl mx-auto mb-14" style={{ fontFamily: "'Open Sans', sans-serif" }}>
          {t('services.subtitle') ?? ''}
        </p>
        {groups.map((g) => (
          <div key={g.h} className="mb-12">
            <h3 className="text-xs font-semibold tracking-[0.15em] uppercase mb-5" style={{ color: 'var(--vp-accent)', fontFamily: "'Open Sans', sans-serif" }}>{g.h}</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {g.items.map((it) => (
                <a key={it.href} href={it.href} className="group block p-6 hover:bg-white/[0.05] transition-colors" style={card}>
                  <span className="flex items-start justify-between gap-3 mb-2">
                    <span className="font-heading text-lg text-white">{it.name}</span>
                    <ArrowRight size={18} strokeWidth={1.5} className="mt-1 flex-shrink-0 transition-transform group-hover:translate-x-1" style={{ color: 'var(--vp-accent)' }} />
                  </span>
                  <span className="block text-sm leading-relaxed text-white/55" style={{ fontFamily: "'Open Sans', sans-serif" }}>{it.card}</span>
                </a>
              ))}
            </div>
          </div>
        ))}
        <div className="text-center">
          <a href="/services/" className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--vp-accent)', fontFamily: "'Open Sans', sans-serif" }}>
            {t('services.allLink') ?? ''} <ArrowRight size={16} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}

// Other languages: accordion. Every panel is in the HTML (hidden with CSS when
// closed), so crawlers see all services, not just the first one.
function ServiceAccordion() {
  const { t } = useI18n();
  const [openIndices, setOpenIndices] = useState<Set<number>>(new Set([0]));
  const tabs = t('services.tabs') ?? [];

  const toggle = (i: number) => {
    setOpenIndices(prev => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <section id="services" className="gradient-dark py-24 sm:py-28 md:py-36">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
        <motion.h2
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="font-heading text-3xl sm:text-4xl md:text-[42px] text-white text-center mb-14 sm:mb-16"
        >
          {t('services.title') ?? ''}
        </motion.h2>

        <div className="space-y-3">
          {Array.isArray(tabs) && tabs.map((tab: any, i: number) => {
            const Icon = ACCORDION_ICONS?.[i] ?? Briefcase;
            const isOpen = openIndices.has(i);
            return (
              <div
                key={i}
                style={{
                  backgroundColor: isOpen ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 4,
                  overflow: 'hidden',
                }}
              >
                <button
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center gap-3 sm:gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left transition-colors duration-300 hover:bg-white/[0.03]"
                >
                  <Icon size={22} strokeWidth={1.5} className="flex-shrink-0" style={{ color: 'var(--vp-accent)' }} />
                  <h3
                    className="flex-1 text-white/90"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 600, fontSize: 'clamp(18px, 2.5vw, 20px)' }}
                  >
                    {tab?.fullName ?? tab?.name ?? ''}
                  </h3>
                  {isOpen ? <Minus size={20} strokeWidth={1.5} className="text-white/40" /> : <Plus size={20} strokeWidth={1.5} className="text-white/40" />}
                </button>
                <div className="px-5 sm:px-6 pb-6 pt-1" style={{ display: isOpen ? 'block' : 'none' }}>
                  <p className="text-sm sm:text-base leading-relaxed text-white/55 mb-6" style={{ fontFamily: "'Open Sans', sans-serif" }}>{tab?.desc ?? ''}</p>
                  {tab?.itemsIntro && (
                    <p className="text-xs sm:text-sm font-semibold text-white/65 mb-3" style={{ fontFamily: "'Open Sans', sans-serif" }}>{tab.itemsIntro}</p>
                  )}
                  <ul className="space-y-3 mb-6">
                    {Array.isArray(tab?.items) && tab.items.map((item: string, j: number) => (
                      <li key={j} className="flex items-start gap-3">
                        <CheckCircle size={16} strokeWidth={1.5} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--vp-accent)' }} />
                        <span className="text-sm leading-relaxed text-white/60" style={{ fontFamily: "'Open Sans', sans-serif" }}>{item ?? ''}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => document?.querySelector?.('#contact')?.scrollIntoView?.({ behavior: 'smooth' })}
                    className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3"
                    style={{ color: 'var(--vp-accent)', fontFamily: "'Open Sans', sans-serif" }}
                  >
                    {t('services.discussProject') ?? ''}
                    <ArrowRight size={16} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function ServicesSection({ groups }: { groups?: ServiceGroup[] }) {
  const { locale } = useI18n();
  if (locale === 'ru' && groups && groups.length > 0) return <ServiceLinks groups={groups} />;
  return <ServiceAccordion />;
}
