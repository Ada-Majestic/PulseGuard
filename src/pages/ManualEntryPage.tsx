import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Save, ClipboardList, Activity, Info } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { analyzeBP } from '../utils/healthLogic';
import { BPRecord } from '../types';

export function ManualEntryPage() {
  const [systolic, setSystolic] = React.useState('');
  const [diastolic, setDiastolic] = React.useState('');
  const [heartRate, setHeartRate] = React.useState('');
  const [age, setAge] = React.useState('');
  const [weight, setWeight] = React.useState('');
  const [symptoms, setSymptoms] = React.useState<string[]>([]);
  
  const navigate = useNavigate();

  const symptomOptions = ['Headache', 'Dizziness', 'Vision Blur', 'Chest Pain', 'Shortness of Breath', 'Nausea'];

  const toggleSymptom = (symptom: string) => {
    setSymptoms(prev => prev.includes(symptom) ? prev.filter(s => s !== symptom) : [...prev, symptom]);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const sys = parseInt(systolic);
    const dia = parseInt(diastolic);
    
    if (isNaN(sys) || isNaN(dia)) return;
    
    const { category, severity } = analyzeBP(sys, dia);
    const record: BPRecord = {
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      systolic: sys,
      diastolic: dia,
      heartRate: heartRate ? parseInt(heartRate) : undefined,
      age: age ? parseInt(age) : undefined,
      weight: weight ? parseFloat(weight) : undefined,
      symptoms,
      type: 'manual',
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
      <div className="max-w-3xl mx-auto flex flex-col gap-10">
        <div className="text-center">
          <h1 className="text-5xl mb-4 leading-none">MANUAL <br/><span className="text-brand-purple italic">DATA ENTRY</span></h1>
          <p className="text-gray-500">Enter your recent blood pressure readings derived from standard cuffs for formal logging.</p>
        </div>

        <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Main Stats Card */}
          <div className="flex flex-col gap-6 p-8 rounded-[2.5rem] glass border border-white/5 relative group">
            <div className="absolute top-4 right-4 text-brand-purple/20 group-hover:text-brand-purple/40 transition-colors">
              <Activity className="w-12 h-12" />
            </div>
            <h2 className="text-xl font-display uppercase tracking-widest text-brand-purple font-black">BP Reading</h2>
            
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-widest text-[#94a3b8] font-bold ml-1">Systolic (Top)</label>
                <input 
                  type="number" 
                  placeholder="120"
                  value={systolic}
                  onChange={(e) => setSystolic(e.target.value)}
                  className="w-full bg-dark-bg/50 border border-border-muted rounded-2xl py-4 px-6 text-2xl font-mono text-white focus:outline-none focus:border-brand-primary/50 transition-all placeholder:text-white/20"
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-widest text-[#94a3b8] font-bold ml-1">Diastolic (Bottom)</label>
                <input 
                  type="number" 
                  placeholder="80"
                  value={diastolic}
                  onChange={(e) => setDiastolic(e.target.value)}
                  className="w-full bg-dark-bg/50 border border-border-muted rounded-2xl py-4 px-6 text-2xl font-mono text-white focus:outline-none focus:border-brand-primary/50 transition-all placeholder:text-white/20"
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-widest text-[#94a3b8] font-bold ml-1">Heart Rate (bpm)</label>
                <input 
                  type="number" 
                  placeholder="72"
                  value={heartRate}
                  onChange={(e) => setHeartRate(e.target.value)}
                  className="w-full bg-dark-bg/50 border border-border-muted rounded-2xl py-4 px-6 text-xl font-mono text-white focus:outline-none focus:border-brand-primary/50 transition-all placeholder:text-white/20"
                />
              </div>
            </div>
          </div>

          {/* Patient Info & Symptoms */}
          <div className="flex flex-col gap-6 p-8 rounded-[2.5rem] glass border border-border-muted bg-card-bg/30">
            <h2 className="text-xl font-display uppercase tracking-widest text-brand-secondary font-black">Metadata</h2>
            
            <div className="flex gap-4">
              <div className="flex-1 flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-widest text-[#94a3b8] font-bold">Age</label>
                <input 
                  type="number" 
                  placeholder="25"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full bg-dark-bg/50 border border-border-muted rounded-xl py-3 px-4 text-white focus:outline-none transition-all placeholder:text-white/20"
                />
              </div>
              <div className="flex-1 flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-widest text-[#94a3b8] font-bold">Weight (kg)</label>
                <input 
                  type="number" 
                  placeholder="70.5"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full bg-dark-bg/50 border border-border-muted rounded-xl py-3 px-4 text-white focus:outline-none transition-all placeholder:text-white/20"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Symptoms experienced</label>
              <div className="flex flex-wrap gap-2">
                {symptomOptions.map(opt => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggleSymptom(opt)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                      symptoms.includes(opt) 
                      ? 'bg-brand-purple border-brand-purple text-dark-bg' 
                      : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
             <button 
              type="submit"
              className="w-full py-6 rounded-3xl bg-brand-purple text-white font-black text-xl glow-purple hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-3 uppercase tracking-tighter"
            >
              Analyze & Save Result
              <ClipboardList className="w-6 h-6" />
            </button>
          </div>
        </form>

        <div className="p-8 rounded-3xl bg-brand-purple/5 border border-brand-purple/10 flex gap-6 items-start">
          <Info className="w-8 h-8 text-brand-purple shrink-0 mt-1" />
          <div className="flex flex-col gap-2">
            <h4 className="font-bold">Privacy Notice</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              All health data entered here is stored locally on your device only. Your information is never shared with third parties without your explicit permission.
            </p>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
