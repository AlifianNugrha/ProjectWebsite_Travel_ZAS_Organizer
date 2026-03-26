import { CheckCircle2, Star, Heart, Globe } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { value: "2018", label: "Berdiri Sejak" },
  { value: "500+", label: "Happy Travelers" },
  { value: "50+", label: "Destinasi" },
  { value: "100%", label: "Kepuasan Klien" },
];

const TentangKami = () => (
  <>
    <div className="bg-ocean-deep pt-24 pb-32 md:pt-32 md:pb-36 rounded-bl-[50px] md:rounded-bl-[80px] relative z-20">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-[10px] font-bold text-[#5392f9] uppercase tracking-[0.2em] opacity-70 mb-2 block">Since 2018</span>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">Tentang ZAS Holiday</h1>
        </motion.div>
      </div>
    </div>
    <div className="bg-background pt-12 pb-16 relative z-10">
      <div className="container">
        <p className="text-muted-foreground mb-10 text-[13px] max-w-2xl mx-auto leading-relaxed text-center">
          Agen tour & travel terpercaya berbasis di Solo, Jawa Tengah. Kami hadir untuk memudahkan Anda merencanakan liburan tanpa ribet.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {stats.map((s, i) => (
            <motion.div 
              key={s.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-lg p-5 text-center border border-border"
            >
              <p className="text-2xl font-extrabold text-[#5392f9]">{s.value}</p>
              <p className="text-[11px] font-bold text-muted-foreground mt-0.5 uppercase tracking-wide">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
            <h2 className="text-xl font-bold text-foreground mb-3">Visi</h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Menjadi agen tour & travel terdepan di Solo yang memberikan pengalaman perjalanan berkesan, aman, dan terjangkau untuk setiap traveler Indonesia.
            </p>
            <h2 className="text-xl font-bold text-foreground mb-3">Misi</h2>
            <ul className="space-y-2.5 text-muted-foreground text-sm">
              {[
                { icon: CheckCircle2, text: "Memberikan pelayanan yang profesional, ramah, dan bertanggung jawab." },
                { icon: Star, text: "Menyediakan paket wisata berkualitas dengan harga yang kompetitif dan transparan." },
                { icon: Heart, text: "Membangun hubungan jangka panjang berdasarkan kepercayaan dengan setiap klien." },
                { icon: Globe, text: "Mempromosikan destinasi wisata Indonesia ke kancah yang lebih luas." },
              ].map((m, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <m.icon className="w-4 h-4 text-[#5392f9] mt-0.5 shrink-0" />
                  {m.text}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-ocean-light rounded-lg p-7 shadow-sm border border-[#5392f9]/10"
          >
            <h2 className="text-xl font-bold text-foreground mb-4">Legalitas</h2>
            <div className="space-y-3 text-xs">
              <div className="bg-card rounded-md p-3 border border-border">
                <p className="text-[10px] uppercase font-bold text-muted-foreground opacity-70">Nama Perusahaan</p>
                <p className="font-bold text-foreground">CV. ZAS Holiday Indonesia</p>
              </div>
              <div className="bg-card rounded-md p-3 border border-border">
                <p className="text-[10px] uppercase font-bold text-muted-foreground opacity-70">NIB</p>
                <p className="font-bold text-foreground">1234567890123</p>
              </div>
              <div className="bg-card rounded-md p-3 border border-border">
                <p className="text-[10px] uppercase font-bold text-muted-foreground opacity-70">Izin Usaha</p>
                <p className="font-bold text-foreground">TDUP/2018/JTG/0123</p>
              </div>
              <div className="bg-card rounded-md p-3 border border-border">
                <p className="text-[10px] uppercase font-bold text-muted-foreground opacity-70">Anggota</p>
                <p className="font-bold text-foreground">ASITA Indonesia</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  </>
);

export default TentangKami;
