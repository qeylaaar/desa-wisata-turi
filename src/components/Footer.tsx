import { MapPin, MessageCircle } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "./SocialIcons";
import widuriLogo from "../assets/logo/widuri-logo.png";

const menu = [
  { label: "Beranda", href: "#beranda" },
  { label: "Destinasi", href: "#destinasi" },
  { label: "Aktivitas", href: "#aktivitas" },
  { label: "Wisata Edukatif", href: "#edukatif" },
  { label: "Paket Wisata", href: "#paket" },
  { label: "Galeri", href: "#galeri" },
  { label: "FAQ", href: "#faq" },
];

const info = [
  { label: "Tentang Widuri", href: "#tentang" },
  { label: "Kontak", href: "#kontak" },
  {
    label: "Instagram @wisatadusunturi",
    href: "https://www.instagram.com/wisatadusunturi/",
  },
  {
    label: "WhatsApp Pengelola",
    href: "https://wa.me/628175417952",
  },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-widuri-900 to-widuri-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-4 gap-10">

          <div>

            <div className="bg-white rounded-xl px-3 py-1.5 inline-block">
              <img src={widuriLogo} alt="Widuri - Wisata Dusun Turi" className="h-11 w-auto" />
            </div>

            <p className="mt-5 text-widuri-100 leading-7">
              Wisata Dusun Turi &mdash; menyajikan pengalaman camping,
              alam, dan budaya di kaki Gunung Merapi, Sleman.
            </p>

          </div>

          <div>

            <h3 className="font-bold text-xl mb-5">
              Menu
            </h3>

            <ul className="space-y-3 text-widuri-100">

              {menu.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-gold-300 transition">
                    {item.label}
                  </a>
                </li>
              ))}

            </ul>

          </div>

          <div>

            <h3 className="font-bold text-xl mb-5">
              Informasi
            </h3>

            <ul className="space-y-3 text-widuri-100">

              {info.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="hover:text-gold-300 transition"
                  >
                    {item.label}
                  </a>
                </li>
              ))}

            </ul>

          </div>

          <div>

            <h3 className="font-bold text-xl mb-5">
              Ikuti Kami
            </h3>

            <div className="flex gap-4">

              <a
                href="https://www.instagram.com/wisatadusunturi/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Widuri"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-gold-300 hover:text-widuri-900 flex items-center justify-center transition"
              >
                <InstagramIcon size={18} />
              </a>

              <a
                href="https://www.facebook.com/p/Wisata-Dusun-Turi-Widuri-100069754183844/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Widuri"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-gold-300 hover:text-widuri-900 flex items-center justify-center transition"
              >
                <FacebookIcon size={18} />
              </a>

              <a
                href="https://wa.me/628175417952"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Widuri"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-gold-300 hover:text-widuri-900 flex items-center justify-center transition"
              >
                <MessageCircle size={18} />
              </a>

            </div>

            <div className="flex gap-3 mt-8 text-widuri-100">

              <MapPin size={20} className="shrink-0 mt-0.5" />

              <span>
                Donokerto, Kapanewon Turi,
                <br />
                Kabupaten Sleman, DI Yogyakarta
              </span>

            </div>

          </div>

        </div>

        <hr className="border-widuri-700 my-10"/>

        <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-widuri-200 text-center">

          <p>
            &copy; {new Date().getFullYear()} Widuri &mdash; Wisata Dusun Turi. All Rights Reserved.
          </p>

          <p>
            Built with ❤️ using React &amp; Tailwind CSS
          </p>

        </div>

      </div>

    </footer>
  );
}
