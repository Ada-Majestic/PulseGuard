import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { ScanPage } from './pages/ScanPage';
import { ManualEntryPage } from './pages/ManualEntryPage';
import { ReportPage } from './pages/ReportPage';
import { FirstAidPage } from './pages/FirstAidPage';
import { NutritionPage } from './pages/NutritionPage';
import { JessyPage } from './pages/JessyPage';
import { StorePage } from './pages/StorePage';
import { LoginPage } from './pages/LoginPage';
import { motion, AnimatePresence } from 'motion/react';

function AppContent() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/home" element={<LandingPage />} />
            <Route path="/scan" element={<ScanPage />} />
            <Route path="/manual" element={<ManualEntryPage />} />
            <Route path="/reports" element={<ReportPage />} />
            <Route path="/first-aid" element={<FirstAidPage />} />
            <Route path="/nutrition" element={<NutritionPage />} />
            <Route path="/jessy" element={<JessyPage />} />
            <Route path="/shop" element={<StorePage />} />
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        </AnimatePresence>
      </main>
      
      {/* Floating AI Button (Global) */}
      {!isLoginPage && !location.pathname.includes('/jessy') && (
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="fixed bottom-8 right-8 z-[60]"
        >
          <a 
            href="/jessy"
            className="w-16 h-16 rounded-full bg-brand-primary flex items-center justify-center glow-primary hover:scale-110 active:scale-95 transition-all group relative"
          >
            <div className="absolute -top-12 right-0 bg-[#1e293b] border border-[#334155] text-white px-3 py-1 rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
              Need help? Ask Jessy!
            </div>
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <img src="https://api.dicebear.com/7.x/bottts-neutral/svg?seed=jessy" alt="Jessy" className="w-10 h-10" />
            </motion.div>
          </a>
        </motion.div>
      )}

      {!isLoginPage && (
        <footer className="py-12 px-6 border-t border-border-muted bg-dark-bg">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-xl font-display font-black tracking-tight italic text-white">PULSEGUARD</span>
              <p className="text-[#94a3b8] text-sm max-w-xs leading-relaxed font-medium">Empowering the next generation of African health monitoring through intelligence.</p>
            </div>
            <div className="flex gap-8 text-sm text-[#94a3b8]">
              <a href="#" className="hover:text-brand-secondary">Privacy</a>
              <a href="#" className="hover:text-brand-secondary">Terms</a>
              <a href="#" className="hover:text-brand-secondary">Contact</a>
            </div>
            <p className="text-xs text-gray-600">© 2026 PulseGuard Health-Tech. All rights reserved.</p>
          </div>
        </footer>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
