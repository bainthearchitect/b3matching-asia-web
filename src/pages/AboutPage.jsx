import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Mail, MapPin, ShieldCheck, Globe2, Users, Award } from 'lucide-react';
import { BRAND, CORE_VALUES } from '../data/siteData';
import { PageShell, Reveal } from '../components/MotionPrimitives';
import PeachHero from '../components/ui/PeachHero';

const WHY_PILLARS = [
  { icon: Award, title: '10+ Years Experience', desc: 'Hands-on Vietnam technology and enterprise business development track record.', color: '#43c0dc' },
  { icon: Users, title: '30+ Years Partner Network', desc: 'Our partners bring over 30 years of deep commercial relationships in Vietnam.', color: '#ffd93b' },
  { icon: ShieldCheck, title: 'Diverse Ecosystem', desc: 'Trusted connections spanning enterprises, SMEs, and FDI companies.', color: '#e4193b' },
  { icon: Globe2, title: 'Vietnam + APAC Execution', desc: 'Deep local market nuance paired with clear English-speaking headquarters reporting.', color: '#43c0dc' },
];

export default function AboutPage({ openDrawer }) {
  return (
    <PageShell>
      <PeachHero
        videoSrc="/videos/about-hero.mp4"
        posterSrc="/images/bg/about-hero.jpg"
        alt="Minimalist concrete and walnut architectural gallery corridor"
        eyebrow="Why B3matching Asia"
        titleLines={['ABOUT', 'US']}
        subtitle="Your Vietnam commercial partner, not just a consultant. Bridging strategy and execution across HCMC and Hanoi."
      />

      {/* Why pillars */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_PILLARS.map((p, idx) => (
            <Reveal key={p.title} delay={idx * 0.08}>
              <motion.div whileHover={{ y: -6 }} className="h-full rounded-3xl bg-[var(--surface)] border border-[var(--border)] p-6">
                <p.icon className="w-8 h-8 mb-4" style={{ color: p.color }} />
                <h2 className="font-display font-bold text-lg">{p.title}</h2>
                <p className="text-sm text-[var(--ink-muted)] mt-2 leading-relaxed">{p.desc}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Leadership Spotlight */}
      <section className="py-16 bg-[var(--surface)] border-y border-[var(--border)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-[var(--surface-elevated)] border border-[var(--border)] p-8 sm:p-10 grid gap-8 md:grid-cols-12 items-center shadow-lg">
              <div className="md:col-span-4 flex flex-col items-center text-center">
                <div className="w-36 h-36 rounded-full bg-gradient-to-br from-[#e4193b] via-[#ffd93b] to-[#43c0dc] p-1 shadow-xl overflow-hidden">
                  <img
                    src={BRAND.leader.avatar}
                    alt={BRAND.leader.name}
                    className="w-full h-full rounded-full object-cover object-[50%_18%]"
                  />
                </div>
                <h3 className="font-display font-extrabold text-xl mt-4">{BRAND.leader.name}</h3>
                <p className="text-xs font-semibold text-[#e4193b] mt-1">{BRAND.leader.role}</p>
              </div>

              <div className="md:col-span-8 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#43c0dc]">Leadership</span>
                <p className="text-base text-[var(--ink-muted)] leading-relaxed">{BRAND.leader.bio}</p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={BRAND.linkedinLucy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0a66c2] text-white text-sm font-bold hover:brightness-110 transition"
                  >
                    <Linkedin className="w-4 h-4" /> Lucy Vo on LinkedIn
                  </a>
                  <button
                    onClick={() => openDrawer('Executive Introduction')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#e4193b] text-white text-sm font-bold hover:bg-[#be1230] transition cursor-pointer"
                  >
                    <Mail className="w-4 h-4" /> Message Team
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Values Bento */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#e4193b]">How We Operate</span>
            <h2 className="font-display font-extrabold text-3xl mt-1">Six Core Values</h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="rounded-3xl bg-[var(--surface)] border border-[var(--border)] p-6 h-full">
                  <div className="text-xs font-mono font-bold text-[#43c0dc]">0{i + 1}</div>
                  <h3 className="font-display font-bold text-lg mt-2">{v.title}</h3>
                  <p className="text-sm text-[var(--ink-muted)] mt-1.5 leading-relaxed">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="py-16 bg-[var(--surface)] border-t border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2">
          {BRAND.offices.map((office) => (
            <div key={office.id} className="rounded-3xl bg-[var(--surface-elevated)] border border-[var(--border)] p-7">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#e4193b]">
                <MapPin className="w-4 h-4" /> {office.label}
              </div>
              <h3 className="font-display font-extrabold text-xl mt-2">{office.title}</h3>
              <p className="text-sm text-[var(--ink-muted)] mt-2">{office.address}</p>
              <p className="text-xs font-semibold text-[#43c0dc] mt-3">{office.focus}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
