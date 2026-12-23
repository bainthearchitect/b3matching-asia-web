import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Shared Krung-inspired sunset peach hero band used across every sub-page:
 * - Full-bleed architectural photo or looping MP4 video
 * - Mauve top tint behind transparent nav
 * - Giant frosted vertical-gradient uppercase Urbanist title
 * - Screen-blended drifting volumetric cloud bank
 * - Seamless bottom fade into peach #f7d9c6 (no seam!)
 */
export default function PeachHero({
  videoSrc,
  posterSrc,
  eyebrow,
  titleLines = [],
  subtitle,
  children,
  minHeight = 'min-h-[62vh]',
  alt = '',
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const cloudY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);

  return (
    <section
      ref={ref}
      className={`relative w-full ${minHeight} overflow-hidden bg-[#3b2f35] text-white flex flex-col justify-center`}
    >
      {/* Full-bleed photo / video */}
      <motion.div
        style={{ y: mediaY }}
        className="absolute -inset-[4%] will-change-transform pointer-events-none"
        aria-hidden="true"
      >
        {videoSrc ? (
          <video
            src={videoSrc}
            poster={posterSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="w-full h-full object-cover scale-105"
          />
        ) : (
          <img src={posterSrc} alt={alt} className="w-full h-full object-cover scale-105" />
        )}
      </motion.div>

      {/* Mauve top tint behind transparent nav */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(84,64,74,.52) 0%, rgba(84,64,74,.22) 34%, rgba(60,42,48,.32) 100%)',
        }}
      />

      {/* Volumetric screen-blended drifting clouds */}
      <motion.div
        style={{ y: cloudY }}
        aria-hidden="true"
        className="absolute -left-[4%] -right-[4%] -bottom-[8%] h-[74%] pointer-events-none z-[4]"
      >
        <div className="peach-cloud-layer cloud-drift-back absolute inset-0" />
        <div className="peach-cloud-layer cloud-drift-front absolute inset-0" />
      </motion.div>

      {/* Bottom fade melting seamlessly into #f7d9c6 */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[52%] pointer-events-none z-[5]"
        style={{
          background:
            'linear-gradient(180deg, rgba(247,217,198,0) 0%, rgba(247,217,198,.42) 48%, rgba(247,217,198,.92) 84%, #f7d9c6 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-14 pt-28 pb-24">
        {eyebrow && (
          <div className="inline-block text-[11px] font-medium uppercase tracking-[0.2em] text-white/90 mb-3 drop-shadow">
            {eyebrow}
          </div>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="frosted-title"
          style={{ fontSize: 'clamp(2.8rem, 7vw, 6.2rem)' }}
        >
          {titleLines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-2xl text-sm sm:text-base font-medium text-[#2d2327] leading-relaxed bg-white/62 backdrop-blur-md border border-white/60 rounded-2xl px-4 py-2.5 shadow-sm"
          >
            {subtitle}
          </motion.p>
        )}
        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  );
}
