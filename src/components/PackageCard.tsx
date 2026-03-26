import { Link } from "react-router-dom";
import { MapPin, Clock } from "lucide-react";
import type { TourPackage } from "@/data/packages";

import destSolo from "@/assets/dest-solo.jpg";
import destBromo from "@/assets/dest-bromo.jpg";
import destBali from "@/assets/dest-bali.jpg";
import destRajaAmpat from "@/assets/dest-raja-ampat.jpg";
import destBorobudur from "@/assets/dest-borobudur.jpg";
import destLabuanBajo from "@/assets/dest-labuan-bajo.jpg";

const imageMap: Record<string, string> = {
  "dest-solo": destSolo,
  "dest-bromo": destBromo,
  "dest-bali": destBali,
  "dest-raja-ampat": destRajaAmpat,
  "dest-borobudur": destBorobudur,
  "dest-labuan-bajo": destLabuanBajo,
};

export const getPackageImage = (key: string) => imageMap[key] || destSolo;

const PackageCard = ({ pkg }: { pkg: TourPackage }) => (
  <Link
    to={`/paket-wisata/${pkg.id}`}
    className="group block bg-card rounded-lg overflow-hidden border border-border transition-all duration-300"
  >
    <div className="relative h-40 overflow-hidden">
      <img
        src={getPackageImage(pkg.image)}
        alt={pkg.title}
        loading="lazy"
        width={800}
        height={600}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold bg-white/90 backdrop-blur-sm text-foreground border border-border/10">
        {pkg.category === "domestik" ? "Domestik" : pkg.category === "internasional" ? "Internasional" : "City Tour"}
      </span>
    </div>
    <div className="p-4">
      <h3 className="font-bold text-base text-foreground mb-1.5 group-hover:text-[#5392f9] transition-colors line-clamp-1">{pkg.title}</h3>
      <div className="flex items-center gap-3 text-[11px] text-muted-foreground mb-2.5">
        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{pkg.destination}</span>
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{pkg.duration}</span>
      </div>
      <p className="text-xs text-muted-foreground line-clamp-2 mb-3.5 leading-relaxed">{pkg.description}</p>
      <div className="flex items-center justify-between pt-2.5 border-t border-border/50">
        <div>
          <span className="text-[9px] text-muted-foreground uppercase font-bold opacity-70 tracking-tight">Mulai dari</span>
          <p className="text-base font-extrabold text-[#5392f9]">{pkg.priceLabel}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <a
            href={`https://wa.me/6281234567890?text=Halo%20ZAS%20Organizer,%20saya%20ingin%20memesan%20paket%20${pkg.title}.%20Bisa%20tolong%20infomasinya?`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-md bg-[#5392f9] text-white text-xs font-bold hover:bg-[#3b82f6] transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            Pesan
          </a>
          <span className="px-2.5 py-1.5 rounded-md bg-muted text-muted-foreground text-[11px] font-semibold hover:bg-muted/80 transition-colors">
            Detail
          </span>
        </div>
      </div>
    </div>
  </Link>
);

export default PackageCard;
