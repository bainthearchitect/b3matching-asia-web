import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Inbox,
  Mail,
  Calendar,
  SlidersHorizontal,
  Trash2,
  Send,
  Plus,
  CheckCircle2,
  RefreshCw,
  Search,
  Save,
  Lock,
  LogOut,
  Eye,
  EyeOff,
} from 'lucide-react';
import { PageShell } from '../components/MotionPrimitives';
import CinematicHero from '../components/ui/CinematicHero';

const STATUS_OPTIONS = ['New', 'Qualified', 'Proposal', 'Won', 'Archived'];
const STATUS_COLORS = {
  New: 'bg-[#e4193b]/15 text-[#e4193b]',
  Qualified: 'bg-[#43c0dc]/20 text-[#0c697e] dark:text-[#43c0dc]',
  Proposal: 'bg-[#ffd93b]/30 text-[#8a6a00] dark:text-[#ffd93b]',
  Won: 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-400',
  Archived: 'bg-zinc-500/20 text-zinc-600 dark:text-zinc-400',
};

const TABS = [
  { id: 'queue', label: 'Enquiry Queue', icon: Inbox },
  { id: 'newsletter', label: 'Newsletter', icon: Mail },
  { id: 'planner', label: 'Monthly Planner', icon: Calendar },
  { id: 'plans', label: 'Plan Modifier', icon: SlidersHorizontal },
];

export default function AdminPage() {
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem('b3_admin_token') || '';
    } catch {
      return '';
    }
  });
  const [authUser, setAuthUser] = useState(null);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loginErr, setLoginErr] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const [tab, setTab] = useState('queue');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');
  const [kpis, setKpis] = useState({ totalEnquiries: 0, openQueue: 0, newCount: 0, wonCount: 0, subscribers: 0, newslettersSent: 0, plannerOpen: 0 });
  const [enquiries, setEnquiries] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [newsletters, setNewsletters] = useState([]);
  const [planner, setPlanner] = useState([]);
  const [packages, setPackages] = useState([]);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [nlForm, setNlForm] = useState({ subject: '', body: '', audience: 'All Subscribers' });
  const [subForm, setSubForm] = useState({ name: '', email: '' });
  const [planForm, setPlanForm] = useState({ month: '2027-01', title: '', owner: 'Lucy Vo', category: 'Enterprise BD', date: '2027-01-15', priority: 'High' });

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const authHeaders = (tok = token) => ({
    'Content-Type': 'application/json',
    ...(tok ? { Authorization: `Bearer ${tok}` } : {}),
  });

  const handleLogout = async () => {
    if (token) {
      fetch('/api/admin/logout', { method: 'POST', headers: authHeaders() }).catch(() => {});
    }
    setToken('');
    setAuthUser(null);
    try {
      localStorage.removeItem('b3_admin_token');
    } catch {
      // ignore
    }
  };

  const loadAll = async (tok = token) => {
    if (!tok) return;
    setLoading(true);
    try {
      const [ov, enq, subs, nls, pln, pkgs] = await Promise.all([
        fetch('/api/admin/overview', { headers: authHeaders(tok) }).then((r) => (r.status === 401 ? null : r.json())),
        fetch('/api/admin/enquiries', { headers: authHeaders(tok) }).then((r) => (r.status === 401 ? null : r.json())),
        fetch('/api/admin/subscribers', { headers: authHeaders(tok) }).then((r) => (r.status === 401 ? null : r.json())),
        fetch('/api/admin/newsletters', { headers: authHeaders(tok) }).then((r) => (r.status === 401 ? null : r.json())),
        fetch('/api/admin/planner', { headers: authHeaders(tok) }).then((r) => (r.status === 401 ? null : r.json())),
        fetch('/api/packages').then((r) => r.json()),
      ]);
      if (!ov || !enq) {
        handleLogout();
        return;
      }
      if (ov.ok) setKpis(ov.kpis);
      if (enq.ok) setEnquiries(enq.enquiries);
      if (subs?.ok) setSubscribers(subs.subscribers);
      if (nls?.ok) setNewsletters(nls.newsletters);
      if (pln?.ok) setPlanner(pln.planner);
      if (pkgs?.ok) setPackages(pkgs.packages);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) return;
    fetch('/api/admin/me', { headers: authHeaders(token) })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.ok) {
          setAuthUser(d.user);
          loadAll(token);
        } else {
          handleLogout();
        }
      })
      .catch(() => {});
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginErr('');
    setLoginLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setLoginErr(data.error || 'Invalid credentials.');
        return;
      }
      try {
        localStorage.setItem('b3_admin_token', data.token);
      } catch {
        // ignore
      }
      setAuthUser(data.user);
      setToken(data.token);
    } catch {
      setLoginErr('Unable to reach server.');
    } finally {
      setLoginLoading(false);
    }
  };

  const updateEnquiry = async (id, patch) => {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify(patch),
    }).then((r) => r.json());
    if (res.ok) {
      setEnquiries((prev) => prev.map((e) => (e.id === id ? res.enquiry : e)));
      flash('Enquiry updated');
      fetch('/api/admin/overview', { headers: authHeaders() }).then((r) => r.json()).then((ov) => ov.ok && setKpis(ov.kpis));
    }
  };

  const deleteEnquiry = async (id) => {
    await fetch(`/api/admin/enquiries/${id}`, { method: 'DELETE', headers: authHeaders() });
    setEnquiries((prev) => prev.filter((e) => e.id !== id));
    flash('Enquiry removed');
  };

  const addSubscriber = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/newsletter/subscribe', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(subForm),
    }).then((r) => r.json());
    if (res.ok) {
      setSubForm({ name: '', email: '' });
      flash(res.message || 'Subscriber added');
      loadAll();
    }
  };

  const removeSubscriber = async (id) => {
    await fetch(`/api/admin/subscribers/${id}`, { method: 'DELETE', headers: authHeaders() });
    setSubscribers((prev) => prev.filter((s) => s.id !== id));
    flash('Subscriber removed');
  };

  const sendNewsletter = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/admin/newsletters/send', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(nlForm),
    }).then((r) => r.json());
    if (res.ok) {
      setNlForm({ subject: '', body: '', audience: 'All Subscribers' });
      flash(`Newsletter queued & sent to ${res.newsletter.recipientCount} subscriber(s)`);
      loadAll();
    }
  };

  const addPlannerItem = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/admin/planner', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(planForm),
    }).then((r) => r.json());
    if (res.ok) {
      setPlanForm({ ...planForm, title: '' });
      flash('Added to monthly planner');
      loadAll();
    }
  };

  const togglePlannerStatus = async (item) => {
    const next = item.status === 'Planned' ? 'In Progress' : item.status === 'In Progress' ? 'Done' : 'Planned';
    const res = await fetch(`/api/admin/planner/${item.id}`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({ status: next }),
    }).then((r) => r.json());
    if (res.ok) {
      setPlanner((prev) => prev.map((p) => (p.id === item.id ? res.item : p)));
      flash(`Marked "${next}"`);
    }
  };

  const deletePlannerItem = async (id) => {
    await fetch(`/api/admin/planner/${id}`, { method: 'DELETE', headers: authHeaders() });
    setPlanner((prev) => prev.filter((p) => p.id !== id));
    flash('Planner item removed');
  };

  const savePackage = async (pkg) => {
    const res = await fetch(`/api/packages/${pkg.id}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(pkg),
    }).then((r) => r.json());
    if (res.ok) {
      flash(`Saved ${pkg.tier} package — live on website!`);
    }
  };

  // LOGIN GATE with bespoke architectural smoked-glass cinema backdrop
  if (!token || !authUser) {
    return (
      <PageShell>
        <CinematicHero
          videoSrc="/videos/admin-hero.mp4"
          posterSrc="/images/bg/admin-hero.jpg"
          alt="Minimalist charcoal smoked glass and blackened steel architectural facade"
          scrim="from-[#090a0f]/86 via-[#090a0f]/72 to-[#090a0f]/58"
          className="py-20 sm:py-28 px-4 flex items-center justify-center min-h-[78vh]"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md mx-auto rounded-3xl bg-[#11131a]/82 backdrop-blur-2xl border border-white/15 p-8 shadow-2xl space-y-6 text-white"
          >
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#e4193b] text-white flex items-center justify-center mx-auto shadow-lg">
                <Lock className="w-6 h-6" />
              </div>
              <h1 className="font-display font-extrabold text-2xl">Local Admin Sign In</h1>
              <p className="text-xs text-white/70">
                Protected Mini-CRM, Newsletter Studio, Monthly Planner &amp; Plan Modifier
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">Username</label>
                <input
                  type="text"
                  required
                  autoComplete="username"
                  value={loginForm.username}
                  onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                  placeholder="johndoe"
                  className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#e4193b]"
                />
              </div>

              <div>
                <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">Password</label>
                <div className="relative mt-1">
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    placeholder="••••••••••"
                    className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 pr-11 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#e4193b]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/65 hover:text-white cursor-pointer"
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {loginErr && (
                <div className="rounded-xl bg-[#e4193b]/20 border border-[#e4193b]/50 text-[#ffd5dc] text-xs font-semibold p-3">
                  {loginErr}
                </div>
              )}

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full py-3.5 rounded-full bg-[#e4193b] text-white font-bold text-sm hover:bg-[#be1230] disabled:opacity-60 transition shadow-lg cursor-pointer"
              >
                {loginLoading ? 'Signing in...' : 'Sign In to Admin CRM'}
              </button>
            </form>

            <div className="rounded-xl bg-white/8 border border-white/12 p-3 text-center text-[11px] text-white/70 font-mono">
              Local dev: <span className="text-[#ffd93b] font-bold">johndoe</span> /{' '}
              <span className="text-[#ffd93b] font-bold">johndoe123</span>
            </div>
          </motion.div>
        </CinematicHero>
      </PageShell>
    );
  }

  const filteredEnquiries = enquiries.filter((e) => {
    const matchesStatus = statusFilter === 'All' || e.status === statusFilter;
    const q = search.toLowerCase();
    const matchesQ = !q || [e.name, e.company, e.email, e.interest, e.message].some((v) => String(v || '').toLowerCase().includes(q));
    return matchesStatus && matchesQ;
  });

  return (
    <PageShell>
      {/* Header */}
      <section className="py-10 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#e4193b]">Mini-CRM &amp; Operations DB</span>
            <h1 className="font-display font-extrabold text-3xl mt-1">B3matching Admin Studio</h1>
            <p className="text-sm text-[var(--ink-muted)] mt-1">
              Signed in as <b className="text-[var(--ink)]">{authUser.username}</b> · Manage enquiries, newsletters, monthly planner &amp; live plans.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => loadAll()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] text-sm font-semibold hover:bg-[var(--canvas)] transition cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh DB
            </button>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#16171f] text-white text-sm font-semibold hover:bg-[#e4193b] transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-5 gap-4 mt-6">
          {[
            { label: 'Open Queue', value: kpis.openQueue, color: '#e4193b' },
            { label: 'New Leads', value: kpis.newCount, color: '#d9a400' },
            { label: 'Won Deals', value: kpis.wonCount, color: '#10b981' },
            { label: 'Subscribers', value: kpis.subscribers, color: '#43c0dc' },
            { label: 'Active Tasks', value: kpis.plannerOpen, color: '#e4193b' },
          ].map((k) => (
            <div key={k.label} className="rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border)] p-4">
              <div className="text-2xl font-display font-extrabold tabular-nums" style={{ color: k.color }}>
                {k.value}
              </div>
              <div className="text-xs font-medium text-[var(--ink-muted)] mt-0.5">{k.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Tabs + Toast */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="inline-flex flex-wrap gap-1 rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-1">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition cursor-pointer ${
                    active ? 'text-white bg-[#e4193b] shadow-sm' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {t.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {toast && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 text-white text-xs font-bold px-4 py-2 shadow-lg"
              >
                <CheckCircle2 className="w-4 h-4" /> {toast}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* TAB 1: ENQUIRY QUEUE */}
        {tab === 'queue' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3 items-center">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search leads by name, company, email, package..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] text-sm focus:outline-none focus:ring-2 focus:ring-[#43c0dc]"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] text-sm font-semibold"
              >
                <option value="All">All Statuses</option>
                {STATUS_OPTIONS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="grid gap-4">
              {filteredEnquiries.length === 0 ? (
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center text-sm text-[var(--ink-muted)]">
                  No enquiries match your current filter.
                </div>
              ) : (
                filteredEnquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border)] p-5 grid gap-4 md:grid-cols-12 items-start"
                  >
                    <div className="md:col-span-5 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display font-bold text-base">{enq.name || 'Unnamed Lead'}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${STATUS_COLORS[enq.status] || STATUS_COLORS.New}`}>
                          {enq.status}
                        </span>
                        <span className="text-[11px] font-mono text-[var(--ink-muted)]">{enq.id}</span>
                      </div>
                      <div className="text-xs text-[var(--ink-muted)]">
                        {enq.company} · <a href={`mailto:${enq.email}`} className="text-[#0c697e] dark:text-[#43c0dc] hover:underline">{enq.email}</a>
                        {enq.phone ? ` · ${enq.phone}` : ''}
                      </div>
                      <div className="text-xs font-semibold text-[#e4193b] pt-1">{enq.interest}</div>
                      {enq.message && <p className="text-xs text-[var(--ink-muted)] pt-1 leading-relaxed">{enq.message}</p>}
                    </div>

                    <div className="md:col-span-5 space-y-2">
                      <div className="flex gap-2">
                        <select
                          value={enq.status}
                          onChange={(e) => updateEnquiry(enq.id, { status: e.target.value })}
                          className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold"
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                        <select
                          value={enq.priority || 'Medium'}
                          onChange={(e) => updateEnquiry(enq.id, { priority: e.target.value })}
                          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold"
                        >
                          <option>High</option>
                          <option>Medium</option>
                          <option>Low</option>
                        </select>
                      </div>
                      <input
                        defaultValue={enq.notes || ''}
                        onBlur={(e) => {
                          if (e.target.value !== (enq.notes || '')) updateEnquiry(enq.id, { notes: e.target.value });
                        }}
                        placeholder="Add internal CRM note (saves on blur)..."
                        className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs"
                      />
                    </div>

                    <div className="md:col-span-2 flex md:justify-end">
                      <button
                        onClick={() => deleteEnquiry(enq.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-500 hover:bg-red-500/10 px-3 py-1.5 rounded-lg transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 2: NEWSLETTER STUDIO */}
        {tab === 'newsletter' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <form onSubmit={sendNewsletter} className="rounded-3xl bg-[var(--surface-elevated)] border border-[var(--border)] p-6 space-y-4">
                <h2 className="font-display font-bold text-xl">Compose &amp; Send Newsletter</h2>
                <input
                  required
                  value={nlForm.subject}
                  onChange={(e) => setNlForm({ ...nlForm, subject: e.target.value })}
                  placeholder="Campaign subject line..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm"
                />
                <textarea
                  required
                  rows={5}
                  value={nlForm.body}
                  onChange={(e) => setNlForm({ ...nlForm, body: e.target.value })}
                  placeholder="Write your Vietnam market update, upcoming summit invites, or partner highlights..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm"
                />
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-[var(--ink-muted)]">
                    Recipients: <b>{subscribers.length}</b> active subscriber(s)
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#e4193b] text-white text-sm font-bold hover:bg-[#be1230] transition cursor-pointer"
                  >
                    <Send className="w-4 h-4" /> Send Campaign
                  </button>
                </div>
              </form>

              <div className="rounded-3xl bg-[var(--surface-elevated)] border border-[var(--border)] p-6 space-y-3">
                <h3 className="font-display font-bold text-lg">Sent History ({newsletters.length})</h3>
                {newsletters.map((n) => (
                  <div key={n.id} className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm">{n.subject}</span>
                      <span className="text-[11px] font-mono text-[var(--ink-muted)]">{n.recipientCount} sent</span>
                    </div>
                    <p className="text-xs text-[var(--ink-muted)] mt-1 leading-relaxed">{n.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <form onSubmit={addSubscriber} className="rounded-3xl bg-[var(--surface-elevated)] border border-[var(--border)] p-6 space-y-3">
                <h3 className="font-display font-bold text-lg">Subscribers ({subscribers.length})</h3>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    value={subForm.name}
                    onChange={(e) => setSubForm({ ...subForm, name: e.target.value })}
                    placeholder="Name"
                    className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs"
                  />
                  <input
                    required
                    type="email"
                    value={subForm.email}
                    onChange={(e) => setSubForm({ ...subForm, email: e.target.value })}
                    placeholder="email@company.com"
                    className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#43c0dc] text-[#082c36] text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Subscriber
                </button>
                <div className="pt-2 space-y-2 max-h-72 overflow-y-auto">
                  {subscribers.map((s) => (
                    <div key={s.id} className="flex items-center justify-between gap-2 rounded-xl bg-[var(--surface)] px-3 py-2 text-xs">
                      <div className="truncate">
                        <div className="font-semibold truncate">{s.name}</div>
                        <div className="text-[var(--ink-muted)] truncate">{s.email}</div>
                      </div>
                      <button onClick={() => removeSubscriber(s.id)} className="text-red-500 p-1 cursor-pointer" aria-label="Remove subscriber">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </form>
            </div>
          </div>
        )}

        {/* TAB 3: MONTHLY PLANNER */}
        {tab === 'planner' && (
          <div className="space-y-6">
            <form onSubmit={addPlannerItem} className="rounded-3xl bg-[var(--surface-elevated)] border border-[var(--border)] p-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6 items-end">
              <div className="lg:col-span-2">
                <label className="text-[11px] font-bold uppercase text-[var(--ink-muted)]">Activity / Milestone</label>
                <input
                  required
                  value={planForm.title}
                  onChange={(e) => setPlanForm({ ...planForm, title: e.target.value })}
                  placeholder="e.g. Singapore FDI Roadshow"
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase text-[var(--ink-muted)]">Month</label>
                <input
                  type="month"
                  value={planForm.month}
                  onChange={(e) => setPlanForm({ ...planForm, month: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase text-[var(--ink-muted)]">Category</label>
                <input
                  value={planForm.category}
                  onChange={(e) => setPlanForm({ ...planForm, category: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase text-[var(--ink-muted)]">Priority</label>
                <select
                  value={planForm.priority}
                  onChange={(e) => setPlanForm({ ...planForm, priority: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm"
                >
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-[#e4193b] text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            </form>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {planner.map((p) => (
                <div key={p.id} className="rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border)] p-5 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-[#0c697e] dark:text-[#43c0dc]">{p.month}</span>
                      <span className="rounded-full bg-[var(--surface)] px-2.5 py-0.5 font-semibold">{p.priority}</span>
                    </div>
                    <h3 className={`font-display font-bold text-base mt-2 ${p.status === 'Done' ? 'line-through opacity-60' : ''}`}>{p.title}</h3>
                    <div className="text-xs text-[var(--ink-muted)] mt-1">
                      {p.category} · {p.owner}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-[var(--border)]">
                    <button
                      onClick={() => togglePlannerStatus(p)}
                      className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                        p.status === 'Done'
                          ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-400'
                          : p.status === 'In Progress'
                          ? 'bg-[#ffd93b]/30 text-[#8a6a00] dark:text-[#ffd93b]'
                          : 'bg-[var(--surface)] text-[var(--ink-muted)]'
                      }`}
                    >
                      {p.status}
                    </button>
                    <button onClick={() => deletePlannerItem(p.id)} className="text-red-500 p-1 cursor-pointer" aria-label="Delete planner item">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PLAN MODIFIER */}
        {tab === 'plans' && (
          <div className="grid gap-6 lg:grid-cols-3">
            {packages.map((pkg, idx) => (
              <div key={pkg.id} className="rounded-3xl bg-[var(--surface-elevated)] border border-[var(--border)] p-6 space-y-3">
                <div className="text-xs font-bold uppercase tracking-widest" style={{ color: pkg.accent }}>
                  Tier: {pkg.tier}
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[var(--ink-muted)] uppercase">Plan Name</label>
                  <input
                    value={pkg.name}
                    onChange={(e) => {
                      const next = [...packages];
                      next[idx] = { ...pkg, name: e.target.value };
                      setPackages(next);
                    }}
                    className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[var(--ink-muted)] uppercase">Pricing Badge</label>
                  <input
                    value={pkg.badge}
                    onChange={(e) => {
                      const next = [...packages];
                      next[idx] = { ...pkg, badge: e.target.value };
                      setPackages(next);
                    }}
                    className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[var(--ink-muted)] uppercase">Ideal For</label>
                  <textarea
                    rows={2}
                    value={pkg.idealFor}
                    onChange={(e) => {
                      const next = [...packages];
                      next[idx] = { ...pkg, idealFor: e.target.value };
                      setPackages(next);
                    }}
                    className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[var(--ink-muted)] uppercase">Features (one per line)</label>
                  <textarea
                    rows={6}
                    value={(pkg.features || []).join('\n')}
                    onChange={(e) => {
                      const next = [...packages];
                      next[idx] = { ...pkg, features: e.target.value.split('\n') };
                      setPackages(next);
                    }}
                    className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs leading-relaxed"
                  />
                </div>
                <button
                  onClick={() => savePackage(pkg)}
                  className="w-full py-2.5 rounded-full bg-[#e4193b] text-white text-sm font-bold inline-flex items-center justify-center gap-2 hover:bg-[#be1230] transition cursor-pointer"
                >
                  <Save className="w-4 h-4" /> Save Live Changes
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
}
