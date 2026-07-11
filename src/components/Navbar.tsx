import { useState, useEffect, useCallback } from "react";
import { Menu, X, Mountain } from "lucide-react";

const menus = [
  { label: "Beranda",   href: "#beranda"   },
  { label: "Destinasi", href: "#destinasi" },
  { label: "Paket",     href: "#paket"     },
  { label: "Galeri",    href: "#galeri"    },
  { label: "Tentang",   href: "#tentang"   },
  { label: "Kontak",    href: "#kontak"    },
];

const NAVBAR_HEIGHT = 80;

// Custom smooth scroll dengan easing cubic — jauh lebih halus dari native browser scroll
const smoothScrollTo = (targetY: number) => {
  const startY = window.scrollY;
  const distance = targetY - startY;
  const duration = 750; // ms
  let startTime: number | null = null;

  // Ease in-out cubic
  const ease = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (timestamp: number) => {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, startY + distance * ease(progress));
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("beranda");
  const [scrolled, setScrolled] = useState(false);

  // Fix: matikan browser scroll restoration supaya tidak loncat saat refresh
  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  // Deteksi active section berdasarkan offsetTop — paling reliable
  const updateActive = useCallback(() => {
    setScrolled(window.scrollY > 50);

    const scrollPos = window.scrollY + NAVBAR_HEIGHT + 20;

    // Sort section berdasarkan posisi DOM asli (offsetTop), bukan urutan menu
    // Ini fix bug dimana urutan menu ≠ urutan section di halaman
    const sections = menus
      .map(({ href }) => {
        const id = href.replace("#", "");
        const el = document.getElementById(id);
        return el ? { id, top: el.offsetTop } : null;
      })
      .filter((s): s is { id: string; top: number } => s !== null)
      .sort((a, b) => a.top - b.top); // urutkan dari atas ke bawah

    let current = sections[0]?.id ?? menus[0].href.replace("#", "");
    for (const section of sections) {
      if (section.top <= scrollPos) {
        current = section.id;
      }
    }

    setActive(current);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [updateActive]);

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const targetY =
        el.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT;
      smoothScrollTo(targetY);
    }
    setOpen(false);
  };

  return (
    <nav
      style={{
        background: scrolled
          ? "rgba(88, 175, 73, 0.85)"
          : "rgba(88, 175, 73, 0.45)",
      }}
      className="fixed top-0 left-0 w-full z-50 text-white transition-all duration-500 backdrop-blur-md shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <button
          onClick={() => scrollTo("#beranda")}
          className="flex items-center gap-3 hover:opacity-80 transition"
        >
          <Mountain size={30} />
          <div className="text-left">
            <p className="font-bold text-xl leading-none">Desa Wisata</p>
            <p className="text-xs text-gray-300">Explore Nature</p>
          </div>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          {menus.map((item) => {
            const isActive = active === item.href.replace("#", "");
            return (
              <button
                key={item.label}
                onClick={() => scrollTo(item.href)}
                className={`relative pb-1 text-sm font-medium transition-colors duration-300
                  after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-yellow-300
                  after:transition-all after:duration-300
                  ${
                    isActive
                      ? "text-yellow-300 after:w-full"
                      : "text-white hover:text-yellow-300 after:w-0 hover:after:w-full"
                  }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-white/10 transition"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu — slide down/up animation */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-black/90 backdrop-blur-md flex flex-col px-6 py-4 gap-1">
          {menus.map((item) => {
            const isActive = active === item.href.replace("#", "");
            return (
              <button
                key={item.label}
                onClick={() => scrollTo(item.href)}
                className={`text-left py-3 px-4 rounded-xl text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-yellow-300/20 text-yellow-300"
                    : "text-white hover:bg-white/10"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;