import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ChevronLeft, MapPin, Users, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroBeach from "@/assets/hero-beach.jpg";
import destBali from "@/assets/dest-bali.jpg";
import destBromo from "@/assets/dest-bromo.jpg";
import destSolo from "@/assets/dest-solo.jpg";
import destRajaAmpat from "@/assets/dest-raja-ampat.jpg";
import destBorobudur from "@/assets/dest-borobudur.jpg";
import destLabuanBajo from "@/assets/dest-labuan-bajo.jpg";

gsap.registerPlugin(ScrollTrigger);

const destinations = [
  { name: "Bali", image: destBali, price: "Rp 3,2 Juta" },
  { name: "Bromo", image: destBromo, price: "Rp 1,5 Juta" },
  { name: "Solo", image: destSolo, price: "Rp 850 Ribu" },
  { name: "Raja Ampat", image: destRajaAmpat, price: "Rp 8,5 Juta" },
  { name: "Borobudur", image: destBorobudur, price: "Rp 1,2 Juta" },
  { name: "Labuan Bajo", image: destLabuanBajo, price: "Rp 5,5 Juta" },
];



const testimonials = [
  { name: "Rina Sari", role: "Ibu Rumah Tangga", text: "Liburan keluarga ke Bali bareng ZAS Organizer seru banget! Semua sudah diatur, tinggal enjoy aja.", rating: 5 },
  { name: "Budi Prakoso", role: "Karyawan Swasta", text: "City Tour Solo sangat terorganisir. Guide-nya ramah dan berpengetahuan luas tentang sejarah Solo.", rating: 5 },
  { name: "PT Maju Jaya", role: "Corporate Gathering", text: "Gathering kantor 50 orang di Tawangmangu berjalan lancar. Recommended untuk acara perusahaan!", rating: 5 },
];

const Index = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);
  const [searchDest, setSearchDest] = useState("");
  const [searchDate, setSearchDate] = useState("2024-04-14");
  const [searchGuests, setSearchGuests] = useState("2");

  useEffect(() => {
    if (heroImgRef.current) {
      gsap.to(heroImgRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }
  }, []);

  return (
    <main className="overflow-x-hidden">
      {/* Hero */}
      <section ref={heroRef} className="relative h-screen flex items-center overflow-hidden rounded-bl-[60px] md:rounded-bl-[100px] z-20">
        <div className="absolute inset-0">
          <img
            ref={heroImgRef}
            src={heroBeach}
            alt="Pantai tropis Indonesia"
            width={1920} height={1080}
            className="w-full h-full object-cover scale-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ocean-deep/90 via-ocean-deep/40 to-transparent" />
        </div>
        <div className="container relative z-10 py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl"
          >
            <h1 className="text-3xl md:text-4xl font-extrabold text-primary-foreground leading-tight mb-4">
              Temukan Liburan <span className="text-secondary">Terbaik</span> Anda
            </h1>

            {/* Agoda-style Search Bar - Functional */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-white p-1.5 md:p-2 rounded-xl flex flex-col md:flex-row gap-1.5 mt-6 border border-border"
            >
              <div className="flex-1 px-3 py-1.5 border-b md:border-b-0 md:border-r border-border/40">
                <p className="text-[9px] font-bold text-muted-foreground uppercase opacity-70 tracking-tighter">Destinasi</p>
                <input 
                  type="text" 
                  value={searchDest}
                  onChange={(e) => setSearchDest(e.target.value)}
                  placeholder="Mau ke mana?" 
                  className="w-full bg-transparent border-none text-foreground font-semibold text-sm focus:outline-none placeholder:text-muted-foreground/40" 
                />
              </div>
              <div className="flex-1 px-3 py-1.5 border-b md:border-b-0 md:border-r border-border/40">
                <p className="text-[9px] font-bold text-muted-foreground uppercase opacity-70 tracking-tighter">Tanggal Perjalanan</p>
                <input 
                  type="date" 
                  value={searchDate}
                  onChange={(e) => setSearchDate(e.target.value)}
                  className="w-full bg-transparent border-none text-foreground font-semibold text-sm focus:outline-none appearance-none cursor-pointer" 
                />
              </div>
              <div className="flex-1 px-3 py-1.5">
                <p className="text-[9px] font-bold text-muted-foreground uppercase opacity-70 tracking-tighter">Wisatawan</p>
                <select 
                  value={searchGuests}
                  onChange={(e) => setSearchGuests(e.target.value)}
                  className="w-full bg-transparent border-none text-foreground font-semibold text-sm focus:outline-none cursor-pointer"
                >
                  <option value="1">1 Dewasa</option>
                  <option value="2">2 Dewasa</option>
                  <option value="3">2 Dewasa, 1 Anak</option>
                  <option value="4">Keluarga (4+)</option>
                </select>
              </div>
              <Link
                to={`/paket-wisata?dest=${encodeURIComponent(searchDest)}&date=${searchDate}&guests=${searchGuests}`}
                className="bg-[#5392f9] hover:bg-[#3b82f6] text-white px-6 py-3 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-1.5"
              >
                Cari Paket
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Destinasi Populer */}
      <section className="py-20 bg-background relative z-10 overflow-hidden">

        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-10"
          >
            <span className="text-[10px] font-bold text-[#5392f9] uppercase tracking-[0.2em] opacity-70">Pilihan Terbaik</span>
            <h2 className="text-2xl font-extrabold mt-1 text-foreground tracking-tight">Destinasi Populer</h2>
            <p className="text-muted-foreground mt-2 max-w-lg mx-auto text-xs leading-relaxed">Pilihan destinasi liburan premium yang paling banyak diminati oleh para pelanggan setia kami.</p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-10">
            {destinations.map((d, index) => (
              <motion.div
                key={d.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="group relative rounded-lg overflow-hidden aspect-[4/3] border border-border transition-all block bg-white">
                  <img src={d.image} alt={d.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep/90 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 md:p-6 flex items-end justify-between">
                    <div className="flex-1 min-w-0 pr-2">
                      <div className="flex items-center gap-1 text-primary-foreground/70 text-[8px] md:text-[10px] font-bold uppercase tracking-widest mb-0.5">
                        <MapPin className="w-2.5 h-2.5" /> Indonesia
                      </div>
                      <h3 className="text-primary-foreground font-bold text-sm md:text-xl truncate">{d.name}</h3>
                      <p className="text-primary-foreground/80 text-[10px] md:text-sm mt-0.5 font-medium">Mulai <span className="font-extrabold">{d.price}</span></p>
                    </div>
                    <a
                      href={`https://wa.me/6281234567890?text=Halo%20ZAS%20Holiday,%20saya%20ingin%20memesan%20paket%20wisata%20ke%20${d.name}.%20Bisa%20tolong%20infomasinya?`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1.5 md:px-4 md:py-2 rounded-lg bg-[#5392f9] text-white text-[9px] md:text-xs font-bold hover:bg-[#3b82f6] transition-all shrink-0"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Pesan
                    </a>
                  </div>
                  <Link to="/paket-wisata" className="absolute inset-0 z-0" />
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/paket-wisata" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#5392f9] text-white text-sm font-bold hover:bg-[#3b82f6] transition-all border border-[#5392f9]/20">
              Lihat Semua Paket <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>



      {/* Testimoni */}
      <section className="py-24 bg-background relative overflow-hidden">
        {/* High-Impact Curtain Reveal */}
        <motion.div
          initial={{ scaleX: 1 }}
          whileInView={{ scaleX: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.4, ease: [0.77, 0, 0.175, 1] }}
          style={{ originX: 0 }}
          className="absolute inset-0 bg-[#5392f9] z-40 pointer-events-none"
        />
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-[10px] font-bold text-accent uppercase tracking-[0.2em] opacity-70">Testimoni</span>
            <h2 className="text-2xl md:text-3xl font-extrabold mt-1 text-foreground tracking-tight">Apa Kata Mereka?</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, index) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="bg-card rounded-xl p-6 border border-border flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                    ))}
                  </div>
                  <p className="text-foreground italic text-sm leading-relaxed mb-6">"{t.text}"</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-foreground">{t.name}</p>
                    <p className="text-[10px] text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-ocean">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="container relative z-10 text-center"
        >
          <h2 className="text-2xl md:text-3xl font-extrabold text-primary-foreground mb-4 tracking-tight">Siap Untuk Liburan?</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto text-[13px] leading-relaxed">Konsultasikan rencana perjalanan kamu secara gratis. Tim ahli kami siap membantu merencanakan liburan terbaik yang sesuai dengan budget Anda!</p>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-sunset text-accent-foreground font-bold hover:-translate-y-0.5 transition-all"
          >
            Chat Sekarang via WhatsApp
          </a>
        </motion.div>
      </section>
    </main>
  );
};

export default Index;
