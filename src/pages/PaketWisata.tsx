import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { tourPackages } from "@/data/packages";
import PackageCard from "@/components/PackageCard";
import { motion, AnimatePresence } from "framer-motion";

const PaketWisata = () => {
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("dest") || "");
  const [category, setCategory] = useState<string>("semua");

  const filteredPackages = tourPackages.filter(p => {
    const matchesCategory = category === "semua" || p.category === category;
    const q = searchTerm.toLowerCase();
    const matchesDest = !q || p.destination.toLowerCase().includes(q) || p.title.toLowerCase().includes(q);
    return matchesCategory && matchesDest;
  });

  return (
    <>
    <div className="bg-ocean-deep pt-24 pb-32 md:pt-32 md:pb-36 rounded-bl-[50px] md:rounded-bl-[80px] relative z-20">
        <div className="container overflow-hidden">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="text-[10px] font-bold text-[#5392f9] uppercase tracking-[0.2em] opacity-70 mb-2 block">Choose your destination</span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">Paket Wisata Terbaik</h1>
          </motion.div>
        </div>
      </div>
      <div className="bg-background pt-12 pb-16 relative z-10">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <div className="max-w-md mx-auto mb-6 px-4 md:px-0">
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="Cari destinasi impianmu..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-muted/30 text-sm focus:outline-none focus:ring-1 focus:ring-[#5392f9] transition-all"
                />
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2">
                  <svg className="w-4 h-4 text-[#5392f9] opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center px-4">
              <div className="inline-flex overflow-x-auto scrollbar-hide p-1.5 bg-[#5392f9] rounded-[20px] items-center gap-1 max-w-full">
                {["semua", "domestik", "internasional", "city-tour"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`whitespace-nowrap px-4 py-2 rounded-[16px] text-[10px] font-bold capitalize transition-all ${
                      category === cat 
                        ? "bg-white text-[#5392f9]" 
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {cat === "city-tour" ? "Solo City Tour" : cat}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredPackages.map((pkg) => (
                <motion.div
                  key={pkg.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                >
                  <PackageCard pkg={pkg} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default PaketWisata;
