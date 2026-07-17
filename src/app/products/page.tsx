'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Star, Shield, Zap, ChevronRight, LayoutGrid } from 'lucide-react';

const products = [
  { id: 1, title: "Smart Dimmer Switches", category: "Lighting", desc: "Adaptive intensity with AI scenes.", price: "OMR 45", slug: "dimmer-switches", img: "/dimmer.jpg", rating: 4.8 },
  { id: 2, title: "RGB LED Controllers", category: "Lighting", desc: "Full architectural mood lighting.", price: "OMR 30", slug: "rgb-controllers", img: "/led.jpg", rating: 4.9 },
  { id: 3, title: "Smart Thermostat", category: "Climate", desc: "Precision control for Oman climate.", price: "OMR 85", slug: "smart-thermostat", img: "/thermostat.jpg", rating: 4.7 },
  { id: 4, title: "Smart Power Outlets", category: "Energy", desc: "Real-time consumption monitoring.", price: "OMR 25", slug: "smart-outlets", img: "/outlets.jpg", rating: 4.6 },
  { id: 5, title: "Biometric Door Lock", category: "Security", desc: "Fingerprint & remote entry logs.", price: "OMR 120", slug: "biometric-lock", img: "/lock.jpg", rating: 4.9 },
  { id: 6, title: "Smart Video Intercom", category: "Security", desc: "HD Two-way audio & video feed.", price: "OMR 150", slug: "video-intercom", img: "/intercom.jpg", rating: 4.8 },
  { id: 7, title: "Motion & Door Sensors", category: "Security", desc: "Instant alert ecosystem.", price: "OMR 15", slug: "motion-sensors", img: "/sensors.jpg", rating: 4.5 },
  { id: 8, title: "Central Gateway Hub", category: "Control", desc: "The brain of your smart home.", price: "OMR 60", slug: "gateway-hub", img: "/hub.jpg", rating: 4.9 },
  { id: 9, title: "Smart Curtain Motors", category: "Automation", desc: "Sunlight-adaptive shading.", price: "OMR 95", slug: "curtain-motors", img: "/curtain.jpg", rating: 4.7 },
];

const categories = ["All", "Lighting", "Climate", "Energy", "Security", "Control", "Automation"];

export default function ProductsPage() {
  const [activeCat, setActiveCat] = useState("All");

  const filtered = activeCat === "All" 
    ? products 
    : products.filter(p => p.category === activeCat);

  return (
    <main className="min-h-screen bg-gray-50 pb-24">
      {/* Hero Section */}
      <section className="bg-gray-900 py-24 text-white text-center px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter">Premium Smart Solutions</h1>
          <p className="mt-6 text-xl text-gray-400">Advanced hardware for a connected life in Oman.</p>
        </motion.div>
      </section>

      {/* Filter Section */}
      <section className="sticky top-20 z-40 bg-gray-50/80 backdrop-blur-md py-6 px-6">
        <div className="max-w-7xl mx-auto flex items-center gap-4 overflow-x-auto no-scrollbar">
          <Filter className="text-gray-400 flex-shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-6 py-2 rounded-full font-bold transition-all whitespace-nowrap ${
                activeCat === cat ? "bg-blue-600 text-white shadow-lg" : "bg-white border border-gray-200 text-gray-600 hover:border-blue-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid Products */}
      <section className="max-w-7xl mx-auto px-6 mt-12">
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filtered.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white rounded-3xl p-2 border border-gray-100 hover:shadow-2xl transition-all group"
              >
                <div className="relative h-64 w-full rounded-2xl overflow-hidden">
                  <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full font-bold text-sm shadow-sm">{p.price}</div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold">{p.title}</h3>
                    <div className="flex items-center text-amber-400 font-bold text-sm">
                      <Star size={14} className="fill-current" /> {p.rating}
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm h-10">{p.desc}</p>
                  <a href={`/products/${p.slug}`} className="mt-6 w-full py-3 bg-gray-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition-colors">
                    View Specs <ChevronRight size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Trust Section Footer */}
      <section className="max-w-7xl mx-auto px-6 mt-24">
        <div className="bg-blue-900 rounded-[3rem] p-12 text-white text-center flex flex-col items-center">
          <Shield size={48} className="text-blue-400 mb-6" />
          <h2 className="text-3xl font-bold mb-4">Certified Quality Hardware</h2>
          <p className="max-w-xl text-blue-100 opacity-80 mb-8">All our products are rigorously tested for the Omani climate, ensuring stability and performance for your smart home network.</p>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 bg-white/10 px-6 py-3 rounded-full font-semibold"><Zap size={20}/> Stable Voltage</div>
            <div className="flex items-center gap-2 bg-white/10 px-6 py-3 rounded-full font-semibold"><Shield size={20}/> 2-Year Warranty</div>
          </div>
        </div>
      </section>
    </main>
  );
}