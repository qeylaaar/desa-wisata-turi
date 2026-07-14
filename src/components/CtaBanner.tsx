import { MessageCircle, ArrowRight } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-widuri-700 via-widuri-600 to-terracotta-600 py-20">
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-28 -right-20 w-96 h-96 bg-gold-300/20 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-6 text-center text-white">
        <h2 className="text-4xl md:text-5xl font-bold">
          Sudah Siap Merencanakan Kunjunganmu?
        </h2>

        <p className="mt-5 text-lg text-white/90 max-w-2xl mx-auto">
          Chat langsung dengan pengelola Widuri untuk cek ketersediaan
          tanggal, tanya nego rombongan besar, atau detail paket lainnya.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-9">
          <a
            href="https://wa.me/628175417952"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white text-widuri-800 hover:bg-cream-100 transition px-7 py-3.5 rounded-xl font-semibold"
          >
            <MessageCircle size={18} />
            Chat Admin Widuri
          </a>
          <a
            href="#paket"
            className="flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 backdrop-blur-sm transition px-7 py-3.5 rounded-xl font-semibold"
          >
            Lihat Semua Paket
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
