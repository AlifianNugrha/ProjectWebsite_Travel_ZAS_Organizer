import destBali from "@/assets/dest-bali.jpg";
import destBromo from "@/assets/dest-bromo.jpg";
import destSolo from "@/assets/dest-solo.jpg";
import destRajaAmpat from "@/assets/dest-raja-ampat.jpg";
import destBorobudur from "@/assets/dest-borobudur.jpg";
import destLabuanBajo from "@/assets/dest-labuan-bajo.jpg";
import heroBeach from "@/assets/hero-beach.jpg";

const photos = [
  { src: heroBeach, alt: "Pantai Tropis", span: "md:col-span-2 md:row-span-2" },
  { src: destBali, alt: "Bali Rice Terrace" },
  { src: destBromo, alt: "Sunrise Bromo" },
  { src: destSolo, alt: "Keraton Solo" },
  { src: destRajaAmpat, alt: "Raja Ampat" },
  { src: destBorobudur, alt: "Borobudur" },
  { src: destLabuanBajo, alt: "Labuan Bajo" },
];

const Galeri = () => (
  <div className="pt-24 pb-20">
    <div className="container">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-extrabold text-foreground">Galeri</h1>
        <p className="text-muted-foreground mt-3">Momen indah dari perjalanan bersama ZAS Holiday.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[220px]">
        {photos.map((p, i) => (
          <div key={i} className={`relative rounded-xl overflow-hidden group ${p.span || ""}`}>
            <img src={p.src} alt={p.alt} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-ocean-deep/0 group-hover:bg-ocean-deep/40 transition-colors flex items-end p-4">
              <span className="text-primary-foreground font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">{p.alt}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Galeri;
