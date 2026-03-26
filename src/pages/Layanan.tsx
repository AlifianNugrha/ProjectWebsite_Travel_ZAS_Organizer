import { CarFront, PlaneTakeoff, Briefcase, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: CarFront,
    title: "Sewa Mobil & Hiace",
    description: "Armada lengkap mulai dari Avanza, Innova, hingga Hiace untuk rombongan. Tersedia dengan supir berpengalaman atau lepas kunci.",
    features: ["Avanza / Xenia", "Innova Reborn", "Hiace Premio 14 seat", "Bus Pariwisata"],
  },
  {
    icon: PlaneTakeoff,
    title: "Ticketing",
    description: "Layanan pemesanan tiket pesawat domestik & internasional, kereta api, dan kapal laut. Harga kompetitif dan proses cepat.",
    features: ["Tiket pesawat domestik", "Tiket pesawat internasional", "Tiket kereta api", "Tiket kapal laut"],
  },
  {
    icon: Briefcase,
    title: "Corporate Gathering",
    description: "Paket gathering perusahaan lengkap termasuk venue, outbound, team building, dan dokumentasi profesional.",
    features: ["Team building", "Outbound adventure", "Gala dinner", "Dokumentasi foto & video"],
  },
];

const Layanan = () => (
  <>
    <div className="bg-ocean-deep pt-24 pb-32 md:pt-32 md:pb-36 rounded-bl-[50px] md:rounded-bl-[80px] relative z-20">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-[10px] font-bold text-[#5392f9] uppercase tracking-[0.2em] opacity-70 mb-2 block">Premium Travel Services</span>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">Layanan Kami</h1>
        </motion.div>
      </div>
    </div>
    <div className="bg-background pt-12 pb-16 relative z-10">
      <div className="container overflow-hidden">
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-muted-foreground mb-10 text-[13px] max-w-lg mx-auto leading-relaxed text-center"
        >
          Selain paket wisata, kami juga menyediakan berbagai layanan untuk memudahkan perjalanan Anda.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={s.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="bg-card rounded-lg p-8 border border-border hover:border-[#5392f9]/30 transition-shadow"
            >
              <div className="w-12 h-12 rounded-lg bg-[#5392f9]/10 flex items-center justify-center mb-5 shrink-0">
                <s.icon className="w-6 h-6 text-[#5392f9]" />
              </div>
              <h2 className="text-lg font-bold text-foreground mb-2 group-hover:text-[#5392f9] transition-colors">{s.title}</h2>
              <p className="text-muted-foreground text-xs leading-relaxed mb-4">{s.description}</p>
              <ul className="space-y-1.5 mb-5">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-[11px] text-foreground">
                    <ArrowRight className="w-3 h-3 text-[#5392f9]" />{f}
                  </li>
                ))}
              </ul>
              <a
                href={`https://wa.me/6281234567890?text=${encodeURIComponent(`Halo, saya tertarik dengan layanan ${s.title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5392f9] hover:underline"
              >
                Tanya via WhatsApp <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </>
);

export default Layanan;
