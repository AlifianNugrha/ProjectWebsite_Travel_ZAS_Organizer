import { useParams, Link } from "react-router-dom";
import { getPackageById } from "@/data/packages";
import { getPackageImage } from "@/components/PackageCard";
import { MapPin, Clock, CheckCircle, XCircle, ChevronLeft, AlertCircle } from "lucide-react";

const PaketDetail = () => {
  const { id } = useParams();
  const pkg = getPackageById(id || "");

  if (!pkg) {
    return (
      <div className="pt-24 pb-20 container text-center">
        <h1 className="text-2xl font-bold text-foreground">Paket tidak ditemukan</h1>
        <Link to="/paket-wisata" className="text-primary mt-4 inline-block">Kembali ke Paket Wisata</Link>
      </div>
    );
  }

  const waText = encodeURIComponent(`Halo ZAS Holiday, saya tertarik dengan ${pkg.title} (${pkg.duration}). Bisa info lebih lanjut?`);

  return (
    <div className="pt-20 pb-20">
      {/* Hero */}
      <div className="relative h-[40vh] md:h-[50vh]">
        <img src={getPackageImage(pkg.image)} alt={pkg.title} className="w-full h-full object-cover" width={1920} height={600} />
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 container pb-8">
          <Link to="/paket-wisata" className="inline-flex items-center gap-1 text-primary-foreground/80 text-sm mb-3 hover:text-primary-foreground">
            <ChevronLeft className="w-4 h-4" /> Kembali
          </Link>
          <h1 className="text-3xl md:text-4xl font-extrabold text-primary-foreground">{pkg.title}</h1>
          <div className="flex items-center gap-4 mt-2 text-primary-foreground/80 text-sm">
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{pkg.destination}</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{pkg.duration}</span>
          </div>
        </div>
      </div>

      <div className="container mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h2 className="text-xl font-bold text-foreground mb-3">Deskripsi</h2>
            <p className="text-muted-foreground leading-relaxed">{pkg.description}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {pkg.highlights.map((h) => (
                <span key={h} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">{h}</span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-foreground mb-4">Itinerary</h2>
            <div className="space-y-4">
              {pkg.itinerary.map((it) => (
                <div key={it.day} className="bg-card rounded-xl p-5 border border-border">
                  <span className="text-xs font-bold text-accent uppercase">{it.day}</span>
                  <h3 className="font-bold text-foreground mt-1">{it.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{it.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-xl font-bold text-foreground mb-3">Include</h2>
              <ul className="space-y-2">
                {pkg.include.map((i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                    <CheckCircle className="w-4 h-4 text-tropical shrink-0" />{i}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground mb-3">Exclude</h2>
              <ul className="space-y-2">
                {pkg.exclude.map((e) => (
                  <li key={e} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <XCircle className="w-4 h-4 text-destructive shrink-0" />{e}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-foreground mb-3">Syarat & Ketentuan</h2>
            <ul className="space-y-2">
              {pkg.terms.map((t) => (
                <li key={t} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <AlertCircle className="w-4 h-4 text-accent shrink-0" />{t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-card rounded-xl p-6 border border-border shadow-lg">
            <span className="text-sm text-muted-foreground">Mulai dari</span>
            <p className="text-3xl font-extrabold text-primary mt-1">{pkg.priceLabel}</p>
            <p className="text-xs text-muted-foreground">per orang</p>
            <a
              href={`https://wa.me/6281234567890?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center mt-6 px-6 py-4 rounded-xl bg-gradient-sunset text-accent-foreground font-bold shadow-lg shadow-accent/25 hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              Pesan Paket Ini
            </a>
            <a
              href={`https://wa.me/6281234567890?text=${encodeURIComponent(`Halo, saya mau tanya tentang ${pkg.title}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center mt-3 px-6 py-3 rounded-xl border border-primary text-primary font-semibold hover:bg-primary/5 transition-colors"
            >
              Tanya Dulu
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaketDetail;
