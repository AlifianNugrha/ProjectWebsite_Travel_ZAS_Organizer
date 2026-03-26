import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Instagram } from "lucide-react";

const Footer = () => (
  <footer className="bg-ocean-deep text-primary-foreground border-t border-border/10">
    <div className="container py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <Link to="/" className="flex items-center gap-2.5 font-bold mb-4 group text-lg">
            <div className="w-10 h-10 flex items-center justify-center group-hover:scale-105 transition-transform">
              <img src="/logo.png" alt="ZAS Holiday Logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-[#5392f9] leading-none">ZAS ORGANIZER</span>
              <span className="text-[8px] font-bold text-white/50 tracking-[0.15em] uppercase">Event & Travel Specialist</span>
            </div>
          </Link>
          <p className="text-primary-foreground/60 text-xs leading-relaxed max-w-xs">
            Menghadirkan pengalaman perjalanan tak terlupakan ke destinasi impian Anda sejak 2018 dengan layanan personal.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-sm mb-3.5">Menu</h4>
          <ul className="space-y-2 text-[13px] text-primary-foreground/60">
            <li><Link to="/paket-wisata" className="hover:text-[#5392f9] transition-colors">Paket Wisata</Link></li>
            <li><Link to="/layanan" className="hover:text-[#5392f9] transition-colors">Layanan</Link></li>
            <li><Link to="/galeri" className="hover:text-[#5392f9] transition-colors">Galeri</Link></li>
            <li><Link to="/tentang-kami" className="hover:text-[#5392f9] transition-colors">Tentang Kami</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-sm mb-3.5">Layanan</h4>
          <ul className="space-y-2 text-[13px] text-primary-foreground/60">
            <li className="hover:text-[#5392f9] transition-colors cursor-default">Tour Domestik</li>
            <li className="hover:text-[#5392f9] transition-colors cursor-default">Tour Internasional</li>
            <li className="hover:text-[#5392f9] transition-colors cursor-default">City Tour Solo</li>
            <li className="hover:text-[#5392f9] transition-colors cursor-default">Sewa Mobil & Hiace</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-sm mb-3.5">Kontak</h4>
          <ul className="space-y-2.5 text-[13px] text-primary-foreground/60">
            <li className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#5392f9]" />
              Jl. Slamet Riyadi No. 123, Solo, Jawa Tengah
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 shrink-0 text-[#5392f9]" />
              +62 812-3456-7890
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 shrink-0 text-[#5392f9]" />
              info@zasholiday.com
            </li>
            <li className="flex items-center gap-2">
              <Instagram className="w-3.5 h-3.5 shrink-0 text-[#5392f9]" />
              @zasholiday
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/5 mt-10 pt-6 text-center text-[11px] text-primary-foreground/40">
        © {new Date().getFullYear()} ZAS Organizer Indonesia. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
