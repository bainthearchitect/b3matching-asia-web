import React, { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Search, Users2, Briefcase, Rocket } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const CHAPTERS = [
  {
    id: 'discover',
    step: '01',
    icon: Search,
    accent: '#43c0dc',
    title: 'Market Intelligence & Legal Clarity',
    desc: 'We map competitors, entry barriers, regulatory nuances, and buyer personas across Ho Chi Minh City and Hanoi before you commit capital.',
    image: '/images/08-ho-chi-minh-city-skyline-at-night.jpg',
    caption: 'Ho Chi Minh City Commercial Hub',
  },
  {
    id: 'match',
    step: '02',
    icon: Users2,
    accent: '#ffd93b',
    title: 'High-Trust Partner Matching',
    desc: 'Direct warm introductions to telecom operators, banks, aviation leaders, hospitals, and enterprise buyers — briefed and coordinated end-to-end.',
    image: '/images/02-meeting-at-psd.jpg',
    caption: 'Partner Meeting at PSD, HCMC',
  },
  {
    id: 'represent',
    step: '03',
    icon: Briefcase,
    accent: '#e4193b',
    title: 'On-Ground Commercial Execution',
    desc: 'We act as your local commercial representative — building pipeline, supporting negotiations, conducting site visits, and reporting monthly to HQ.',
    image: '/images/03-mobifone-visit.jpg',
    caption: 'MobiFone Site Visit, HCMC',
  },
  {
    id: 'scale',
    step: '04',
    icon: Rocket,
    accent: '#43c0dc',
    title: 'Cross-Border APAC Scaling',
    desc: 'Expand through flagship summits, business delegations, and talent readiness programs connecting India, Singapore, Taiwan, and Vietnam.',
    image: '/images/01-b3matching-team-at-the-world-mobile-broa.jpg',
    caption: 'World Mobile Broadband, Cloud & AI Summit 2026',
    objectPosition: '50% 78%',
  },
];

export default function ScrollkraftChapter() {
  const { t } = useLanguage();
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(CHAPTERS.length - 1, Math.max(0, Math.floor(latest * CHAPTERS.length)));
    setActiveIdx(idx);
  });

  const active = CHAPTERS[activeIdx];

  return (
    <section ref={containerRef} className="py-20 lg:py-28 bg-[var(--canvas)] border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="inline-block rounded-full bg-[#e4193b]/10 text-[#e4193b] text-xs font-bold uppercase tracking-widest px-3 py-1">
            Scrollkraft Playbook
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl mt-3 tracking-tight">
            {t('storyHeading')}
          </h2>
          <p className="text-[var(--ink-muted)] mt-2 text-base sm:text-lg leading-relaxed">{t('storySub')}</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Scrolling Narrative Chapters */}
          <div className="lg:col-span-6 space-y-6 lg:space-y-20">
            {CHAPTERS.map((ch, idx) => {
              const isActive = idx === activeIdx;
              const Icon = ch.icon;
              return (
                <motion.div
                  key={ch.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  initial={{ opacity: 0.7, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.45 }}
                  className={`rounded-3xl p-7 border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[var(--surface-elevated)] border-[#e4193b] shadow-xl'
                      : 'bg-[var(--surface)] border-[var(--border)] opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-10 h-10 rounded-2xl flex items-center justify-center text-white font-bold shadow-sm"
                      style={{ backgroundColor: ch.accent === '#ffd93b' ? '#d9a400' : ch.accent }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-[var(--ink-muted)]">STEP {ch.step}</span>
                  </div>
                  <h3 className="font-display font-extrabold text-2xl tracking-tight">{ch.title}</h3>
                  <p className="text-sm sm:text-base text-[var(--ink-muted)] mt-2 leading-relaxed max-w-prose">
                    {ch.desc}
                  </p>
                  {/* Mobile inline image fallback */}
                  <div className="lg:hidden mt-4 rounded-2xl overflow-hidden aspect-[16/10] border border-[var(--border)]">
                    <img src={ch.image} alt={ch.caption} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Sticky Visual Frame (Desktop) */}
          <div className="hidden lg:block lg:col-span-6 sticky top-28">
            <div className="rounded-3xl overflow-hidden border border-[var(--border)] bg-[#0f111a] shadow-2xl">
              <div className="relative aspect-[4/3] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active.id}
                    src={active.image}
                    alt={active.caption}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    style={{ objectPosition: active.objectPosition || '50% 35%' }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-[#ffd93b]">
                    Chapter {active.step} · {active.id}
                  </div>
                  <div className="font-display font-bold text-lg mt-0.5">{active.caption}</div>
                </div>
              </div>

              {/* Progress indicator strip */}
              <div className="p-4 flex items-center gap-2 bg-[var(--surface-elevated)]">
                {CHAPTERS.map((c, idx) => (
                  <button
                    key={c.id}
                    onClick={() => setActiveIdx(idx)}
                    className="flex-1 h-1.5 rounded-full overflow-hidden bg-[var(--surface)] cursor-pointer"
                    aria-label={`View step ${c.step}`}
                  >
                    <motion.div
                      className="h-full"
                      style={{ backgroundColor: idx <= activeIdx ? '#e4193b' : 'transparent' }}
                      animate={{ width: idx <= activeIdx ? '100%' : '0%' }}
                      transition={{ duration: 0.3 }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
