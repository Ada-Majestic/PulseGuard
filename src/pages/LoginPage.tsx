import React from 'react';
import { motion } from 'motion/react';
import { Lock, Mail, ChevronRight, Fingerprint, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulation of login
    setTimeout(() => {
      setIsLoading(false);
      navigate('/home');
    }, 1500);
  };

  return (
    <PageTransition>
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-brand-primary/10 border border-brand-primary/20 mb-6 glow-primary">
              <Heart className="w-10 h-10 text-brand-primary" />
            </div>
            <h1 className="text-4xl font-display font-black text-white uppercase tracking-tighter mb-2">Welcome Back</h1>
            <p className="text-[#94a3b8] font-medium">Continue your heart health journey with PulseGuard.</p>
          </motion.div>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="p-10 rounded-[3rem] glass border border-border-muted bg-card-bg/20 backdrop-blur-xl relative overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent" />
            
            <form onSubmit={handleLogin} className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-black uppercase tracking-widest text-[#94a3b8] ml-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-12 pr-4 py-4 bg-dark-bg/60 border border-border-muted rounded-2xl text-white focus:outline-none focus:border-brand-primary/50 transition-all placeholder:text-[#94a3b8]/30"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center ml-2">
                  <label className="text-xs font-black uppercase tracking-widest text-[#94a3b8]">Password</label>
                  <a href="#" className="text-[10px] uppercase font-bold text-brand-secondary hover:underline">Forgot?</a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-4 bg-dark-bg/60 border border-border-muted rounded-2xl text-white focus:outline-none focus:border-brand-primary/50 transition-all placeholder:text-[#94a3b8]/30"
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full py-4 mt-2 bg-brand-primary hover:bg-brand-primary/90 text-white font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-brand-primary/20 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                ) : (
                  <>
                    Sign In <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              <div className="relative flex items-center justify-center my-2">
                <div className="absolute w-full h-[1px] bg-border-muted" />
                <span className="relative bg-[#1e293b] px-4 text-[10px] font-black uppercase tracking-[0.2em] text-[#64748b]">Or continue with</span>
              </div>

              <button 
                type="button"
                className="w-full py-4 bg-white/5 border border-border-muted hover:bg-white/10 text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-all"
              >
                <Fingerprint className="w-5 h-5 text-brand-secondary" />
                Biometric Sign In
              </button>
            </form>
          </motion.div>

          <p className="text-center mt-8 text-sm text-[#94a3b8]">
            New to PulseGuard? <a href="#" className="font-bold text-white hover:text-brand-secondary transition-colors underline underline-offset-4">Create an account</a>
          </p>
        </div>
      </div>
    </PageTransition>
  );
}
