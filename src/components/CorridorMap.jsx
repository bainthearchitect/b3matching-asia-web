import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { CORRIDORS } from '../data/siteData';

const ROUTES = [
  { from: 'india', to: 'hcmc', d: 'M110 165 Q 210 120 325 195', color: '#ffd93b' },
  { from: 'india', to: 'hanoi', d: 'M110 165 Q 205 85 315 120', color: '#43c0dc' },
  { from: 'singapore', to: 'hcmc', d: 'M265 260 Q 305 240 325 195', color: '#e4193b' },
  { from: 'taiwan', to: 'hanoi', d: 'M425 115 Q 375 95 315 120', color: '#ffd93b' },
  { from: 'taiwan', to: 'hcmc', d: 'M425 115 Q 400 170 325 195', color: '#43c0dc' },
  { from: 'hanoi', to: 'hcmc', d: 'M315 120 Q 332 156 325 195', color: '#ffffff' },
];

export default function CorridorMap() {
  const [activeId, setActiveId] = useState('hcmc');
  const active = CORRIDORS.find((c) => c.id === activeId) || CORRIDORS[4];

  return (
    <div className="relative rounded-3xl bg-[#10121b]/95 border border-white/12 p-5 sm:p-6 shadow-2xl overflow-hidden">
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#43c0dc]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#e4193b]/20 blur-3xl pointer-events-none" />

      <div className="flex items-center justify-between gap-2 mb-3 relative z-10">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#ffd93b]">
          <span className="w-2 h-2 rounded-full bg-[#43c0dc] animate-pulse" />
          Live APAC Corridor Network
        </div>
        <span className="text-[11px] text-white/60">Click a hub</span>
      </div>

      <div className="relative z-10">
        <svg viewBox="0 0 520 310" className="w-full h-auto" role="img" aria-label="Interactive APAC corridor map connecting India, Singapore, and Taiwan with Hanoi and Ho Chi Minh City">
          {/* Radar rings around HCMC */}
          <motion.circle
            cx="325"
            cy="195"
            r="36"
            fill="none"
            stroke="#e4193b"
            strokeOpacity="0.35"
            strokeWidth="1"
            animate={{ r: [24, 58, 24], opacity: [0.55, 0.08, 0.55] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="325"
            cy="195"
            r="84"
            fill="none"
            stroke="#43c0dc"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="4 6"
          />

          {/* Subtle grid arcs */}
          <ellipse cx="275" cy="175" rx="220" ry="120" fill="none" stroke="rgba(255,255,255,0.06)" />
          <ellipse cx="275" cy="175" rx="145" ry="82" fill="none" stroke="rgba(255,255,255,0.06)" />

          {/* Animated Routes */}
          {ROUTES.map((route, i) => {
            const isHighlighted = activeId === route.from || activeId === route.to;
            return (
              <g key={`${route.from}-${route.to}`}>
                <motion.path
                  d={route.d}
                  fill="none"
                  stroke={route.color}
                  strokeWidth={isHighlighted ? 2.6 : 1.4}
                  strokeOpacity={isHighlighted ? 0.95 : 0.3}
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, delay: i * 0.14, ease: [0.22, 1, 0.36, 1] }}
                />
                {isHighlighted && (
                  <motion.path
                    d={route.d}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    strokeDasharray="6 18"
                    strokeLinecap="round"
                    initial={{ strokeDashoffset: 48 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
                  />
                )}
              </g>
            );
          })}

          {/* Corridor Nodes */}
          {CORRIDORS.map((node) => {
            const selected = node.id === activeId;
            const nodeColor = node.isHub ? '#e4193b' : '#43c0dc';
            return (
              <g
                key={node.id}
                onClick={() => setActiveId(node.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Select ${node.label}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActiveId(node.id);
                }}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={selected ? 18 : 13}
                  fill={selected ? nodeColor : 'rgba(255,255,255,0.08)'}
                  fillOpacity={selected ? 0.28 : 0.9}
                />
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={node.isHub ? 7.5 : 5.5}
                  fill={selected ? '#ffd93b' : nodeColor}
                  stroke="#ffffff"
                  strokeWidth="2"
                  whileHover={{ scale: 1.3 }}
                />
                <text
                  x={node.x}
                  y={node.y + (node.id === 'hanoi' ? -16 : 24)}
                  textAnchor="middle"
                  fill={selected ? '#ffd93b' : '#f4f5f8'}
                  fontSize={node.isHub ? '12.5' : '11.5'}
                  fontWeight={selected ? '700' : '600'}
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Info bar */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 mt-2 rounded-2xl bg-white/8 border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div>
            <div className="flex items-center gap-2 text-white font-semibold text-sm">
              <MapPin className="w-4 h-4 text-[#ffd93b]" />
              {active.label}
              <span className="text-white/50 font-normal">· {active.city}</span>
            </div>
            <p className="text-xs text-white/75 mt-1 leading-relaxed">{active.highlight}</p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#43c0dc] whitespace-nowrap">
            Active <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
