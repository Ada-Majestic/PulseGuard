import React from 'react';
import { motion } from 'motion/react';
import { Wind, Droplet, Move, StopCircle, PhoneCall, AlertCircle, Info } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';

export function FirstAidPage() {
  const emergencySteps = [
    {
      icon: <Wind className="text-blue-400" />,
      title: "Control Breathing",
      text: "Sit upright. Take slow, deep breaths—in for 4 seconds, hold for 4, out for 4. Panic worsens blood pressure."
    },
    {
      icon: <StopCircle className="text-red-500" />,
      title: "Immediate Rest",
      text: "Stop all physical activity immediately. Sit or lie back in a quiet, dark room if possible."
    },
    {
      icon: <Droplet className="text-brand-teal" />,
      title: "Hydrate Moderately",
      text: "Sip small amounts of water. Avoid caffeine, alcohol, or energy drinks which spike heart rate."
    },
    {
      icon: <Move className="text-yellow-400" />,
      title: "Loosen Clothing",
      text: "Loosen any tight clothing around your neck, waist, or chest to improve circulation and comfort."
    }
  ];

  const warningSigns = [
    "Severe headache",
    "Shortness of breath",
    "Nosebleeds",
    "Chest pain",
    "Vision changes",
    "Blood in urine",
    "Pounding in chest/ears"
  ];

  return (
    <PageTransition>
      <div className="flex flex-col gap-16 max-w-4xl mx-auto">
        <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-status-danger/10 border border-status-danger/20 text-status-danger text-xs font-black uppercase tracking-widest mb-6">
              Critical Guidance
            </div>
            <h1 className="text-6xl font-black italic text-status-danger uppercase leading-none">First Aid</h1>
            <p className="text-[#94a3b8] mt-4 max-w-2xl mx-auto">Immediate actions to stabilize your condition before seeking professional medical help. Always call emergency services for symptoms of a stroke or heart attack.</p>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {emergencySteps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-[2.5rem] glass border border-border-muted flex flex-col gap-4 relative group hover:bg-card-bg/20 transition-all bg-card-bg/10"
            >
              <div className="w-14 h-14 rounded-2xl bg-dark-bg/50 border border-border-muted flex items-center justify-center group-hover:scale-110 transition-transform">
                {React.cloneElement(step.icon as React.ReactElement, { size: 32 })}
              </div>
              <h3 className="text-xl font-bold uppercase tracking-tight text-white">{step.title}</h3>
              <p className="text-[#94a3b8] text-sm leading-relaxed">{step.text}</p>
            </motion.div>
          ))}
        </section>

        <section className="flex flex-col md:flex-row gap-12 py-12">
           <div className="flex-1 p-10 rounded-[3rem] bg-status-danger/5 border border-status-danger/10 glass">
              <h2 className="text-2xl font-black mb-6 uppercase text-status-danger flex items-center gap-3">
                <AlertCircle /> Warning Signs
              </h2>
              <ul className="flex flex-col gap-3">
                {warningSigns.map((sign, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-[#cbd5e1] font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-status-danger" />
                    {sign}
                  </li>
                ))}
              </ul>
              <div className="mt-10 p-6 rounded-2xl bg-dark-bg/60 border border-status-danger/20 shadow-xl flex flex-col gap-4">
                 <p className="text-xs font-bold text-status-danger uppercase tracking-widest">Emergency Hotline</p>
                 <a href="tel:112" className="text-4xl font-black text-white flex items-center gap-3 active:scale-95 transition-transform">
                    <PhoneCall className="w-8 h-8 text-status-danger" /> 112
                 </a>
                 <p className="text-[10px] text-[#94a3b8]">Contact emergency services immediately if you experience these symptoms.</p>
              </div>
           </div>

           <div className="flex-1 flex flex-col gap-8 justify-center">
              <h2 className="text-4xl leading-tight text-white font-display">Safety is <br/> our <span className="text-brand-secondary italic">priority.</span></h2>
              <p className="text-[#94a3b8] leading-relaxed">
                If your systolic reading is over 180 or diastolic is over 120, wait five minutes and test again. 
                If your readings are still unusually high, contact your doctor immediately. 
                You could be experiencing a hypertensive crisis.
              </p>
              <div className="p-6 rounded-2xl glass border border-border-muted bg-card-bg/20 flex gap-4">
                <Info className="text-brand-secondary shrink-0" />
                <p className="text-xs text-[#94a3b8] leading-relaxed italic">
                  Medical Disclaimer: These instructions are for informational purposes and do not replace professional advice. 
                  Always follow your doctor's specific protocols.
                </p>
              </div>
           </div>
        </section>
      </div>
    </PageTransition>
  );
}
