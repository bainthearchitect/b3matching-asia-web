import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Target, Compass, HeartHandshake } from 'lucide-react';
import { CORE_VALUES, METRICS, PACKAGES, WHO_WE_SERVE } from '../data/siteData';
import { KineticCounter, Reveal, PageShell } from '../components/MotionPrimitives';
import Globe3D from '../components/ui/Globe3D';
import ScrollkraftChapter from '../components/ScrollkraftChapter';
import StoryAssemblingGallery from '../components/ui/StoryAssemblingGallery';
import FaqAccordion from '../components/ui/FaqAccordion';
import { useLanguage } from '../context/LanguageContext';

export default function HomePage({ openDrawer }) {
  const { t } = useLanguage();
  const [packages, setPackages] = useState(PACKAGES);

  useEffect(() => {
    fetch('/api/packages')
      .then((r) => r.json())
      .then((d) => {
        if (d.ok && Array.isArray(d.packages) && d.packages.length) setPackages(d.packages);
      })
      .catch(() => {});
  }, []);

  return (
    <PageShell>
      {/* Full-bleed exact Krung-inspired B3matching Asia Cinematic Hero (3-slide misty wipe + clouds + rings + search + 8 cards) */}
      <div className="w-full">
        <iframe
          src="/cinematic.html?embed=1"
          title="B3matching Asia — Welcome to Vietnam"
          className="w-full border-0 block"
          style={{ height: '1650px', background: '#f7d9c6' }}
        />
      </div>

      {/* Metrics Strip */}
      <section className="py-12 px-5 sm:px-8 lg:px-14 border-t border-[#1d1a1c]/8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-5">
          {METRICS.map((m, idx) => (
            <Reveal key={m.label} delay={idx * 0.05}>
              <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-[#1d1a1c]/8 p-6 shadow-sm">
                <div className="font-serif-display text-4xl text-[#1d1a1c]">
                  <KineticCounter value={m.value} suffix={m.suffix} />
                </div>
                <div className="text-xs sm:text-sm font-medium text-[#5c5156] mt-1">{m.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Interactive NASA 3D Earth Globe Band */}
      <section className="py-16 lg:py-22 px-5 sm:px-8 lg:px-14">
        <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e4193b]">
              APAC Corridor Network
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-[#1d1a1c] leading-tight">
              Connecting Vietnam with India, Singapore &amp; Taiwan
            </h2>
            <p className="text-sm sm:text-base text-[#5c5156] leading-relaxed">
              Orbit the live 3D Earth globe, switch between daylight satellite and city night lights, and click any hub to explore how B3matching Asia bridges cross-border enterprises into Ho Chi Minh City and Hanoi.
            </p>
            <button
              onClick={() => openDrawer('APAC Corridor Briefing')}
              className="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f39419] text-white font-semibold text-sm hover:brightness-105 transition cursor-pointer"
            >
              {t('ctaDeck')} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-7">
            <Globe3D />
          </div>
        </div>
      </section>

      {/* Scrollkraft 4-Step Playbook */}
      <ScrollkraftChapter />

      {/* Scroll-Assembling Storytelling Photo Mosaic */}
      <StoryAssemblingGallery />

      {/* Mission, Vision & Core Values */}
      <section className="py-18 lg:py-22 px-5 sm:px-8 lg:px-14">
        <div className="max-w-7xl mx-auto">
          <Reveal className="max-w-2xl mb-12">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e4193b]">What We Do</span>
            <h2 className="font-serif-display text-3xl sm:text-4xl mt-2 text-[#1d1a1c]">
              Connecting businesses with the right opportunities, people &amp; ecosystems
            </h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Target, color: '#2a9eb8', title: 'Mission', body: 'Connect businesses with the right opportunities, people and ecosystems for sustainable growth in Vietnam.' },
              { icon: Compass, color: '#f39419', title: 'Vision', body: 'To build one of Asia’s leading business matching and growth solutions that accelerates market expansion and cross-border collaboration.' },
              { icon: HeartHandshake, color: '#e4193b', title: 'Core Values', values: CORE_VALUES },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <motion.div whileHover={{ y: -5 }} className="h-full rounded-3xl bg-white/85 border border-[#1d1a1c]/8 p-7 shadow-sm">
                  <item.icon className="w-7 h-7 mb-4" style={{ color: item.color }} />
                  <h3 className="font-serif-display text-2xl mb-2 text-[#1d1a1c]">{item.title}</h3>
                  {item.body && <p className="text-sm text-[#5c5156] leading-relaxed">{item.body}</p>}
                  {item.values && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {item.values.map((v) => (
                        <span key={v.title} className="rounded-full bg-[#f7d9c6]/60 px-3 py-1 text-xs font-medium text-[#1d1a1c]">
                          {v.title}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-16 px-5 sm:px-8 lg:px-14 border-y border-[#1d1a1c]/8 bg-[#fbe7da]/55">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2a9eb8]">Who We Serve</span>
              <h2 className="font-serif-display text-3xl sm:text-4xl mt-1 text-[#1d1a1c]">Built for high-growth FDI &amp; investors</h2>
            </div>
            <Link to="/sectors" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1d1a1c] hover:text-[#f39419] transition">
              Explore focus sectors <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {WHO_WE_SERVE.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.06}>
                <div className="rounded-3xl bg-white border border-[#1d1a1c]/8 p-6 h-full shadow-sm">
                  <div className="w-10 h-1 rounded-full mb-4" style={{ backgroundColor: w.accent }} />
                  <h3 className="font-serif-display text-xl text-[#1d1a1c]">{w.title}</h3>
                  <p className="text-sm text-[#5c5156] mt-2 leading-relaxed">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Live Packages Summary */}
      <section className="py-18 lg:py-22 px-5 sm:px-8 lg:px-14">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e4193b]">Packages</span>
            <h2 className="font-serif-display text-3xl sm:text-4xl mt-2 text-[#1d1a1c]">{t('packagesHeading')}</h2>
            <p className="text-[#5c5156] mt-2">{t('packagesSub')}</p>
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-3">
            {packages.map((pkg, idx) => (
              <Reveal key={pkg.id} delay={idx * 0.06}>
                <div
                  className={`h-full rounded-3xl p-7 flex flex-col border shadow-sm ${
                    pkg.featured ? 'bg-[#1d1a1c] text-white border-[#1d1a1c]' : 'bg-white border-[#1d1a1c]/10 text-[#1d1a1c]'
                  }`}
                >
                  <div className="text-xs font-semibold uppercase tracking-widest" style={{ color: pkg.featured ? '#f7c325' : '#f39419' }}>
                    {pkg.tier} · {pkg.badge}
                  </div>
                  <h3 className="font-serif-display text-2xl mt-2">{pkg.name}</h3>
                  <p className={`text-sm mt-2 ${pkg.featured ? 'text-white/75' : 'text-[#5c5156]'}`}>{pkg.idealFor}</p>
                  <ul className="mt-5 space-y-2.5 text-sm flex-1">
                    {pkg.features.slice(0, 5).map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#f39419]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/services"
                    className={`mt-7 inline-flex items-center justify-center gap-2 py-3 rounded-full text-sm font-semibold transition ${
                      pkg.featured ? 'bg-[#f39419] text-white hover:brightness-105' : 'bg-[#1d1a1c] text-white hover:bg-[#f39419]'
                    }`}
                  >
                    Compare full details <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-5 sm:px-8 lg:px-14 border-t border-[#1d1a1c]/8">
        <div className="max-w-4xl mx-auto">
          <Reveal className="text-center mb-10">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e4193b]">Quick Answers</span>
            <h2 className="font-serif-display text-3xl sm:text-4xl mt-2 text-[#1d1a1c]">Frequently asked questions</h2>
          </Reveal>
          <FaqAccordion />
        </div>
      </section>
    </PageShell>
  );
}
