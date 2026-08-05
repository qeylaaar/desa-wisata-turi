import { useState } from "react";
import {
  Phone,
  MapPin,
  Clock,
  Send,
  ExternalLink,
} from "lucide-react";
import { InstagramIcon } from "./SocialIcons";

const WHATSAPP_NUMBER = "628175417952"; // Pak Toni - CP resmi Wisata Dusun Turi (Widuri)

// Format universal link resmi Google (maps/search/?api=1&query=...&query_place_id=...)
// — sama seperti yang sudah diperbaiki & diverifikasi di Testimonials.tsx
// (lanjutan 8), supaya konsisten kebuka baik di browser HP maupun ter-handoff
// ke app Google Maps. place_id ini merujuk ke listing "Bumi Perkemahan Widuri"
// yang sama dengan alamat pada section ini.
const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Bumi+Perkemahan+Widuri&query_place_id=ChIJYY4NAQBfei4Rq3nXVrPOy9k";

export default function Contact() {
  const [form, setForm] = useState({ name: "", subject: "", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `Halo Widuri, saya ${form.name || "-"}.%0A%0ASubjek: ${
      form.subject || "-"
    }%0A%0APesan: ${form.message || "-"}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`,
      "_blank"
    );
  };

  return (
    <section id="kontak" className="py-28 bg-white scroll-mt-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="uppercase tracking-[4px] text-widuri-700 font-semibold">
            Hubungi Kami
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Rencanakan Kunjunganmu
          </h2>

          <p className="text-ink-600 mt-5 max-w-2xl mx-auto">
            Pengelola Wisata Dusun Turi (Widuri) siap membantu informasi
            paket wisata, reservasi camping, maupun kegiatan kelompok.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-16 mt-20">

          {/* Informasi */}

          <div className="space-y-8">

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-5 group"
            >

              <div className="bg-widuri-100 w-14 h-14 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-widuri-600 transition">

                <MapPin className="text-widuri-700 group-hover:text-white transition"/>

              </div>

              <div>

                <h3 className="font-bold text-xl">
                  Alamat
                </h3>

                <p className="text-ink-600 mt-2 group-hover:text-widuri-700 transition">
                  Bumi Perkemahan Widuri, Donokerto,
                  <br />
                  Kapanewon Turi, Kabupaten Sleman,
                  <br />
                  Daerah Istimewa Yogyakarta 55551
                </p>

                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-widuri-700 mt-2">
                  Buka di Google Maps
                  <ExternalLink size={14} />
                </span>

              </div>

            </a>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-5 group"
            >

              <div className="bg-widuri-100 w-14 h-14 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-widuri-600 transition">

                <Phone className="text-widuri-700 group-hover:text-white transition"/>

              </div>

              <div>

                <h3 className="font-bold text-xl">
                  WhatsApp / Telepon
                </h3>

                <p className="text-ink-600 mt-2 group-hover:text-widuri-700 transition">
                  +62 817-5417-952 (Pak Toni)
                </p>

              </div>

            </a>

            <div className="pl-[76px] -mt-5 text-sm text-ink-500 space-y-1">
              <p>
                <span className="font-semibold text-ink-700">Kontak lain:</span>{" "}
                0822-4123-1117 (Mas Kenny) &middot; 0813-2843-6602 (Mba Fani)
              </p>
            </div>

            <a
              href="https://www.instagram.com/wisatadusunturi/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-5 group"
            >

              <div className="bg-widuri-100 w-14 h-14 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-widuri-600 transition">

                <InstagramIcon className="text-widuri-700 group-hover:text-white transition"/>

              </div>

              <div>

                <h3 className="font-bold text-xl">
                  Instagram
                </h3>

                <p className="text-ink-600 mt-2 group-hover:text-widuri-700 transition">
                  @wisatadusunturi
                </p>

              </div>

            </a>

            <div className="flex gap-5">

              <div className="bg-widuri-100 w-14 h-14 rounded-xl flex items-center justify-center shrink-0">

                <Clock className="text-widuri-700"/>

              </div>

              <div>

                <h3 className="font-bold text-xl">
                  Jam Kunjungan
                </h3>

                <p className="text-ink-600 mt-2">
                  Buka 24 jam setiap hari. Untuk reservasi camping/rombongan
                  &amp; kelompok besar, tetap disarankan konfirmasi &amp;
                  booking lewat WhatsApp sebelum berkunjung.
                </p>

              </div>

            </div>

            <div className="rounded-3xl overflow-hidden border border-cream-300 h-64">
              <iframe
                title="Lokasi Bumi Perkemahan Widuri"
                src="https://www.google.com/maps?q=-7.6492857,110.3766487&z=15&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                style={{ border: 0 }}
              />
            </div>

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-widuri-600 text-widuri-700 hover:bg-widuri-600 hover:text-white transition rounded-xl py-3.5 font-semibold"
            >
              <MapPin size={18} />
              Buka Lokasi di Google Maps
            </a>

          </div>

          {/* Form */}

          <form
            onSubmit={handleSubmit}
            className="bg-cream-100 rounded-3xl p-8 shadow h-fit"
          >

            <div className="space-y-6">

              <p className="text-sm text-ink-600 -mt-2">
                Isi form ini, pesanmu akan dikirim langsung lewat WhatsApp
                ke pengelola Widuri.
              </p>

              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                type="text"
                placeholder="Nama Lengkap"
                className="w-full p-4 rounded-xl border border-cream-300 outline-none focus:border-widuri-600 bg-white"
              />

              <input
                required
                name="subject"
                value={form.subject}
                onChange={handleChange}
                type="text"
                placeholder="Subjek (Contoh: Reservasi Camping)"
                className="w-full p-4 rounded-xl border border-cream-300 outline-none focus:border-widuri-600 bg-white"
              />

              <textarea
                required
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={6}
                placeholder="Tulis pesan..."
                className="w-full p-4 rounded-xl border border-cream-300 outline-none focus:border-widuri-600 bg-white"
              />

              <button
                type="submit"
                className="w-full bg-widuri-600 hover:bg-widuri-700 transition text-white rounded-xl py-4 flex items-center justify-center gap-3 font-semibold"
              >

                <Send size={18}/>

                Kirim via WhatsApp

              </button>

            </div>

          </form>

        </div>

      </div>

    </section>
  );
}
