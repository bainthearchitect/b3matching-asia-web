import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Full-bleed architectural hero backdrop supporting both looping silent MP4 video
 * and high-resolution editorial poster imagery with gentle scroll parallax and
 * high-contrast scrims so foreground typography stays crisp (anti-slop aesthetic).
 */
export default function CinematicHero({
  videoSrc,
  posterSrc,
  alt = '',
  className = '',
  scrim = 'from-[#0b0d12]/88 via-[#0b0d12]/66 to-[#0b0d12]/42',
  children,
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  return (
    <section
      ref={ref}
      className={`relative overflow-hidden bg-[#0e0f14] text-[#f8f7f4] ${className}`}
    >
      {/* Parallax media layer */}
      <motion.div
        style={{ y: mediaY, scale: mediaScale }}
        className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
        aria-hidden="true"
      >
        {videoSrc ? (
          <video
            className="w-full h-full object-cover"
            src={videoSrc}
            poster={posterSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          />
        ) : (
          <img
            src={posterSrc}
            alt={alt}
            className="w-full h-full object-cover"
            loading="eager"
          />
        )}
      </motion.div>

      {/* Directional editorial gradient scrim for crisp WCAG AA+ readability */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-r ${scrim} pointer-events-none`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0e0f14]/65 to-transparent pointer-events-none"
      />

      {/* Subtle architectural film grain */}
      <div aria-hidden="true" className="absolute inset-0 film-grain opacity-[0.04] pointer-events-none" />

      <div className="relative z-10">{children}</div>
    </section>
  );
}
