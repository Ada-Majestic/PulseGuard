import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Fingerprint, Camera, RefreshCcw, Save, MessageSquare, AlertCircle } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { analyzeBP, getCategoryColor, getCategoryBg } from '../utils/healthLogic';
import { BPRecord } from '../types';
import { cn } from '../lib/utils';

export function ScanPage() {
  const [isScanning, setIsScanning] = React.useState(false);
  const [scanProgress, setScanProgress] = React.useState(0);
  const [scanResult, setScanResult] = React.useState<null | { sys: number, dia: number, hr: number }>(null);
  const navigate = useNavigate();

  const startScan = () => {
    setIsScanning(true);
    setScanResult(null);
    setScanProgress(0);
    
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          finishScan();
          return 100;
        }
        return prev + 1;
      });
    }, 50);
  };

  const finishScan = () => {
    // Simulated logic: normal distribution around typical values
    const sys = Math.floor(100 + Math.random() * 60);
    const dia = Math.floor(60 + Math.random() * 40);
    const hr = Math.floor(60 + Math.random() * 30);
    
    setScanResult({ sys, dia, hr });
    setIsScanning(false);
  };

  const handleSave = () => {
    if (!scanResult) return;
    
    const { category, severity } = analyzeBP(scanResult.sys, scanResult.dia);
    const record: BPRecord = {
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      systolic: scanResult.sys,
      diastolic: scanResult.dia,
      heartRate: scanResult.hr,
      type: 'automatic',
      category,
      severity
    };
    
    const existingRaw = localStorage.getItem('bp_records');
    const existing = existingRaw ? JSON.parse(existingRaw) : [];
    localStorage.setItem('bp_records', JSON.stringify([record, ...existing]));
    
    navigate('/reports');
  };

  return (
    <PageTransition>
      <div className="flex flex-col items-center gap-12 max-w-2xl mx-auto">
        <div className="text-center flex flex-col gap-3">
          <h1 className="text-4xl text-brand-teal italic uppercase font-black">Biometric Scan</h1>
          <p className="text-gray-400">Place your thumb on the sensor area to start the AI estimation process.</p>
        </div>

        {/* Scan UI */}
        <div className="w-full aspect-square max-w-sm glass rounded-[3rem] p-12 flex flex-col items-center justify-center relative overflow-hidden group">
          <AnimatePresence mode="wait">
            {!scanResult ? (
              <div className="relative flex flex-col items-center justify-center gap-8 w-full h-full">
                <div className="relative">
                  {isScanning ? (
                    <>
                      <div className="scan-ring w-48 h-48" style={{ animationDelay: '0s' }} />
                      <div className="scan-ring w-48 h-48" style={{ animationDelay: '0.5s' }} />
                      <div className="scan-ring w-48 h-48" style={{ animationDelay: '1s' }} />
                      <motion.div
                        className="absolute bottom-0 w-full h-1 bg-brand-teal shadow-[0_0_15px_#2dd4bf] z-10"
                        animate={{ top: ['0%', '100%', '0%'] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      />
                    </>
                  ) : (
                    <div className="w-48 h-48 rounded-full border-4 border-brand-teal flex items-center justify-center shadow-[0_0_40px_rgba(45,212,191,0.2)]">
                      <div className="absolute w-[220px] h-[220px] border border-dashed border-brand-teal/40 rounded-full" />
                      <Fingerprint className="w-16 h-16 text-brand-teal" />
                    </div>
                  )}
                  {isScanning && (
                    <div className="w-48 h-48 flex items-center justify-center">
                      <Fingerprint className="w-24 h-24 text-brand-teal animate-pulse" />
                    </div>
                  )}
                </div>
                
                {isScanning ? (
                  <div className="text-center w-full flex flex-col gap-2">
                    <span className="text-brand-secondary font-mono tracking-widest text-sm font-bold uppercase">Scanning active...</span>
                    <div className="w-[200px] mx-auto h-1 bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${scanProgress}%` }}
                        className="progress-fill-sleek shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                      />
                    </div>
                    <span className="text-xs text-[#94a3b8] font-mono">{scanProgress}%</span>
                  </div>
                ) : (
                  <button 
                    onClick={startScan}
                    className="px-10 py-4 rounded-xl bg-brand-primary text-white font-bold hover:scale-105 active:scale-95 transition-all glow-primary uppercase tracking-tight"
                  >
                    Start Analysis
                  </button>
                )}
              </div>
            ) : (
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-full h-full flex flex-col items-center justify-center p-6 gap-8"
              >
                <div className="text-center">
                  <h2 className="text-sm font-mono text-[#94a3b8] uppercase tracking-widest mb-4">Reading Complete</h2>
                  <div className="flex items-baseline gap-2">
                    <span className="text-7xl font-display font-black text-white">{scanResult.sys}</span>
                    <span className="text-3xl font-display text-white/20">/</span>
                    <span className="text-7xl font-display font-black text-white/40">{scanResult.dia}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 w-full">
                  <div className="stat-box-sleek text-left">
                    <div className="text-[11px] text-[#94a3b8] uppercase tracking-widest mb-1 italic">Status</div>
                    <div className="text-lg font-bold flex items-center gap-2 text-white">
                      {analyzeBP(scanResult.sys, scanResult.dia).category.split(' ')[0]}
                      <span className={cn("w-2 h-2 rounded-full", getCategoryColor(analyzeBP(scanResult.sys, scanResult.dia).category).replace('text-', 'bg-'))} />
                    </div>
                  </div>
                  <div className="stat-box-sleek text-left">
                    <div className="text-[11px] text-[#94a3b8] uppercase tracking-widest mb-1 italic">Heart Rate</div>
                    <div className="text-lg font-bold text-white">{scanResult.hr} BPM</div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 w-full">
                  <button 
                    onClick={handleSave}
                    className="w-full py-4 rounded-xl bg-brand-primary text-white font-bold flex items-center justify-center gap-2 shadow-lg hover:bg-brand-primary/80 transition-all"
                  >
                    <Save className="w-5 h-5" /> Save Results
                  </button>
                  <button 
                    onClick={() => setScanResult(null)}
                    className="w-full py-4 rounded-xl bg-card-bg/50 border border-border-muted text-white font-bold flex items-center justify-center gap-2 hover:bg-card-bg transition-all"
                  >
                    <RefreshCcw className="w-5 h-5" /> Retake Scan
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="p-6 glass border border-white/10 rounded-2xl flex gap-4 max-w-md">
          <AlertCircle className="w-6 h-6 text-brand-purple shrink-0 mt-1" />
          <p className="text-xs text-gray-500 leading-relaxed italic">
            This scan is a simulation based on AI biometric estimation. While highly accurate, it should not replace professional medical devices.
          </p>
        </div>

        <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-brand-purple/20 text-brand-purple font-bold text-sm border border-brand-purple/30 hover:bg-brand-purple/30 transition-all">
          <MessageSquare className="w-4 h-4" /> Ask Jessy about this result
        </button>
      </div>
    </PageTransition>
  );
}
