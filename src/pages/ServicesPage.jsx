import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { PACKAGES } from '../data/siteData';
import { PageShell, Reveal } from '../components/MotionPrimitives';
import ReadinessQuiz from '../components/ReadinessQuiz';
import BorderBeam from '../components/ui/BorderBeam';
import TiltedCard3D from '../components/ui/TiltedCard3D';
import PeachHero from '../components/ui/PeachHero';
import FaqAccordion from '../components/ui/FaqAccordion';

export default function ServicesPage({ openDrawer }) {
  const [packages, setPackages] = useState(PACKAGES);
  const [selectedTier, setSelectedTier] = useState('standard');
  const [includeAddOn, setIncludeAddOn] = useState(true);

  useEffect(() => {
    fetch('/api/packages')
      .then((r) => r.json())
      .then((d) => {
        if (d.ok && Array.isArray(d.packages) && d.packages.length) setPackages(d.packages);
      })
      .catch(() => {});
  }, []);

  const activePkg = packages.find((p) => p.id === selectedTier) || packages[1];

  return (
    <PageShell>
      <PeachHero
        videoSrc="/videos/services-hero.mp4"
        posterSrc="/images/bg/services-hero.jpg"
        alt="Minimalist executive travertine and smoked glass boardroom atrium"
        eyebrow="Packages & Pricing Models"
        titleLines={['MARKET', 'PACKAGES']}
        subtitle="Three structured ways to work with B3matching Asia — from a rapid one-time diagnostic scan to a dedicated local commercial representative."
      />

      {/* Interactive Tier Selector */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div className="inline-flex rounded-full bg-[var(--surface)] border border-[var(--border)] p-1.5">
              {packages.map((pkg) => {
                const isActive = pkg.id === selectedTier;
                return (
                  <button
                    key={pkg.id}
                    onClick={() => setSelectedTier(pkg.id)}
                    className={`relative px-5 py-2 rounded-full text-sm font-bold transition cursor-pointer ${
                      isActive ? 'text-[#16171f]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="pkg-tier-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#ffd93b]"
                      />
                    )}
                    <span className="relative z-10">{pkg.tier}</span>
                  </button>
                );
              })}
            </div>

            {selectedTier === 'standard' && (
              <label className="inline-flex items-center gap-2.5 text-sm font-semibold cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeAddOn}
                  onChange={(e) => setIncludeAddOn(e.target.checked)}
                  className="w-4 h-4 accent-[#e4193b]"
                />
                Include 5-Target Executive Meeting Add-On
              </label>
            )}
          </div>

          {/* All 3 cards grid */}
          <div className="grid gap-6 lg:grid-cols-3">
            {packages.map((pkg) => {
              const highlighted = pkg.id === selectedTier;
              return (
                <TiltedCard3D key={pkg.id} className="h-full rounded-3xl" maxTilt={5}>
                  <div className="relative h-full rounded-3xl">
                    {highlighted && <BorderBeam />}
                    <motion.div
                      onClick={() => setSelectedTier(pkg.id)}
                      className={`relative z-10 h-full rounded-3xl p-7 border transition-all cursor-pointer flex flex-col ${
                        highlighted
                          ? 'bg-[#10121b] text-white border-transparent shadow-2xl'
                          : 'bg-[var(--surface)] border-[var(--border)]'
                      }`}
                    >
                      <div className="text-xs font-bold uppercase tracking-widest" style={{ color: pkg.accent }}>
                        {pkg.tier} · {pkg.badge}
                      </div>
                      <h2 className="font-display font-extrabold text-2xl mt-2">{pkg.name}</h2>
                      <p className={`text-sm mt-2 ${highlighted ? 'text-white/75' : 'text-[var(--ink-muted)]'}`}>{pkg.idealFor}</p>

                      <ul className="mt-6 space-y-3 text-sm flex-1">
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: pkg.accent }} />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      {pkg.addOn && (
                        <div
                          className={`mt-5 rounded-2xl p-4 text-xs border transition ${
                            pkg.id === 'standard' && includeAddOn
                              ? 'bg-[#ffd93b]/15 border-[#ffd93b]/50'
                              : 'bg-white/5 border-[var(--border)] opacity-75'
                          }`}
                        >
                          <div className="font-bold flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-[#ffd93b]" /> Add-on: {pkg.addOn.title}
                          </div>
                          <p className="mt-1 opacity-85 leading-relaxed">{pkg.addOn.detail}</p>
                        </div>
                      )}

                      <p className={`mt-5 text-xs ${highlighted ? 'text-white/60' : 'text-[var(--ink-muted)]'}`}>{pkg.footnote}</p>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openDrawer(`${pkg.tier} · ${pkg.name}${pkg.id === 'standard' && includeAddOn ? ' (+5-Target Add-On)' : ''}`);
                        }}
                        className={`mt-6 w-full py-3 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
                          highlighted ? 'bg-[#ffd93b] text-[#16171f] hover:brightness-95' : 'bg-[#e4193b] text-white hover:bg-[#be1230]'
                        }`}
                      >
                        Inquire about {pkg.tier} <ArrowRight className="w-4 h-4" />
                      </button>
                    </motion.div>
                  </div>
                </TiltedCard3D>
              );
            })}
          </div>

          <p className="text-xs text-[var(--ink-muted)] mt-6 text-center">
            Selected spotlight: <b>{activePkg.tier} — {activePkg.name}</b>. Meeting outcomes and conversion depend on market fit, target availability and client readiness.
          </p>
        </div>
      </section>

      {/* Interactive Readiness Wizard */}
      <section id="readiness" className="py-16 lg:py-20 bg-[var(--surface)] border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-10">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl">Not sure which tier fits?</h2>
            <p className="text-[var(--ink-muted)] mt-2">
              Complete our 4-step readiness assessment powered by our Node.js advisory engine.
            </p>
          </Reveal>
          <ReadinessQuiz onSelectPackage={(label) => openDrawer(label)} />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-20 border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-10">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#e4193b]">FAQ</span>
            <h2 className="font-display font-extrabold text-3xl mt-2">Common Engagement Questions</h2>
          </Reveal>
          <FaqAccordion />
        </div>
      </section>
    </PageShell>
  );
}
