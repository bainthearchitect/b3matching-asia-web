import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const TILES = [
  {
    src: '/images/01-b3matching-team-at-the-world-mobile-broa.jpg',
    label: 'Hanoi Summit 2026',
    pos: 'col-span-2 row-span-2',
    objectPos: '50% 78%',
    fromX: -120,
    fromY: -90,
    fromRotate: -9,
  },
  {
    src: '/images/02-meeting-at-psd.jpg',
    label: 'PSD HCMC',
    pos: 'col-span-1 row-span-1',
    fromX: 80,
    fromY: -100,
    fromRotate: 8,
  },
  {
    src: '/images/03-mobifone-visit.jpg',
    label: 'MobiFone Visit',
    pos: 'col-span-1 row-span-1',
    fromX: 130,
    fromY: -40,
    fromRotate: 11,
  },
  {
    src: '/images/04-wise-hcmc-2025.jpg',
    label: 'WISE HCMC+ 2025',
    pos: 'col-span-1 row-span-1',
    fromX: -110,
    fromY: 85,
    fromRotate: -7,
  },
  {
    src: '/images/19-group-photo-at-the-international-cyberse.jpg',
    label: 'India Cybersecurity',
    pos: 'col-span-1 row-span-1',
    fromX: 95,
    fromY: 95,
    fromRotate: 7,
  },
  {
    src: '/images/08-ho-chi-minh-city-skyline-at-night.jpg',
    label: 'Ho Chi Minh City',
    pos: 'col-span-2 row-span-1',
    fromX: -40,
    fromY: 120,
    fromRotate: -5,
  },
  {
    src: '/images/16-delegates-and-guests-at-the-gala-dinner.jpg',
    label: 'Gala & Networking',
    pos: 'col-span-2 row-span-1',
    fromX: 90,
    fromY: 110,
    fromRotate: 6,
  },
];

function AssemblingTile({ tile, scrollYProgress }) {
  const x = useTransform(scrollYProgress, [0.05, 0.55], [tile.fromX, 0]);
  const y = useTransform(scrollYProgress, [0.05, 0.55], [tile.fromY, 0]);
  const rotate = useTransform(scrollYProgress, [0.05, 0.55], [tile.fromRotate, 0]);
  const opacity = useTransform(scrollYProgress, [0.02, 0.42], [0.25, 1]);
  const scale = useTransform(scrollYProgress, [0.05, 0.55], [0.84, 1]);

  return (
    <motion.div
      style={{ x, y, rotate, opacity, scale }}
      className={`${tile.pos} relative rounded-2xl overflow-hidden shadow-lg border border-white/25 bg-black/20`}
    >
      <img
        src={tile.src}
        alt={tile.label}
        loading="lazy"
        style={{ objectPosition: tile.objectPos || '50% 30%' }}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-2.5">
        <span className="text-[11px] font-bold text-white">{tile.label}</span>
      </div>
    </motion.div>
  );
}

/**
 * Scroll-driven storytelling photo mosaic:
 * Scattered angled images smoothly assemble in the background as the user scrolls.
 */
export default function StoryAssemblingGallery() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  return (
    <section
      ref={sectionRef}
      className="relative py-20 lg:py-28 overflow-hidden bg-[var(--surface)] border-y border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          {/* Assembling Background Collage */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 auto-rows-[110px] sm:auto-rows-[130px] gap-3 sm:gap-4">
              {TILES.map((tile) => (
                <AssemblingTile key={tile.src} tile={tile} scrollYProgress={scrollYProgress} />
              ))}
            </div>
          </div>

          {/* Readable Foreground Story Card */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl bg-[var(--surface-elevated)]/95 backdrop-blur-xl border border-[var(--border)] p-7 sm:p-8 shadow-2xl">
              <span className="inline-block rounded-full bg-[#43c0dc]/15 text-[#0d6e82] dark:text-[#43c0dc] text-xs font-bold uppercase tracking-widest px-3 py-1">
                Scroll Storytelling
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl mt-3 leading-tight">
                Real moments assembled across Vietnam &amp; APAC
              </h2>
              <p className="text-sm text-[var(--ink-muted)] mt-3 leading-relaxed">
                Every photo represents on-the-ground execution — from executive site visits at MobiFone and PSD to international summits in Hanoi and cybersecurity exchanges in India.
              </p>
              <Link
                to="/sectors"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#e4193b] text-white text-sm font-bold hover:bg-[#be1230] transition shadow-lg"
              >
                Explore All Activities <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
