import { Clock3 } from "lucide-react";
import { wisataEdukatif } from "../data/wisataEdukatif";

export default function WisataEdukatif() {
  return (
    <section id="edukatif" className="py-28 bg-widuri-950 scroll-mt-24 relative overflow-hidden">
      {/* aksen dekoratif halus, senada dengan warna gold yang sudah ada di palet */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-terracotta-600/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center">
          <span className="uppercase tracking-[4px] text-gold-400 font-semibold">
            Wisata Edukatif
          </span>

          <h2 className="text-5xl font-bold mt-4 text-white">
            Belajar Kearifan Lokal Turi
          </h2>

          <p className="mt-5 text-cream-200/80 max-w-2xl mx-auto">
            Empat kegiatan pengenalan budaya &amp; kearifan lokal yang bisa
            diikuti langsung bersama warga Widuri — cocok untuk kunjungan
            sekolah maupun rombongan yang ingin lebih dari sekadar berfoto.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {wisataEdukatif.map((item) => (
            <div
              key={item.id}
              className="group rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-gold-500/40 hover:-translate-y-2 transition duration-500"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-widuri-950/80 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 w-11 h-11 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-xl">
                  {item.icon}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-white">{item.title}</h3>

                <p className="mt-2.5 text-sm text-cream-200/75 leading-6">
                  {item.description}
                </p>

                <div className="flex items-center gap-1.5 mt-4 text-xs font-medium text-gold-400">
                  <Clock3 size={13} />
                  {item.duration}
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-cream-200/60 text-sm mt-10">
          Tersedia sebagai bagian dari Paket Outbound Edukatif — cek detail di
          section Paket.
        </p>
      </div>
    </section>
  );
}
