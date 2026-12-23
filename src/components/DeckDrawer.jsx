import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle2, Mail, ExternalLink } from 'lucide-react';
import { BRAND } from '../data/siteData';

export default function DeckDrawer({ open, onClose, defaultInterest = 'Market Entry Deck' }) {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    interest: defaultInterest,
    message: '',
  });
  const [status, setStatus] = useState({ loading: false, error: '', success: null });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: '', success: null });
    try {
      const res = await fetch('/api/deck-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({ loading: false, error: data.error || 'Could not submit request.', success: null });
        return;
      }
      setStatus({ loading: false, error: '', success: data });
    } catch {
      setStatus({
        loading: false,
        error: 'Unable to reach the server right now. You can email partnerships@b3matching.asia directly.',
        success: null,
      });
    }
  };

  const handleResetAndClose = () => {
    setStatus({ loading: false, error: '', success: null });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleResetAndClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md z-50 bg-[var(--surface-elevated)] border-l border-[var(--border)] shadow-2xl flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Request B3matching Asia Deck"
          >
            <div className="px-6 py-5 bg-[#e4193b] text-white flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-widest font-bold text-[#ffd93b]">B3matching Asia</p>
                <h3 className="text-lg font-bold font-display">Chat &amp; Request Deck</h3>
              </div>
              <button
                onClick={handleResetAndClose}
                className="p-2 rounded-full hover:bg-white/15 transition cursor-pointer"
                aria-label="Close drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {status.success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl border border-[#43c0dc]/40 bg-[#43c0dc]/10 p-6 text-center space-y-3"
                >
                  <CheckCircle2 className="w-12 h-12 text-[#43c0dc] mx-auto" />
                  <h4 className="text-lg font-bold font-display">Request Received</h4>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{status.success.message}</p>
                  <div className="inline-block rounded-full bg-[var(--surface)] px-3 py-1 text-xs font-mono font-semibold">
                    Ref: {status.success.referenceId}
                  </div>
                  <button
                    onClick={handleResetAndClose}
                    className="mt-3 w-full py-3 rounded-full bg-[#e4193b] text-white font-semibold hover:bg-[#be1230] transition cursor-pointer"
                  >
                    Back to site
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                    Share your details and Lucy Vo’s team will send the B3matching Asia presentation deck and propose next steps for Vietnam.
                  </p>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">Your Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Alex Chen"
                      className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#43c0dc]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">Company</label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Acme Cloud SaaS"
                      className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#43c0dc]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">Work Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#e4193b]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">Phone / WhatsApp / Zalo</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+65 / +84 / +91 ..."
                      className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#43c0dc]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">Focus Area</label>
                    <select
                      value={form.interest}
                      onChange={(e) => setForm({ ...form, interest: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#43c0dc]"
                    >
                      <option>Market Entry Deck</option>
                      <option>Basic · Market Entry Scan</option>
                      <option>Standard · Partner Sourcing</option>
                      <option>Premium · Commercial Representative</option>
                      <option>B-English Corporate Training</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">Message (optional)</label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your product and Vietnam goals..."
                      className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#43c0dc]"
                    />
                  </div>

                  {status.error && (
                    <div className="rounded-xl bg-[#e4193b]/10 border border-[#e4193b]/30 text-[#e4193b] text-xs p-3">
                      {status.error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status.loading}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#e4193b] text-white font-bold hover:bg-[#be1230] disabled:opacity-60 transition shadow-lg shadow-[#e4193b]/25 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    {status.loading ? 'Sending...' : 'Request the Deck'}
                  </button>

                  <div className="pt-2 border-t border-[var(--border)] flex flex-col gap-2 text-xs text-[var(--ink-muted)]">
                    <a
                      href={`mailto:${BRAND.emailPrimary}?subject=B3matching%20Asia%20Market%20Entry%20Inquiry`}
                      className="inline-flex items-center gap-1.5 font-semibold hover:text-[#e4193b] transition"
                    >
                      <Mail className="w-3.5 h-3.5" /> Email {BRAND.emailPrimary}
                    </a>
                    <a
                      href={BRAND.linkedinLucy}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold hover:text-[#43c0dc] transition"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Connect with Lucy Vo on LinkedIn
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
