import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { motion } from "framer-motion";

const Kontak = () => (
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
          <span className="text-[10px] font-bold text-[#5392f9] uppercase tracking-[0.2em] opacity-70 mb-2 block">Available 24/7</span>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">Hubungi Kami</h1>
        </motion.div>
      </div>
    </div>
    <div className="bg-background pt-12 pb-16 relative z-10">
      <div className="container">
        <p className="text-muted-foreground mb-10 text-[13px] max-w-lg mx-auto leading-relaxed text-center">Punya pertanyaan atau ingin konsultasi? Hubungi kami kapan saja!</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6">
              {[
                { icon: MapPin, title: "Alamat", content: "Jl. Slamet Riyadi No. 123, Laweyan, Solo, Jawa Tengah 57148" },
                { icon: Phone, title: "Telepon / WhatsApp", content: "+62 812-3456-7890" },
                { icon: Mail, title: "Email", content: "info@zasholiday.com" },
                { icon: Clock, title: "Jam Operasional", content: "Senin - Sabtu: 08.00 - 17.00 WIB" },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#5392f9]/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-[#5392f9]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-sm">{item.title}</h3>
                    <p className="text-muted-foreground text-[11px] mt-0.5">{item.content}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              href="https://wa.me/6281234567890?text=Halo%20ZAS%20Holiday"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center mt-8 px-8 py-3 rounded-lg bg-[#5392f9] text-white font-bold hover:bg-[#3b82f6] transition-all w-full md:w-auto text-xs"
            >
              Chat WhatsApp Sekarang
            </motion.a>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
            <div className="bg-card rounded-lg border border-border overflow-hidden h-[300px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.107!2d110.8!3d-7.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMzQnMTIuMCJTIDExMMKwNDgnMDAuMCJF!5e0!3m2!1sid!2sid!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi ZAS Holiday"
                className="w-full"
              />
            </div>

            <motion.form 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 bg-card rounded-lg p-5 border border-border space-y-3"
            >
              <h3 className="font-bold text-foreground text-sm">Kirim Pesan</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input type="text" placeholder="Nama" className="w-full px-4 py-2 rounded-md border border-input bg-background text-foreground text-[11px] focus:outline-none focus:ring-1 focus:ring-[#5392f9]" />
                <input type="email" placeholder="Email" className="w-full px-4 py-2 rounded-md border border-input bg-background text-foreground text-[11px] focus:outline-none focus:ring-1 focus:ring-[#5392f9]" />
              </div>
              <textarea placeholder="Pesan..." rows={3} className="w-full px-4 py-2 rounded-md border border-input bg-background text-foreground text-[11px] focus:outline-none focus:ring-1 focus:ring-[#5392f9] resize-none" />
              <button type="button" className="w-full px-6 py-2 rounded-lg bg-[#5392f9] text-white font-bold text-[11px] hover:bg-[#3b82f6] transition-all">
                Kirim Pesan
              </button>
            </motion.form>
          </motion.div>
        </div>
      </div>
    </div>
  </>
);

export default Kontak;
