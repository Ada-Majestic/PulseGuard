import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle, Droplets, Utensils, Leaf, Coffee } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';

export function NutritionPage() {
  const foodsToEat = [
    { name: "Ugwu (Fluted Pumpkin)", type: "Leafy Green", benefits: "Rich in potassium and fiber.", local: true },
    { name: "Oatmeal", type: "Whole Grain", benefits: "Lowers cholesterol and systolic pressure.", local: false },
    { name: "Beans", type: "Legumes", benefits: "High fiber and magnesium content.", local: true },
    { name: "Garden Egg", type: "Vegetable", benefits: "Low calorie, high potassium.", local: true },
    { name: "Avocado", type: "Healthy Fat", benefits: "Helps regulate blood flow.", local: true },
    { name: "Garlic", type: "Superfood", benefits: "Natural vasodilator properties.", local: true },
    { name: "Unsalted Nuts", type: "Snack", benefits: "Magnesium and healthy fats.", local: false },
    { name: "Watermelon", type: "Fruit", benefits: "Citrus content helps artery elasticity.", local: true }
  ];

  const foodsToAvoid = [
    { name: "Salted Maggi/Seasonings", reason: "Extreme sodium content spikes BP." },
    { name: "Fried Plantains (Dodo)", reason: "Excess saturated fats from reused oils." },
    { name: "Canned Soups/Foods", reason: "Preserved with high sodium levels." },
    { name: "Alcohol", reason: "Restricts blood vessels and spikes heart rate." },
    { name: "Sugary Drinks", reason: "Weight gain and arterial inflammation." },
    { name: "Processed Meat", reason: "High nitrates and salt content." }
  ];

  return (
    <PageTransition>
      <div className="flex flex-col gap-16">
        <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-6xl font-black italic uppercase leading-none text-brand-secondary mb-4">Nutrition <br/> <span className="text-white">Guidance</span></h1>
            <p className="text-[#94a3b8]">Fuel your heart with life-giving nutrients. Our recommendations focus on local African ingredients available in your neighborhood market.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Eat Section */}
          <section className="flex flex-col gap-8">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-status-success/10 text-status-success"><Utensils /></div>
              <h2 className="text-3xl font-display uppercase tracking-tight text-white">Heart <span className="text-status-success">Heroes</span></h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {foodsToEat.map((food, idx) => (
                <div key={idx} className="p-6 rounded-2xl glass border border-status-success/10 flex flex-col gap-2 hover:bg-status-success/5 transition-all group bg-card-bg/20">
                   <div className="flex justify-between items-start">
                     <span className="text-xs uppercase font-bold text-[#94a3b8] tracking-widest">{food.type}</span>
                     {food.local && <span className="bg-status-success/20 text-status-success text-[10px] px-2 py-0.5 rounded font-black uppercase">Local</span>}
                   </div>
                   <h3 className="text-lg font-bold text-white group-hover:text-status-success transition-colors">{food.name}</h3>
                   <p className="text-xs text-[#94a3b8] leading-relaxed">{food.benefits}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Avoid Section */}
          <section className="flex flex-col gap-8">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-status-danger/10 text-status-danger"><Coffee /></div>
              <h2 className="text-3xl font-display uppercase tracking-tight text-white">Limit <span className="text-status-danger">Consumption</span></h2>
            </div>
            <div className="flex flex-col gap-4">
              {foodsToAvoid.map((food, idx) => (
                <div key={idx} className="p-6 rounded-2xl glass border border-status-danger/10 flex items-center justify-between group hover:bg-status-danger/5 transition-all bg-card-bg/20">
                   <div className="flex flex-col gap-1">
                     <h3 className="font-bold text-white group-hover:text-status-danger transition-colors">{food.name}</h3>
                     <p className="text-xs text-[#94a3b8] leading-relaxed">{food.reason}</p>
                   </div>
                   <XCircle className="text-status-danger/30 group-hover:text-status-danger transition-all shrink-0" />
                </div>
              ))}
            </div>

            <div className="p-8 rounded-[2.5rem] bg-brand-primary/5 border border-brand-primary/10 flex flex-col gap-6 relative overflow-hidden">
               <div className="absolute -top-10 -right-10 text-brand-primary/10">
                 <Droplets size={120} />
               </div>
               <h3 className="text-xl font-bold flex items-center gap-2 text-white">
                 <Droplets className="text-brand-secondary" /> Hydration Rule
               </h3>
               <p className="text-sm text-[#cbd5e1] leading-relaxed z-10 font-medium">
                 Drink at least <span className="text-brand-secondary font-bold">2.5 liters</span> of pure water daily. 
                 Dehydration forces blood vessels to constrict, causing a temporary spike in pressure. 
                 Avoid commercial juices even if they claim to be "natural."
               </p>
               <button className="px-6 py-2 rounded-xl bg-brand-primary text-white font-bold text-xs uppercase tracking-widest w-fit hover:scale-105 transition-all shadow-lg shadow-brand-primary/20">
                 Active Water Reminder
               </button>
            </div>
          </section>
        </div>

        <section className="py-12 border-t border-border-muted">
           <div className="flex flex-col md:flex-row gap-8 items-center bg-card-bg/40 border border-border-muted p-12 rounded-[3.5rem] glass">
              <div className="flex-1">
                <h2 className="text-4xl leading-tight mb-4 tracking-tighter text-white">Your <span className="text-brand-secondary italic">market</span> has all you need.</h2>
                <p className="text-[#94a3b8] leading-relaxed">
                  We leverage the indigenous wisdom of African diets combined with modern medical science. 
                  Simple changes like reducing bouillon cubes and increasing green leafy vegetables (Ugwu/Shoko) 
                  can show results in as little as 14 days.
                </p>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-4">
                 <div className="aspect-square bg-dark-bg rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
                    <img src="https://picsum.photos/seed/market/400/400" alt="Market" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                 </div>
                 <div className="aspect-square bg-dark-bg rounded-3xl overflow-hidden border border-white/5 shadow-2xl mt-8">
                    <img src="https://picsum.photos/seed/veggies/400/400" alt="Veggies" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                 </div>
              </div>
           </div>
        </section>
      </div>
    </PageTransition>
  );
}
