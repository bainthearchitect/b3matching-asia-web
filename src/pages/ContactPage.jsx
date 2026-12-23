import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Send, CheckCircle2 } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { PageShell } from '../components/MotionPrimitives';
import PeachHero from '../components/ui/PeachHero';

export default function ContactPage() {
  const [activeOffice, setActiveOffice] = useState('d3');
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', interest: 'Market Entry Deck', message: '' });
  const [status, setStatus] = useState({ loading: false, error: '', success: null });

  const office = BRAND.offices.find((o) => o.id === activeOffice) || BRAND.offices[0];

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
        setStatus({ loading: false, error: data.error || 'Submission failed.', success: null });
        return;
      }
      setStatus({ loading: false, error: '', success: data });
      setForm({ name: '', company: '', email: '', phone: '', interest: 'Market Entry Deck', message: '' });
    } catch {
      setStatus({
        loading: false,
        error: 'Could not reach server. Please email partnerships@b3matching.asia directly.',
        success: null,
      });
    }
  };

  return (
    <PageShell>
      <PeachHero
        videoSrc="/videos/contact-hero.mp4"
        posterSrc="/images/bg/contact-hero.jpg"
        alt="Ho Chi Minh City District 3 tree-lined boulevard with modern glass and heritage buildings"
        eyebrow="Get In Touch"
        titleLines={['CONTACT', 'US']}
        subtitle="Tell us about your product and your Vietnam goals. Lucy Vo and the team will reply with the presentation deck and next steps."
      />

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
          {/* Contact Details + Office Switcher */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[var(--surface)] border border-[var(--border)] p-7 space-y-4">
              <h2 className="font-display font-extrabold text-xl">{BRAND.leader.name}</h2>
              <p className="text-xs font-semibold text-[#e4193b] -mt-3">{BRAND.leader.role}</p>

              <a href={BRAND.phoneHref} className="flex items-center gap-3 text-sm font-semibold hover:text-[#e4193b] transition">
                <Phone className="w-4 h-4 text-[#43c0dc]" /> {BRAND.phoneDisplay}
              </a>
              <a href={`mailto:${BRAND.emailPrimary}`} className="flex items-center gap-3 text-sm font-semibold hover:text-[#e4193b] transition">
                <Mail className="w-4 h-4 text-[#ffd93b]" /> {BRAND.emailPrimary}
              </a>
              <a href={`mailto:${BRAND.emailSecondary}`} className="flex items-center gap-3 text-sm font-semibold hover:text-[#e4193b] transition">
                <Mail className="w-4 h-4 text-[#ffd93b]" /> {BRAND.emailSecondary}
              </a>

              <div className="flex flex-wrap gap-2 pt-2">
                <a
                  href={BRAND.linkedinLucy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0a66c2] text-white text-xs font-bold px-4 py-2 hover:brightness-110 transition"
                >
                  <Linkedin className="w-3.5 h-3.5" /> Lucy Vo
                </a>
                <a
                  href={BRAND.linkedinCompany}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0a66c2] text-white text-xs font-bold px-4 py-2 hover:brightness-110 transition"
                >
                  <Linkedin className="w-3.5 h-3.5" /> B3matching Asia
                </a>
              </div>
            </div>

            {/* Interactive Dual HCMC Office Switcher */}
            <div className="rounded-3xl bg-[var(--surface)] border border-[var(--border)] p-7 space-y-4">
              <div className="text-xs font-bold uppercase tracking-widest text-[#43c0dc]">Ho Chi Minh City Offices</div>
              <div className="flex gap-2">
                {BRAND.offices.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setActiveOffice(o.id)}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                      o.id === activeOffice
                        ? 'bg-[#e4193b] text-white'
                        : 'bg-[var(--surface-elevated)] border border-[var(--border)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {o.id === 'd3' ? 'District 3' : 'QTSC 1 · D12'}
                  </button>
                ))}
              </div>
              <motion.div key={office.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-1.5">
                <div className="font-display font-bold text-lg flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#e4193b]" /> {office.title}
                </div>
                <p className="text-sm text-[var(--ink-muted)]">{office.address}</p>
                <p className="text-xs text-[#43c0dc] font-semibold">{office.focus}</p>
                <p className="text-[11px] font-mono text-[var(--ink-muted)]">{office.coords}</p>
              </motion.div>
            </div>
          </div>

          {/* Deck Request Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[var(--surface)] border border-[var(--border)] p-8">
              <h2 className="font-display font-extrabold text-2xl mb-2">Request the presentation deck</h2>
              <p className="text-sm text-[var(--ink-muted)] mb-6">
                Your enquiry is logged directly in our queue and routed to {BRAND.emailPrimary}.
              </p>

              {status.success ? (
                <div className="rounded-2xl bg-[#43c0dc]/12 border border-[#43c0dc]/40 p-6 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#43c0dc] mx-auto" />
                  <h3 className="font-display font-bold text-xl">Thank you! Request logged.</h3>
                  <p className="text-sm text-[var(--ink-muted)]">{status.success.message}</p>
                  <div className="inline-block rounded-full bg-[var(--surface-elevated)] px-3 py-1 text-xs font-mono font-bold">
                    Ref: {status.success.referenceId}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">Your Name</label>
                    <input
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                      className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#43c0dc]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">Company</label>
                    <input
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Company name"
                      className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#43c0dc]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">Work Email *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#e4193b]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">Phone / WhatsApp / Zalo</label>
                    <input
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+84 / +65 / +91 ..."
                      className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#43c0dc]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">Interested Package</label>
                    <select
                      value={form.interest}
                      onChange={(e) => setForm({ ...form, interest: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#43c0dc]"
                    >
                      <option>Market Entry Deck</option>
                      <option>Basic · Market Entry Scan</option>
                      <option>Standard · Market Entry + Partner Sourcing</option>
                      <option>Premium · Vietnam Commercial Representative</option>
                      <option>B-English Solutions</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">Message</label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share your product, target sector, and Vietnam expansion timeline..."
                      className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#43c0dc]"
                    />
                  </div>

                  {status.error && (
                    <div className="sm:col-span-2 rounded-xl bg-[#e4193b]/10 border border-[#e4193b]/30 text-[#e4193b] text-xs p-3">
                      {status.error}
                    </div>
                  )}

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={status.loading}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#e4193b] text-white font-bold text-sm hover:bg-[#be1230] disabled:opacity-60 transition shadow-lg cursor-pointer"
                    >
                      <Send className="w-4 h-4" /> {status.loading ? 'Submitting...' : 'Send Deck Request'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
