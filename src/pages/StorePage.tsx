import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Heart, Search, Filter, Star, Plus } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';

export function StorePage() {
  const products = [
    {
      id: "1",
      name: "Precision Pulse Monitor",
      price: 45000,
      description: "Hospital-grade digital blood pressure monitor with clinical accuracy.",
      image: "https://picsum.photos/seed/bp-monitor/400/400",
      category: "Devices",
      rating: 4.8
    },
    {
      id: "2",
      name: "Cardio-Fiber Supplement",
      price: 12500,
      description: "Natural organic fiber blend focused on arterial health.",
      image: "https://picsum.photos/seed/supplement/400/400",
      category: "Nutrition",
      rating: 4.5
    },
    {
      id: "3",
      name: "PulseGuard Smart Watch Pro",
      price: 85000,
      description: "Real-time BP and HR monitoring with auto-sync to App.",
      image: "https://picsum.photos/seed/smartwatch/400/400",
      category: "Wearables",
      rating: 4.9
    },
    {
      id: "4",
      name: "Low-Sodium Meal Pack",
      price: 3500,
      description: "Nutritious Nigerian-inspired frozen meal. Salt-free seasonings.",
      image: "https://picsum.photos/seed/meal/400/400",
      category: "Nutrition",
      rating: 4.2
    },
    {
      id: "5",
      name: "Stethoscope Elite",
      price: 22000,
      description: "Professional acoustic stethoscope for manual auscultation.",
      image: "https://picsum.photos/seed/stethoscope/400/400",
      category: "Devices",
      rating: 4.7
    },
    {
      id: "6",
      name: "Smart Water Bottle",
      price: 8500,
      description: "Tracks hydration and glows when it's time to drink water.",
      image: "https://picsum.photos/seed/bottle/400/400",
      category: "Wearables",
      rating: 4.6
    }
  ];

  return (
    <PageTransition>
      <div className="flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h1 className="text-6xl font-black italic uppercase leading-none text-brand-primary">Pulse Shop</h1>
            <p className="text-[#94a3b8] mt-2">Curated products to empower your cardiovascular journey.</p>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-grow md:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94a3b8] w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search products..."
                className="w-full pl-12 pr-4 py-3 bg-dark-bg/60 border border-border-muted rounded-2xl text-sm focus:outline-none focus:border-brand-primary/50 transition-all text-white placeholder:text-[#94a3b8]/50"
              />
            </div>
            <button className="p-3 rounded-2xl glass hover:bg-white/5 transition-all text-white"><Filter className="w-5 h-5"/></button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <motion.div 
              key={product.id}
              whileHover={{ y: -10 }}
              className="group relative flex flex-col glass rounded-[2.5rem] border border-border-muted overflow-hidden hover:border-brand-primary/30 transition-all bg-card-bg/20"
            >
              {/* Image Container */}
              <div className="aspect-square relative overflow-hidden bg-dark-bg/50">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                   <button className="p-2 rounded-xl glass hover:bg-status-danger text-white transition-all"><Heart className="w-4 h-4"/></button>
                </div>
                <div className="absolute bottom-4 left-4">
                   <div className="px-3 py-1 rounded-full glass text-[10px] uppercase font-black tracking-widest text-brand-secondary border border-brand-secondary/30">
                     {product.category}
                   </div>
                </div>
              </div>

              {/* Info Container */}
              <div className="p-8 flex flex-col gap-4">
                <div className="flex justify-between items-start gap-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-brand-secondary transition-colors">{product.name}</h3>
                  <div className="flex items-center gap-1 text-status-warning">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="text-xs font-bold">{product.rating}</span>
                  </div>
                </div>
                <p className="text-xs text-[#94a3b8] leading-relaxed font-medium line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-[#94a3b8] uppercase tracking-widest font-bold">Price</span>
                    <span className="text-2xl font-display font-black tracking-tighter text-white">₦{(product.price).toLocaleString()}</span>
                  </div>
                  <button className="w-12 h-12 rounded-2xl bg-brand-primary text-white flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all">
                    <Plus />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Store Banner */}
        <div className="p-16 rounded-[4rem] bg-gradient-to-br from-brand-primary/20 to-transparent border border-border-muted relative overflow-hidden mt-12 glass">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/10 blur-[100px] rounded-full translate-x-1/3 -translate-y-1/3" />
            <div className="max-w-2xl flex flex-col gap-6 relative z-10">
               <h2 className="text-5xl font-black italic uppercase leading-none text-white">Subscribe for <br/> <span className="text-brand-secondary tracking-tighter">Vital Delivery</span></h2>
               <p className="text-[#cbd5e1] font-medium leading-relaxed">Get fresh heart-healthy meal packs and supplements delivered to your doorstep every week. 15% discount for quarterly subscribers.</p>
               <button className="w-fit px-10 py-4 rounded-full bg-white text-dark-bg font-black uppercase text-sm tracking-widest hover:scale-105 transition-all shadow-2xl">Join the Program</button>
            </div>
        </div>
      </div>
    </PageTransition>
  );
}
