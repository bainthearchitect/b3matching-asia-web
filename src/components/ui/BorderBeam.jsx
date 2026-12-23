import React from 'react';

/**
 * Animated conic-gradient border beam around featured cards.
 * Inspired by Magic UI (BorderBeam).
 */
export default function BorderBeam({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -inset-[1.5px] rounded-[inherit] overflow-hidden ${className}`}
    >
      <div
        className="absolute inset-[-100%] animate-[spin_6s_linear_infinite]"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg, transparent 270deg, #ffd93b 310deg, #e4193b 335deg, #43c0dc 360deg)',
        }}
      />
    </div>
  );
}
