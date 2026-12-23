import React from 'react';

/**
 * Smooth GPU-accelerated infinite ticker marquee.
 * Inspired by Magic UI (Marquee) & React Bits.
 */
export default function InfiniteMarquee({ items = [], className = '' }) {
  const doubled = [...items, ...items];
  return (
    <div className={`relative overflow-hidden select-none ${className}`} aria-hidden="true">
      <div className="flex w-max animate-[marquee_28s_linear_infinite] hover:[animation-play-state:paused] gap-4">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-2 text-xs sm:text-sm font-bold whitespace-nowrap shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#e4193b]" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
