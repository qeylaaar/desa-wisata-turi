import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { gallery } from "../data/gallery";

const categories = [
  "Semua",
  "Alam",
  "Budaya",
  "Adventure",
  "Kuliner",
];

export default function Gallery() {
  const [active, setActive] = useState("Semua");
  const [selected, setSelected] = useState<number | null>(null);

  const filtered =
    active === "Semua"
      ? gallery
      : gallery.filter((item) => item.category === active);

  const openLightbox = (id: number) => {
    const index = filtered.findIndex((item) => item.id === id);
    setSelected(index);
  };

  const closeLightbox = () => setSelected(null);

  const prevImage = () => {
    if (selected === null) return;
    setSelected(selected === 0 ? filtered.length - 1 : selected - 1);
  };

  const nextImage = () => {
    if (selected === null) return;
    setSelected(selected === filtered.length - 1 ? 0 : selected + 1);
  };

  const current = selected !== null ? filtered[selected] : null;

  return (
    <section id="galeri" className="py-28 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="uppercase tracking-[4px] text-green-600 font-semibold">
            Galeri
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Momen di Desa Wisata
          </h2>

          <div className="h-0.75 w-24 rounded-full mt-4 mx-auto" style={{ background: "#58AF49" }} />

          <p className="mt-5 text-gray-500 max-w-2xl mx-auto">
            Kumpulan dokumentasi keindahan alam, budaya, dan
            keseruan aktivitas para pengunjung selama berada
            di desa wisata.
          </p>

        </div>

        <div className="flex justify-center flex-wrap gap-4 mt-14">

          {categories.map((cat) => (

            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-6 py-3 rounded-full transition

              ${
                active === cat
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 hover:bg-green-100"
              }`}
            >
              {cat}
            </button>

          ))}

        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 mt-16 [column-fill:_balance]">

          {filtered.map((item) => (

            <div
              key={item.id}
              onClick={() => openLightbox(item.id)}
              className="relative mb-6 break-inside-avoid rounded-3xl overflow-hidden cursor-pointer group"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition duration-300 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100">

                <span className="text-yellow-300 text-xs uppercase tracking-[3px]">
                  {item.category}
                </span>

                <h3 className="text-white text-lg font-bold mt-1">
                  {item.title}
                </h3>

              </div>

              <div className="absolute top-4 right-4 bg-white/90 rounded-full p-2 opacity-0 group-hover:opacity-100 transition">
                <ZoomIn size={18} className="text-green-700" />
              </div>

            </div>

          ))}

        </div>

      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-999 flex items-center justify-center p-6 backdrop-blur-sm"
            style={{ background: "rgba(18, 46, 16, 0.88)" }}
          >

            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition"
            >
              <X size={24} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-6 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition"
            >
              <ChevronLeft size={24} />
            </button>

            <motion.div
              key={current.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full"
            >

              <img
                src={current.image}
                alt={current.title}
                className="w-full max-h-[75vh] object-contain rounded-2xl"
              />

              <div className="text-center mt-6">

                <span className="text-yellow-300 text-xs uppercase tracking-[3px]">
                  {current.category}
                </span>

                <h3 className="text-white text-2xl font-bold mt-2">
                  {current.title}
                </h3>

              </div>

            </motion.div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition"
            >
              <ChevronRight size={24} />
            </button>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
