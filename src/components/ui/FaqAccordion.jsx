import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'Do we need a local Vietnamese legal entity before working with B3matching Asia?',
    a: 'No. Many foreign SaaS, CPaaS, and technology firms start with our Basic Market Entry Scan or Standard Partner Sourcing package before committing to local entity setup.',
  },
  {
    q: 'How fast can we get qualified buyer introductions in Ho Chi Minh City or Hanoi?',
    a: 'Typically 2–4 weeks for initial target mapping and pre-qualification, depending on sector specificity and executive availability.',
  },
  {
    q: 'Which cross-border corridors do you actively connect?',
    a: 'We actively bridge international companies from India, Singapore, Taiwan, and global HQ teams into Vietnam across Aviation, BFSI, Government, Healthcare, and Start-ups.',
  },
  {
    q: 'Can B-English help our Vietnam team communicate better with global headquarters?',
    a: 'Yes. Through B-English Business Solutions, we run tailored corporate English workshops, leadership coaching, and recruitment support for English-ready talent.',
  },
];

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="space-y-3">
      {FAQS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.q}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] overflow-hidden transition hover:border-[#43c0dc]/60"
          >
            <button
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
              aria-expanded={isOpen}
            >
              <span className="font-display font-bold text-sm sm:text-base">{item.q}</span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-[#e4193b] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-5 text-sm text-[var(--ink-muted)] leading-relaxed">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
