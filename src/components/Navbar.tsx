import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, Menu, X, ShoppingCart, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  if (location.pathname === '/') return null;

  const navLinks = [
    { name: 'Home', path: '/home' },
    { name: 'Manual Entry', path: '/manual' },
    { name: 'Reports', path: '/reports' },
    { name: 'First Aid', path: '/first-aid' },
    { name: 'Nutrition', path: '/nutrition' },
    { name: 'Shop', path: '/shop' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-dark-bg/80 backdrop-blur-md border-b border-border-muted h-20">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <Link to="/home" className="flex items-center gap-3 group">
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-display font-black text-brand-secondary uppercase tracking-tighter">PULSEGUARD</span>
            <span className="text-[10px] font-black text-[#64748b] dark:text-[#94a3b8] uppercase tracking-[0.2em] hidden md:block border-l border-border-muted pl-4">v.3.0</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "nav-item-sleek text-[#94a3b8] hover:text-white",
                location.pathname === link.path && "nav-item-sleek-active"
              )}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center gap-4 ml-6 border-l border-border-muted pl-6">
            <Link to="/cart" className="relative p-2 rounded-xl hover:bg-card-bg transition-colors text-[#94a3b8]">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-primary rounded-full text-[10px] flex items-center justify-center font-bold text-white">0</span>
            </Link>
            <Link 
              to="/jessy" 
              className="px-5 py-2.5 rounded-xl border border-brand-secondary text-brand-secondary font-bold text-sm hover:bg-brand-secondary/10 transition-all flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              Talk to Jessy
            </Link>
            <Link to="/" className="text-sm font-bold text-[#94a3b8] hover:text-white transition-colors px-3">
              Logout
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-0 w-full glass border-b border-white/10 p-6 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium p-2"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/"
              onClick={() => setIsOpen(false)}
              className="text-[#94a3b8] p-3 rounded-xl border border-border-muted font-bold text-center"
            >
              Logout
            </Link>
            <Link 
              to="/jessy"
              onClick={() => setIsOpen(false)}
              className="bg-brand-secondary text-dark-bg p-4 rounded-xl font-bold flex items-center justify-center gap-2"
            >
              <MessageSquare /> Talk to Jessy
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
