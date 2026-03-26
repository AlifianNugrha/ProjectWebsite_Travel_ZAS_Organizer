import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Compass, Globe } from "lucide-react";

const navLinks = [
  { label: "Beranda", path: "/" },
  { label: "Paket Wisata", path: "/paket-wisata" },
  { label: "Layanan", path: "/layanan" },
  { label: "Galeri", path: "/galeri" },
  { label: "Tentang Kami", path: "/tentang-kami" },
  { label: "Kontak", path: "/kontak" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      const isScrollingUp = prevScrollPos > currentScrollPos;
      
      // Show navbar if scrolling up or at the very top (within 50px)
      if (currentScrollPos < 50) {
        setVisible(true);
      } else {
        setVisible(isScrollingUp);
      }
      
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="container flex items-center justify-between h-14 md:h-16">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="w-9 h-9 flex items-center justify-center group-hover:scale-105 transition-transform">
              <img src="/logo.png" alt="ZAS Holiday Logo" className="w-full h-full object-contain" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-lg tracking-tighter text-[#5392f9] leading-none">ZAS ORGANIZER</span>
            <span className="text-[9px] font-bold text-muted-foreground tracking-[0.15em] uppercase">Event & Travel</span>
          </div>
        </Link>

        {/* Desktop - All on the right */}
        <div className="hidden md:flex items-center gap-5">
          <nav className="flex items-center gap-0.5">
            {navLinks.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                className={`px-3 py-1.5 rounded-md text-[13px] font-semibold transition-colors ${
                  location.pathname === l.path
                    ? "bg-[#5392f9]/10 text-[#5392f9]"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <a
            href="https://wa.me/6281234567890?text=Halo%20ZAS%20Holiday%2C%20saya%20ingin%20bertanya%20tentang%20paket%20wisata."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5392f9] text-white font-bold text-xs shadow-md hover:bg-[#3b82f6] transition-all"
          >
            Hubungi Kami
          </a>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-lg hover:bg-muted" aria-label="Menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="md:hidden bg-card border-t border-border pb-4">
          {navLinks.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              onClick={() => setOpen(false)}
              className={`block px-6 py-3 text-sm font-medium transition-colors ${
                location.pathname === l.path ? "text-primary bg-primary/5" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <div className="px-6 pt-2">
            <a
              href="https://wa.me/6281234567890?text=Halo%20ZAS%20Holiday"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center px-5 py-2.5 rounded-lg bg-[#5392f9] text-white font-bold text-[13px] shadow-md hover:bg-[#3b82f6] transition-all"
            >
              Hubungi Kami
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
