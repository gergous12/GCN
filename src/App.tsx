/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import Pricing from './components/Pricing';
import Coverage from './components/Coverage';
import Features from './components/Features';
import CTABand from './components/CTABand';
import Footer from './components/Footer';
import SupportPage from './pages/SupportPage';
import AboutPage from './pages/AboutPage';

function AnimatedPage({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

function LandingPage() {
  return (
    <>
      <div id="beranda"><Hero /></div>
      <StatsBar />
      <div id="paket"><Pricing /></div>
      <div id="jangkauan"><Coverage /></div>
      <div id="tentang"><Features /></div>
      <CTABand />
    </>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-hidden">
      <Navbar />
      <main className="flex-grow pt-[72px]">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<AnimatedPage><LandingPage /></AnimatedPage>} />
            <Route path="/support" element={<AnimatedPage><SupportPage /></AnimatedPage>} />
            <Route path="/about" element={<AnimatedPage><AboutPage /></AnimatedPage>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

