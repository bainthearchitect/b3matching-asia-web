import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Mail, Phone, MapPin, Linkedin, Globe, MessageSquare, CheckCircle2, ChevronDown, User } from 'lucide-react';
import { BRAND } from '../data/siteData';
import DeckDrawer from './DeckDrawer';
import ScrollToTop from './ui/ScrollToTop';
import CustomCursor from './ui/CustomCursor';
import { LANGUAGES, useLanguage } from '../context/LanguageContext';

export default function Layout({ children, drawerOpen, openDrawer, closeDrawer, drawerInterest }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solidNav, setSolidNav] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [newsEmail, setNewsEmail] = useState('');
  const [newsMsg, setNewsMsg] = useState('');
  const location = useLocation();
  const { lang, setLang, t } = useLanguage();

  const NAV_ITEMS = [
    { to: '/services', label: t('navPackages') },
    { to: '/sectors', label: t('navSectors') },
    { to: '/about', label: t('navAbout') },
    { to: '/contact', label: t('navContact') },
  ];

  useEffect(() => {
    const onScroll = () => {
      setSolidNav(window.scrollY > window.innerHeight * 0.28 || location.pathname === '/admin');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setLangOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!newsEmail.trim()) return;
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsEmail }),
      });
      const data = await res.json();
      setNewsMsg(data.message || data.error || 'Subscribed!');
      if (data.ok) setNewsEmail('');
    } catch {
      setNewsMsg('Unable to subscribe right now.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-[var(--ink)]">
      <CustomCursor />

      {/* Fixed 74px Krung-template Navigation Bar (NO Admin CRM link exposed publicly) */}
      <header
        className={`fixed top-0 left-0 right-0 h-[74px] z-40 transition-all duration-500 border-b ${
          solidNav
            ? 'bg-[#f7d9c6]/88 backdrop-blur-md text-[#1d1a1c] border-[#1d1a1c]/10'
            : 'bg-transparent text-white/95 border-white/28'
        }`}
      >
        <div className="max-w-full h-full px-5 sm:px-8 lg:px-[clamp(24px,7.5vw,150px)] flex items-center justify-between gap-4">
          {/* Left: Brand + divider + Vietnam GTM */}
          <div className="flex items-center shrink-0">
            <Link to="/" className="font-display font-light text-[22px] sm:text-[26px] tracking-tight whitespace-nowrap text-inherit">
              B3matching Asia
            </Link>
            <span className="hidden md:block w-px h-9 bg-current opacity-40 mx-6" aria-hidden="true" />
            <span className="hidden md:inline-flex items-center gap-1 text-[12.5px] font-medium opacity-90 whitespace-nowrap">
              Vietnam GTM <ChevronDown className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Center nav links with underline wipe */}
          <nav className="hidden lg:flex items-center gap-9" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `nav-wipe-link text-[14.5px] font-medium whitespace-nowrap ${isActive ? 'active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right side: B-English + Language Globe + Pill Button (Contact / Request Deck — NOT Admin!) */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <Link to="/b-english" className="hidden sm:inline text-[14px] font-medium whitespace-nowrap hover:opacity-75 transition">
              B-English
            </Link>

            {/* Globe language popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((o) => !o)}
                className="inline-flex items-center gap-1 p-1.5 rounded-full hover:bg-black/10 transition cursor-pointer"
                aria-label="Select language"
              >
                <Globe className="w-[18px] h-[18px]" />
                <span className="text-[11px] font-semibold uppercase hidden sm:inline">{lang}</span>
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    className="absolute right-0 mt-2 w-40 rounded-2xl bg-white text-[#1d1a1c] shadow-2xl border border-[#1d1a1c]/10 p-1.5 z-50"
                  >
                    {LANGUAGES.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => {
                          setLang(l.code);
                          setLangOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-medium flex items-center justify-between cursor-pointer ${
                          l.code === lang ? 'bg-[#f7d9c6] font-bold' : 'hover:bg-[#fbe7da]'
                        }`}
                      >
                        <span>{l.name}</span>
                        <span className="opacity-55">{l.label}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Pill button: opens Request Deck Drawer on desktop, toggles menu on mobile */}
            <button
              type="button"
              onClick={() => {
                if (window.innerWidth < 1024) setMobileOpen((o) => !o);
                else openDrawer('Market Entry Deck');
              }}
              aria-label="Open menu or request deck"
              className="inline-flex items-center gap-2.5 px-2.5 py-1.5 rounded-[9px] border-[1.5px] border-current bg-transparent transition hover:opacity-80 cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span
                className={`w-[22px] h-[22px] rounded-full flex items-center justify-center ${
                  solidNav ? 'bg-[#1d1a1c] text-[#f7d9c6]' : 'bg-white text-[#54404a]'
                }`}
              >
                <User className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer (NO Admin CRM link) */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden bg-[#f7d9c6] text-[#1d1a1c] border-t border-[#1d1a1c]/10 shadow-xl"
            >
              <div className="px-5 py-4 flex flex-col gap-1">
                <NavLink to="/" end className="px-3 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/60">
                  {t('navHome')}
                </NavLink>
                {NAV_ITEMS.map((item) => (
                  <NavLink key={item.to} to={item.to} className="px-3 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/60">
                    {item.label}
                  </NavLink>
                ))}
                <NavLink to="/b-english" className="px-3 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/60">
                  B-English
                </NavLink>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    openDrawer('Market Entry Deck');
                  }}
                  className="mt-2 w-full py-3 rounded-full bg-[#f39419] text-white font-bold text-sm cursor-pointer"
                >
                  {t('ctaDeck')}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">{children}</main>

      {/* Newsletter Signup Band */}
      <section className="py-14 px-5 border-t border-[#1d1a1c]/10 bg-[#fbe7da]/75">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h3 className="font-serif-display text-2xl sm:text-3xl text-[#1d1a1c]">{t('newsletterTitle')}</h3>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto">
            <input
              type="email"
              required
              value={newsEmail}
              onChange={(e) => setNewsEmail(e.target.value)}
              placeholder={t('newsletterPlaceholder')}
              className="flex-1 rounded-full border border-[#1d1a1c]/15 bg-white px-5 py-3 text-sm text-[#1d1a1c] focus:outline-none focus:ring-2 focus:ring-[#f39419]"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-[#1d1a1c] text-white text-sm font-semibold hover:bg-[#f39419] transition cursor-pointer"
            >
              {t('newsletterBtn')}
            </button>
          </form>
          {newsMsg && (
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" /> {newsMsg}
            </p>
          )}
        </div>
      </section>

      {/* Warm Editorial Footer (NO Admin CRM link exposed publicly) */}
      <footer className="bg-[#f7d9c6] text-[#1d1a1c] border-t border-[#1d1a1c]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 py-14 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="font-display font-light text-2xl">B3matching Asia</div>
            <p className="text-sm text-[#5c5156] leading-relaxed max-w-md">{t('heroSub')}</p>
            <button
              onClick={() => openDrawer('Vietnam Market Entry Plan')}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#f39419] text-white font-semibold text-sm hover:brightness-105 transition cursor-pointer"
            >
              <Mail className="w-4 h-4" /> {t('ctaDeck')}
            </button>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm text-[#5c5156]">
            <h4 className="font-serif-display text-lg text-[#1d1a1c] mb-3">Explore</h4>
            <Link to="/" className="block hover:text-[#1d1a1c] transition">{t('navHome')}</Link>
            {NAV_ITEMS.map((item) => (
              <Link key={item.to} to={item.to} className="block hover:text-[#1d1a1c] transition">
                {item.label}
              </Link>
            ))}
            <Link to="/b-english" className="block hover:text-[#1d1a1c] transition">B-English</Link>
          </div>

          <div className="md:col-span-4 space-y-2 text-sm text-[#5c5156]">
            <h4 className="font-serif-display text-lg text-[#1d1a1c] mb-3">Direct Contact</h4>
            <p className="font-semibold text-[#1d1a1c]">
              {BRAND.leader.name} · {BRAND.leader.role}
            </p>
            <a href={BRAND.phoneHref} className="flex items-center gap-2 hover:text-[#1d1a1c] transition">
              <Phone className="w-4 h-4 shrink-0" /> {BRAND.phoneDisplay}
            </a>
            <a href={`mailto:${BRAND.emailPrimary}`} className="flex items-center gap-2 hover:text-[#1d1a1c] transition">
              <Mail className="w-4 h-4 shrink-0" /> {BRAND.emailPrimary}
            </a>
            <div className="flex items-start gap-2 pt-1 text-xs">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
              <span>222 Dien Bien Phu, D3 &amp; QTSC 1, D12, Ho Chi Minh City, Vietnam</span>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <a href={BRAND.linkedinCompany} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-[#1d1a1c]/20 px-3 py-1 text-xs font-semibold hover:bg-[#1d1a1c] hover:text-white transition">
                <Linkedin className="w-3.5 h-3.5" /> Company
              </a>
              <a href={BRAND.linkedinLucy} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-[#1d1a1c]/20 px-3 py-1 text-xs font-semibold hover:bg-[#1d1a1c] hover:text-white transition">
                <Linkedin className="w-3.5 h-3.5" /> Lucy Vo
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 py-5 border-t border-[#1d1a1c]/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#5c5156]">
          <span>© {new Date().getFullYear()} B3matching Asia · {BRAND.website}</span>
          <span>Connecting Vietnam with India, Singapore, Taiwan &amp; beyond</span>
        </div>
      </footer>

      {/* Floating Chat Button */}
      <motion.button
        onClick={() => openDrawer('Quick Inquiry')}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1d1a1c] text-white px-5 py-3 text-sm font-semibold shadow-2xl hover:bg-[#f39419] transition cursor-pointer"
        aria-label="Open chat and request deck drawer"
      >
        <MessageSquare className="w-4 h-4 text-[#f7c325]" />
        <span>Chat with us</span>
      </motion.button>

      <ScrollToTop />
      <DeckDrawer open={drawerOpen} onClose={closeDrawer} defaultInterest={drawerInterest} />
    </div>
  );
}
