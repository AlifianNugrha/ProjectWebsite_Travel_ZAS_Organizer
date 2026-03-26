import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => (
  <a
    href="https://wa.me/6281234567890?text=Halo%20ZAS%20Organizer,%20saya%20ingin%20bertanya%20tentang%20layanan%20Anda."
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-tropical flex items-center justify-center shadow-xl shadow-tropical/30 hover:scale-110 transition-transform animate-float"
    aria-label="Chat WhatsApp"
  >
    <MessageCircle className="w-7 h-7 text-primary-foreground" />
  </a>
);

export default WhatsAppButton;
