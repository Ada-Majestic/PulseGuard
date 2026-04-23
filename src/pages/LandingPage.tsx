import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Activity, ShieldCheck, Zap, Globe, Fingerprint, Heart } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';

export function LandingPage() {
  const features = [
    { 
      icon: <Fingerprint className="w-8 h-8 text-brand-secondary" />, 
      title: "AI Thumbprint Estimation", 
      desc: "Simulate blood pressure checks using advanced biometric estimation logic." 
    },
    { 
      icon: <Zap className="w-8 h-8 text-brand-primary" />, 
      title: "Real-time Analysis", 
      desc: "Get instant results and risk categorization based on international medical standards." 
    },
    { 
      icon: <Globe className="w-8 h-8 text-blue-500" />, 
      title: "Multilingual Support", 
      desc: "Jessy assistant understands English, Pidgin, Igbo, and Yoruba." 
    },
    { 
      icon: <Activity className="w-8 h-8 text-status-success" />, 
      title: "Smart Tracking", 
      desc: "Keep a detailed history of your readings and observe trends over time." 
    },
    { 
      icon: <ShieldCheck className="w-8 h-8 text-status-warning" />, 
      title: "Safety Guidance", 
      desc: "Immediate first-aid instructions for high-reading emergencies." 
    },
    { 
      icon: <Heart className="w-8 h-8 text-status-danger" />, 
      title: "Heart-Friendly Nutrition", 
      desc: "Personalized meal recommendations using local African ingredients." 
    }
  ];

  return (
    <PageTransition>
      <div className="flex flex-col gap-24">
        {/* Hero Section */}
        <div className="relative overflow-hidden flex flex-col md:flex-row items-center gap-12 py-12">
          <div className="flex-1 z-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-6xl md:text-8xl leading-[0.9] mb-6">
                MONITOR <br />
                <span className="text-brand-secondary italic uppercase font-black">YOUR HEART</span> <br />
                WITH <span className="text-brand-primary">AI</span>
              </h1>
              <p className="text-[#94a3b8] text-lg mb-8 max-w-lg leading-relaxed">
                Experience the next revolution in personalized health. PulseGuard uses intelligent estimation and multilingual assistance to keep your blood pressure in check.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/scan" 
                  className="px-8 py-4 rounded-full bg-brand-primary text-white font-bold text-lg hover:scale-105 active:scale-95 transition-all shadow-xl shadow-brand-primary/20"
                >
                  Start Scan Now
                </Link>
                <Link 
                  to="/manual" 
                  className="px-8 py-4 rounded-full glass border border-border-muted font-bold text-lg hover:bg-card-bg transition-all"
                >
                  Manual Entry
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="flex-1 relative flex justify-center items-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative w-72 h-[500px] bg-dark-bg border-4 border-white/10 rounded-[3rem] shadow-2xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-brand-secondary/20 to-transparent pointer-events-none" />
              <div className="p-8 flex flex-col gap-6 h-full justify-center">
                <div className="w-full h-32 glass rounded-2xl flex flex-col items-center justify-center gap-2">
                  <Activity className="text-brand-secondary animate-pulse" />
                  <span className="text-2xl font-mono">120/80</span>
                  <span className="text-[10px] uppercase tracking-widest opacity-50">Normal</span>
                </div>
                <div className="w-full h-32 glass rounded-2xl flex flex-col items-center justify-center p-4">
                  <Fingerprint className="w-16 h-16 text-brand-secondary/80 mb-2" />
                  <span className="text-[10px] text-center opacity-50">Press Thumb to Scan</span>
                </div>
              </div>
            </motion.div>
            
            {/* Decorative circles */}
            <div className="absolute -z-10 w-96 h-96 bg-brand-primary/20 blur-[120px] rounded-full" />
            <div className="absolute -z-10 w-80 h-80 bg-brand-secondary/10 blur-[100px] rounded-full translate-x-32 translate-y-32" />
          </div>
        </div>

        {/* Features Grid */}
        <section className="flex flex-col gap-12">
          <div className="text-center flex flex-col gap-4">
            <h2 className="text-4xl">Pioneering Health Solutions</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Our platform combines cutting-edge AI with local context to provide the most accessible health monitoring in Africa.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl glass border border-white/5 flex flex-col gap-4 group hover:border-white/20 transition-all"
              >
                <div className="mb-2 p-4 rounded-2xl bg-white/5 w-fit group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-xl font-display">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Jessy Assistant Section */}
        <section className="p-12 rounded-[3.5rem] bg-gradient-to-br from-brand-primary/10 to-transparent border border-white/5 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/20 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="flex-1 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-brand-primary/20 border border-brand-primary/30 text-brand-primary text-xs font-bold uppercase tracking-widest w-fit">
              AI Assistant
            </div>
            <h2 className="text-5xl leading-tight">Meet <span className="text-brand-primary italic focus:text-brand-secondary">Jessy</span>, Your Personal Health Concierge</h2>
            <p className="text-gray-400">
              "How body? I dey here to help you translate your result and give you beta food wey go keep your heart strong."
            </p>
            <div className="flex flex-col gap-2">
              {["Explains your BP results", "Suggests Nigerian-friendly diets", "Understands Pidgin & Igbo", "Always available 24/7"].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                  {item}
                </div>
              ))}
            </div>
            <Link to="/jessy" className="mt-4 px-8 py-3 rounded-full bg-white text-dark-bg font-bold w-fit hover:scale-105 transition-all">Talk to Jessy</Link>
          </div>
          <div className="flex-1 flex justify-center">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
               <img src="https://api.dicebear.com/7.x/bottts-neutral/svg?seed=jessy" alt="Jessy" className="w-64 h-64 drop-shadow-[0_0_30px_rgba(37,99,235,0.3)]" />
            </motion.div>
          </div>
        </section>

        {/* Upgrade to Pro Section */}
        <section className="relative p-1 bg-gradient-to-r from-brand-primary/40 via-brand-secondary/40 to-brand-primary/40 rounded-[3.5rem] overflow-hidden group">
          <div className="absolute inset-0 bg-dark-bg/90 rounded-[3.5rem] m-[1px]" />
          
          <div className="relative p-12 flex flex-col md:flex-row items-center justify-between gap-8 z-10">
            <div className="flex flex-col gap-4 max-w-xl text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/20 border border-brand-primary/30 text-brand-primary text-[10px] font-black uppercase tracking-[0.2em] w-fit mx-auto md:mx-0">
                PulseGuard Pro
              </div>
              <h2 className="text-4xl md:text-5xl leading-tight">Unlock Your <span className="text-brand-secondary italic">Full Potential</span></h2>
              <p className="text-[#94a3b8] leading-relaxed">
                Get unlimited AI scans, advanced medical-grade report exports, and premium direct access to Jessy AI for personalized health coaching.
              </p>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="text-center md:text-right hidden sm:block">
                <span className="block text-3xl font-black text-white">₦5,000</span>
                <span className="text-[10px] text-[#64748b] uppercase tracking-widest font-bold">Per Month</span>
              </div>
              <button className="px-10 py-5 rounded-full bg-brand-primary text-white font-black text-lg hover:scale-105 active:scale-95 transition-all glow-primary shadow-2xl uppercase tracking-wider">
                Upgrade to Pro
              </button>
            </div>
          </div>
          
          {/* Decorative background effects */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-brand-primary/10 blur-[100px] rounded-full group-hover:bg-brand-primary/20 transition-all duration-700" />
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-brand-secondary/10 blur-[100px] rounded-full group-hover:bg-brand-secondary/20 transition-all duration-700" />
        </section>
      </div>
    </PageTransition>
  );
}
