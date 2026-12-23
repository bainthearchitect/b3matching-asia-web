import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SECTORS, WHO_WE_SERVE, ACTIVITIES } from '../data/siteData';
import { PageShell, Reveal } from '../components/MotionPrimitives';
import PeachHero from '../components/ui/PeachHero';
import ImageLightbox from '../components/ui/ImageLightbox';

export default function SectorsPage({ openDrawer }) {
  const [activeSector, setActiveSector] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  const visibleSectors = activeSector === 'all' ? SECTORS : SECTORS.filter((s) => s.id === activeSector);

  return (
    <PageShell>
      <PeachHero
        videoSrc="/videos/sectors-hero.mp4"
        posterSrc="/images/bg/sectors-hero.jpg"
        alt="Modern corporate skyline towers rising in mist with distant aircraft"
        eyebrow="Ecosystem & Focus Sectors"
        titleLines={['FOCUS', 'SECTORS']}
        subtitle="Deep enterprise relationships spanning Aviation, BFSI, Government, Hospitals & Healthcare, and Start-ups — bridging Vietnam with India, Singapore, and Taiwan."
      />

      {/* Interactive Sector Filter */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            <button
              onClick={() => setActiveSector('all')}
              className={`px-4 py-2 rounded-full text-sm font-bold transition cursor-pointer ${
                activeSector === 'all'
                  ? 'bg-[#e4193b] text-white'
                  : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              All Sectors ({SECTORS.length})
            </button>
            {SECTORS.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveSector(s.id)}
                className={`px-4 py-2 rounded-full text-sm font-bold transition cursor-pointer ${
                  activeSector === s.id
                    ? 'bg-[#43c0dc] text-[#082c36]'
                    : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>

          <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visibleSectors.map((sector) => (
                <motion.article
                  key={sector.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -6 }}
                  className="rounded-3xl bg-[var(--surface)] border border-[var(--border)] p-7 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#43c0dc]/15 text-[#43c0dc] text-xs font-bold px-3 py-1">
                      {sector.tag}
                    </span>
                    <h2 className="font-display font-extrabold text-2xl mt-3">{sector.name}</h2>
                    <p className="text-sm text-[var(--ink-muted)] mt-2 leading-relaxed">{sector.summary}</p>
                    <ul className="mt-4 space-y-2 text-xs font-semibold">
                      {sector.capabilities.map((c) => (
                        <li key={c} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#e4193b]" /> {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={() => openDrawer(`${sector.name} Sector Entry`)}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#e4193b] hover:underline w-fit cursor-pointer"
                  >
                    Discuss {sector.name} opportunities <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-16 bg-[var(--surface)] border-y border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#e4193b]">Client Profiles</span>
            <h2 className="font-display font-extrabold text-3xl mt-1">Who We Serve</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {WHO_WE_SERVE.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.08}>
                <div className="rounded-3xl bg-[var(--surface-elevated)] border border-[var(--border)] p-6 h-full">
                  <div className="w-10 h-1.5 rounded-full mb-4" style={{ backgroundColor: w.accent }} />
                  <h3 className="font-display font-bold text-lg">{w.title}</h3>
                  <p className="text-sm text-[var(--ink-muted)] mt-2 leading-relaxed">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-Border Field Activities */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#43c0dc]">Field Activities</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl mt-1">
              Events, site visits &amp; cross-border missions
            </h2>
            <p className="text-[var(--ink-muted)] mt-2">
              Real execution across HCMC, Hanoi, India, Singapore, and Taiwan.
            </p>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {ACTIVITIES.map((act, idx) => (
              <Reveal key={act.title} delay={idx * 0.04}>
                <motion.div
                  whileHover={{ y: -6 }}
                  onClick={() => setLightboxIdx(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setLightboxIdx(idx);
                  }}
                  className="h-full rounded-3xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden flex flex-col group cursor-pointer"
                >
                  {act.image && (
                    <div className="relative aspect-[4/3] overflow-hidden bg-black/20">
                      <img
                        src={act.image}
                        alt={act.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                        <span className="rounded-full bg-[#ffd93b]/20 text-[#8a6a00] dark:text-[#ffd93b] px-2 py-0.5 font-semibold">{act.category}</span>
                        <span className="inline-flex items-center gap-1 text-[var(--ink-muted)] truncate">
                          <MapPin className="w-3 h-3 shrink-0" /> {act.location}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-sm mt-2.5 leading-snug">{act.title}</h3>
                      <p className="text-[11px] text-[var(--ink-muted)] mt-1.5 leading-relaxed">{act.desc}</p>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
          <ImageLightbox
            items={ACTIVITIES}
            index={lightboxIdx}
            onClose={() => setLightboxIdx(-1)}
            onNavigate={setLightboxIdx}
          />
        </div>
      </section>
    </PageShell>
  );
}
