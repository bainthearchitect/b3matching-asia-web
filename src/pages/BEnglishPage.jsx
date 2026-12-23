import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Briefcase, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BENGLISH } from '../data/siteData';
import { PageShell } from '../components/MotionPrimitives';
import PeachHero from '../components/ui/PeachHero';
import ImageLightbox from '../components/ui/ImageLightbox';

const BENGLISH_PHOTOS = [
  {
    image: '/images/21-b-english-tesol-graduation-ceremony.jpg',
    title: 'B-English TESOL Graduation Ceremony',
    location: 'Ho Chi Minh City',
  },
  {
    image: '/images/22-b-english-tesol-graduates-with-teaching-.jpg',
    title: 'B-English TESOL Graduates',
    location: 'Ho Chi Minh City',
  },
];

export default function BEnglishPage({ openDrawer }) {
  const [tab, setTab] = useState('business');
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  return (
    <PageShell>
      <PeachHero
        videoSrc="/videos/benglish-hero.mp4"
        posterSrc="/images/bg/benglish-hero.jpg"
        alt="Sunlit architectural library and executive coaching lounge"
        eyebrow="Sister Initiative of B3matching Asia"
        titleLines={['B-ENGLISH']}
        subtitle={`${BENGLISH.tagline}. ${BENGLISH.intro}`}
      />

      <section className="py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 mb-12">
            {BENGLISH_PHOTOS.map((photo, i) => (
              <div
                key={photo.image}
                onClick={() => setLightboxIdx(i)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setLightboxIdx(i);
                }}
                className="rounded-3xl overflow-hidden border border-[var(--border)] shadow-lg aspect-[16/10] bg-black/20 cursor-pointer group"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
          <ImageLightbox
            items={BENGLISH_PHOTOS}
            index={lightboxIdx}
            onClose={() => setLightboxIdx(-1)}
            onNavigate={setLightboxIdx}
          />

          <div className="flex justify-center mb-10">
            <div className="inline-flex rounded-full bg-[var(--surface)] border border-[var(--border)] p-1.5">
              <button
                onClick={() => setTab('business')}
                className={`relative inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold transition cursor-pointer ${
                  tab === 'business' ? 'text-[#16171f]' : 'text-[var(--ink-muted)]'
                }`}
              >
                {tab === 'business' && (
                  <motion.span layoutId="benglish-tab" className="absolute inset-0 rounded-full bg-[#ffd93b]" />
                )}
                <Briefcase className="w-4 h-4 relative z-10" />
                <span className="relative z-10">Business Solutions</span>
              </button>
              <button
                onClick={() => setTab('individual')}
                className={`relative inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold transition cursor-pointer ${
                  tab === 'individual' ? 'text-white' : 'text-[var(--ink-muted)]'
                }`}
              >
                {tab === 'individual' && (
                  <motion.span layoutId="benglish-tab" className="absolute inset-0 rounded-full bg-[#e4193b]" />
                )}
                <GraduationCap className="w-4 h-4 relative z-10" />
                <span className="relative z-10">Individual Solutions</span>
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24 }}
              className={`grid gap-6 ${tab === 'business' ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}
            >
              {(tab === 'business' ? BENGLISH.business : BENGLISH.individual).map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl bg-[var(--surface)] border border-[var(--border)] border-t-4 border-t-[#43c0dc] p-7 flex flex-col justify-between"
                >
                  <div>
                    <CheckCircle2 className="w-6 h-6 text-[#43c0dc] mb-3" />
                    <h2 className="font-display font-bold text-xl">{item.title}</h2>
                    <p className="text-sm text-[var(--ink-muted)] mt-2 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-12 text-center">
            <button
              onClick={() => openDrawer(tab === 'business' ? 'B-English Corporate Training' : 'B-English Individual Coaching')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#e4193b] text-white font-bold text-sm hover:bg-[#be1230] transition shadow-lg cursor-pointer"
            >
              Inquire about {tab === 'business' ? 'Business Workshops' : '1-on-1 Coaching'} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
