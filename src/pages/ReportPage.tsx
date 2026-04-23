import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Calendar, AlertTriangle, ShieldCheck, ChevronRight, Share2, Download } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { BPRecord } from '../types';
import { getCategoryColor, getCategoryBg } from '../utils/healthLogic';
import { cn } from '../lib/utils';

export function ReportPage() {
  const [records, setRecords] = React.useState<BPRecord[]>([]);

  React.useEffect(() => {
    const raw = localStorage.getItem('bp_records');
    if (raw) setRecords(JSON.parse(raw));
  }, []);

  const latest = records[0];

  const getSeverityText = (severity: number) => {
    if (severity === 0) return "Optimal: Keep up the healthy lifestyle.";
    if (severity === 1) return "Caution: Monitor your sodium intake.";
    if (severity === 2) return "Action Needed: Consult with a specialist about lifestyle changes.";
    if (severity === 3) return "High Risk: Medication and immediate lifestyle overhaul required.";
    return "URGENT: Emergency medical attention recommended.";
  };

  return (
    <PageTransition>
      <div className="flex flex-col gap-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h1 className="text-6xl font-black italic uppercase leading-none text-brand-secondary">Health Report</h1>
            <p className="text-[#94a3b8] mt-2">Comprehensive analysis of your cardiac data history.</p>
          </div>
          <div className="flex gap-4">
             <button className="p-3 rounded-2xl glass hover:bg-white/5 transition-all text-white"><Download className="w-5 h-5"/></button>
             <button className="p-3 rounded-2xl glass hover:bg-white/5 transition-all text-white"><Share2 className="w-5 h-5"/></button>
          </div>
        </div>

        {!latest ? (
          <div className="py-24 text-center glass rounded-[3rem] border-dashed border-border-muted bg-card-bg/20">
            <TrendingUp className="w-16 h-16 text-[#94a3b8] mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white">No Records Yet</h3>
            <p className="text-[#94a3b8] mt-2">Start by taking your first blood pressure reading.</p>
            <a href="/scan" className="mt-8 inline-block px-10 py-4 bg-brand-primary text-white font-bold rounded-full shadow-lg hover:scale-105 transition-all">Check Now</a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Latest Analysis Card */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div className="p-10 rounded-[3rem] glass border border-border-muted bg-gradient-to-br from-brand-primary/10 to-transparent relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 text-white">
                  <Activity size={160} />
                </div>
                
                <div className="flex items-center gap-4 mb-8">
                  <div className={cn("px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest", getCategoryBg(latest.category), getCategoryColor(latest.category))}>
                    {latest.category}
                  </div>
                  <span className="text-[#94a3b8] text-xs font-mono">Recorded {new Date(latest.timestamp).toLocaleString()}</span>
                </div>

                <div className="flex items-end gap-8 mb-10">
                  <div className="flex flex-col">
                    <span className="text-sm font-mono text-[#94a3b8] uppercase tracking-widest">Systolic</span>
                    <span className="text-[7rem] font-display font-black leading-none text-white">{latest.systolic}</span>
                  </div>
                  <span className="text-[5rem] text-white/10 font-thin mb-2">/</span>
                  <div className="flex flex-col">
                    <span className="text-sm font-mono text-[#94a3b8] uppercase tracking-widest">Diastolic</span>
                    <span className="text-[7rem] font-display font-black leading-none text-white/50">{latest.diastolic}</span>
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-dark-bg/40 border border-border-muted backdrop-blur-sm">
                  <h4 className="flex items-center gap-2 font-bold mb-2 text-white">
                    {latest.severity >= 3 ? <AlertTriangle className="text-status-danger" /> : <ShieldCheck className="text-brand-secondary" />}
                    Interpretation
                  </h4>
                  <p className="text-sm text-[#cbd5e1] italic font-medium">"{getSeverityText(latest.severity)}"</p>
                </div>
              </div>

              {/* Suggestions Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-8 rounded-[2rem] glass hover:bg-white/5 transition-all cursor-pointer group bg-card-bg/20">
                  <h3 className="text-lg font-bold mb-2 text-white">Next Steps</h3>
                  <p className="text-sm text-[#94a3b8] mb-4">You have {latest.severity >= 2 ? 'High' : 'Normal'} priority actions to take.</p>
                  <a href="/first-aid" className="flex items-center gap-2 text-brand-secondary text-sm font-bold group-hover:gap-4 transition-all">
                    View Emergency Guide <ChevronRight size={16} />
                  </a>
                </div>
                <div className="p-8 rounded-[2rem] glass hover:bg-white/5 transition-all cursor-pointer group bg-card-bg/20">
                  <h3 className="text-lg font-bold mb-2 text-white">Diet Plan</h3>
                  <p className="text-sm text-[#94a3b8] mb-4">Recommended nutrition based on your {latest.category} status.</p>
                  <a href="/nutrition" className="flex items-center gap-2 text-brand-primary text-sm font-bold group-hover:gap-4 transition-all">
                    Eat for Success <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </div>

            {/* History List */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold font-display uppercase tracking-wider text-white">Log History</h2>
                <div className="px-3 py-1 rounded-full bg-dark-bg/50 text-[10px] uppercase font-bold text-[#94a3b8] tracking-tighter border border-border-muted">
                  {records.length} Entries
                </div>
              </div>
              <div className="flex flex-col gap-4 overflow-y-auto max-h-[600px] pr-2 custom-scrollbar">
                {records.map((r) => (
                  <div key={r.id} className="p-5 rounded-2xl glass border border-border-muted hover:border-brand-primary/30 transition-all flex items-center justify-between bg-card-bg/10">
                    <div className="flex flex-col">
                      <span className="text-lg font-mono font-bold text-white">{r.systolic}/{r.diastolic}</span>
                      <span className="text-[10px] text-[#94a3b8] flex items-center gap-1">
                        <Calendar size={10} /> {new Date(r.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <div className={cn("text-[9px] font-black uppercase px-2 py-1 rounded-lg", getCategoryBg(r.category), getCategoryColor(r.category))}>
                      {r.category.split(' ')[0]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}

function Activity({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  )
}
