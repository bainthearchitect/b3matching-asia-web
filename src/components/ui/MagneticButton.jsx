import React, { useRef, useState } from 'react';

/**
 * Spring-physics magnetic button.
 * Inspired by React Bits (Magnet).
 */
export default function MagneticButton({ children, className = '', strength = 0.28, onClick, type = 'button', ...props }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * strength, y: dy * strength });
  };

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      style={{
        transform: `translate(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px)`,
        transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}
