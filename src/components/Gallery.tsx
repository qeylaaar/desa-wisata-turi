import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { gallery, galleryCategories } from "../data/gallery";

export default function Gallery() {
  const [active, setActive] = useState("Semua");
  const [selected, setSelected] = useState<number | null>(null);

  const filtered =
    active === "Semua"
      ? gallery
      : gallery.filter((item) => item.category === active);

  const openAt = (id: number) => setSelected(id);
  const close = () => setSelected(null);

  const currentIndex = filtered.findIndex((item) => item.id === selected);

  const showPrev = () => {
    if (currentIndex === -1) return;
    const prevIndex =
      currentIndex === 0 ? filtered.length - 1 : currentIndex - 1;
    setSelected(filtered[prevIndex].id);
  };

  const showNext = () => {
    if (currentIndex === -1) return;
    const nextIndex =
      currentIndex === filtered.length - 1 ? 0 : currentIndex + 1;
    setSelected(filtered[nextIndex].id);
  };

  const activeItem = gallery.find((item) => item.id === selected);

  return (
    <section id="galeri" className="py-28 bg-gray-50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <span className="uppercase tracking-[4px] text-green-600 font-semibold">
            Galeri
          </span>

          <h2 className="text-5xl font-bold mt-4">Momen di Widuri</h2>

          <p className="mt-5 text-gray-500 max-w-2xl mx-auto">
            Sekilas suasana alam, budaya, dan keseruan pengunjung yang
            tertangkap kamera di Wisata Dusun Turi.
          </p>
        </div>

        <div className="flex justify-center flex-wrap gap-4 mt-14">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-6 py-3 rounded-full transition ${
                active === cat
                  ? "bg-green-600 text-white"
                  : "bg-white hover:bg-green-100 border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="columns-2 md:columns-3 gap-6 mt-16 [column-fill:_balance]">
          {filtered.map((item) => (
            <button
              key={item.id}
              onClick={() => openAt(item.id)}
              className="relative w-full mb-6 block break-inside-avoid rounded-2xl overflow-hidden group focus:outline-none"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-auto object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition duration-300 flex items-end">
                <div className="p-5 opacity-0 group-hover:opacity-100 transition duration-300 text-left">
                  <p className="text-white font-semibold">{item.title}</p>
                  <span className="text-green-200 text-sm">
                    {item.category}
                  </span>
                </div>
              </div>

              <div className="absolute top-4 right-4 bg-white/90 rounded-full p-2 opacity-0 group-hover:opacity-100 transition duration-300">
                <Expand size={16} className="text-green-700" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className="fixed inset-0 z-[90] bg-black/90 flex items-center justify-center p-6"
          onClick={close}
        >
          <button
            onClick={close}
            className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition"
          >
            <X />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-4 md:left-10 text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition"
          >
            <ChevronLeft />
          </button>

          <div
            className="max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.image}
              alt={activeItem.title}
              className="w-full max-h-[75vh] object-contain rounded-2xl mx-auto"
            />

            <div className="text-center mt-5">
              <p className="text-white text-lg font-semibold">
                {activeItem.title}
              </p>
              <span className="text-green-300 text-sm uppercase tracking-widest">
                {activeItem.category}
              </span>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-4 md:right-10 text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition"
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </section>
  );
}
