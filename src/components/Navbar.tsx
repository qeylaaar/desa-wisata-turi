import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import widuriLogo from "../assets/logo/widuri-logo.png";

const menus = [
  { label: "Beranda", href: "#beranda" },
  { label: "Destinasi", href: "#destinasi" },
  { label: "Aktivitas", href: "#aktivitas" },
  { label: "Edukatif", href: "#edukatif" },
  { label: "Paket", href: "#paket" },
  { label: "Galeri", href: "#galeri" },
  { label: "Tentang", href: "#tentang" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 text-white transition-colors duration-300 ${
        scrolled
          ? "bg-widuri-950/90 backdrop-blur-md shadow-lg"
          : "bg-black/30 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        <a href="#beranda" className="flex items-center gap-3 bg-white rounded-xl px-3 py-1.5 shadow-md">
          <img src={widuriLogo} alt="Widuri - Wisata Dusun Turi" className="h-10 w-auto" />
        </a>

        <div className="hidden lg:flex gap-8 font-medium">
          {menus.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="hover:text-gold-300 duration-300"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="https://wa.me/628175417952"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:flex items-center gap-2 bg-widuri-600 hover:bg-widuri-700 transition px-5 py-2.5 rounded-full font-semibold"
        >
          <MessageCircle size={18} />
          Booking
        </a>

        <button
          className="lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Buka menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="bg-widuri-950/95 backdrop-blur-md lg:hidden flex flex-col p-5 gap-4">
          {menus.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}

          <a
            href="https://wa.me/628175417952"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 bg-widuri-600 hover:bg-widuri-700 transition px-5 py-3 rounded-full font-semibold"
          >
            <MessageCircle size={18} />
            Booking via WhatsApp
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
