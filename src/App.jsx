import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';

// Route-level code splitting for faster initial loads
const HomePage = lazy(() => import('./pages/HomePage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const SectorsPage = lazy(() => import('./pages/SectorsPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const BEnglishPage = lazy(() => import('./pages/BEnglishPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));

const PAGE_TITLES = {
  '/': 'B3matching Asia — Go-To-Market Partner in Vietnam',
  '/services': 'Packages & Readiness Check — B3matching Asia',
  '/sectors': 'Focus Sectors & Field Activities — B3matching Asia',
  '/about': 'About & Leadership — B3matching Asia',
  '/b-english': 'B-English — Coaching & Corporate Training | B3matching Asia',
  '/contact': 'Contact & Deck Request — B3matching Asia',
  '/admin': 'Admin Studio & Mini-CRM — B3matching Asia',
};

function RouteLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-[var(--ink-muted)]">
        <span className="w-2 h-2 rounded-full bg-[#e4193b] animate-pulse" />
        Loading view...
      </div>
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerInterest, setDrawerInterest] = useState('Market Entry Deck');

  useEffect(() => {
    document.title = PAGE_TITLES[location.pathname] || PAGE_TITLES['/'];
  }, [location.pathname]);

  const openDrawer = (interest = 'Market Entry Deck') => {
    setDrawerInterest(interest);
    setDrawerOpen(true);
  };

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <Layout
      drawerOpen={drawerOpen}
      openDrawer={openDrawer}
      closeDrawer={closeDrawer}
      drawerInterest={drawerInterest}
    >
      <Suspense fallback={<RouteLoader />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage openDrawer={openDrawer} />} />
            <Route path="/services" element={<ServicesPage openDrawer={openDrawer} />} />
            <Route path="/sectors" element={<SectorsPage openDrawer={openDrawer} />} />
            <Route path="/about" element={<AboutPage openDrawer={openDrawer} />} />
            <Route path="/b-english" element={<BEnglishPage openDrawer={openDrawer} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<HomePage openDrawer={openDrawer} />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </Layout>
  );
}
