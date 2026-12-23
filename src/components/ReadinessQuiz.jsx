import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, RotateCcw, Sparkles, CheckCircle2 } from 'lucide-react';

const STEPS = [
  {
    key: 'stage',
    question: 'Where are you in your Vietnam market entry journey?',
    options: [
      { value: 'exploring', label: 'Exploring', desc: 'Evaluating opportunity, regulations & fit.' },
      { value: 'validated', label: 'Validated Demand', desc: 'Ready to meet local partners & enterprise buyers.' },
      { value: 'active', label: 'Ready to Scale', desc: 'Want active on-ground BD & deal execution.' },
    ],
  },
  {
    key: 'companyType',
    question: 'Which profile best describes your organization?',
    options: [
      { value: 'saas', label: 'SaaS | CPaaS FDI', desc: 'Cloud, AI, communications or enterprise software.' },
      { value: 'tech', label: 'Technology FDI', desc: 'Cybersecurity, telecom, hardware or deep-tech.' },
      { value: 'investment', label: 'Investment & M&A', desc: 'Fund, PE/VC or strategic acquirer.' },
    ],
  },
  {
    key: 'goal',
    question: 'What is your top 90-day priority in Vietnam?',
    options: [
      { value: 'research', label: 'Market Clarity', desc: 'Competitor mapping, legal scan & entry strategy.' },
      { value: 'intros', label: 'Warm Introductions', desc: 'Qualified executive meetings & feedback loops.' },
      { value: 'representation', label: 'Local Representation', desc: 'Ongoing BD, negotiation & pipeline building.' },
    ],
  },
  {
    key: 'timeline',
    question: 'When would you like to initiate execution?',
    options: [
      { value: '3m', label: 'Within 1–3 Months', desc: 'Urgent launch window.' },
      { value: '6m', label: '3–6 Months', desc: 'Planned regional expansion.' },
      { value: '12m', label: '6–12 Months', desc: 'Strategic roadmap planning.' },
    ],
  },
];

export default function ReadinessQuiz({ onSelectPackage }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const current = STEPS[stepIdx];

  const handleChoose = async (value) => {
    const nextAnswers = { ...answers, [current.key]: value };
    setAnswers(nextAnswers);

    if (stepIdx < STEPS.length - 1) {
      setStepIdx((prev) => prev + 1);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/readiness-assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextAnswers),
      });
      const data = await res.json();
      setResult(data);
    } catch {
      setResult({
        score: 72,
        tier: nextAnswers.goal === 'representation' ? 'Premium' : nextAnswers.goal === 'intros' ? 'Standard' : 'Basic',
        packageTitle:
          nextAnswers.goal === 'representation'
            ? 'Vietnam Commercial Representative'
            : nextAnswers.goal === 'intros'
            ? 'Market Entry + Partner Sourcing'
            : 'Market Entry Scan',
        summary: 'Recommended locally based on your selected Vietnam entry goals and timeline.',
        addOnRecommended: nextAnswers.goal === 'intros',
      });
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setStepIdx(0);
    setAnswers({});
    setResult(null);
  };

  return (
    <div className="rounded-3xl bg-[var(--surface-elevated)] border border-[var(--border)] p-6 sm:p-8 shadow-xl relative overflow-hidden">
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#e4193b]">
          <Sparkles className="w-4 h-4 text-[#ffd93b]" />
          Interactive Readiness Assessment
        </div>
        {!result && (
          <span className="text-xs font-semibold text-[var(--ink-muted)]">
            Step {stepIdx + 1} of {STEPS.length}
          </span>
        )}
      </div>

      {/* Progress bar */}
      <div className="h-1.5 w-full rounded-full bg-[var(--surface)] overflow-hidden mb-6">
        <motion.div
          className="h-full bg-gradient-to-r from-[#e4193b] via-[#ffd93b] to-[#43c0dc]"
          animate={{ width: result ? '100%' : `${((stepIdx + 1) / STEPS.length) * 100}%` }}
          transition={{ duration: 0.35 }}
        />
      </div>

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-12 text-center text-sm text-[var(--ink-muted)]"
          >
            Calculating your Vietnam market-entry readiness...
          </motion.div>
        ) : result ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-[#10121b] text-white p-5">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#ffd93b]">Recommended Package</div>
                <h4 className="text-xl sm:text-2xl font-extrabold font-display mt-1">
                  {result.tier} — {result.packageTitle}
                </h4>
              </div>
              <div className="shrink-0 rounded-2xl bg-white/10 px-4 py-2.5 text-center">
                <div className="text-2xl font-extrabold text-[#43c0dc] font-display tabular-nums">{result.score}%</div>
                <div className="text-[11px] uppercase tracking-wider text-white/70">Readiness</div>
              </div>
            </div>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{result.summary}</p>
            {result.addOnRecommended && (
              <div className="flex items-start gap-2.5 rounded-xl bg-[#ffd93b]/15 border border-[#ffd93b]/40 p-3.5 text-xs">
                <CheckCircle2 className="w-4 h-4 text-[#e4193b] shrink-0 mt-0.5" />
                <span>
                  <b>Suggested Add-On:</b> Custom 5-Target Executive Meeting Package (pre-qualification, outreach, scheduling, briefing &amp; follow-up).
                </span>
              </div>
            )}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onSelectPackage && onSelectPackage(`${result.tier} · ${result.packageTitle}`)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#e4193b] text-white font-bold text-sm hover:bg-[#be1230] transition shadow-lg shadow-[#e4193b]/20 cursor-pointer"
              >
                Request Deck for {result.tier} <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={reset}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-[var(--border)] text-sm font-semibold hover:bg-[var(--surface)] transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> Retake
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={current.key}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.25 }}
          >
            <h3 className="text-xl sm:text-2xl font-bold font-display mb-5">{current.question}</h3>
            <div className="grid gap-3 sm:grid-cols-3">
              {current.options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleChoose(opt.value)}
                  className="text-left rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 hover:border-[#e4193b] hover:-translate-y-1 transition-all group cursor-pointer"
                >
                  <div className="font-bold font-display text-sm group-hover:text-[#e4193b] transition">{opt.label}</div>
                  <p className="text-xs text-[var(--ink-muted)] mt-1.5 leading-relaxed">{opt.desc}</p>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
