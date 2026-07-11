import { useState } from "react";
import { MapPin, Star, ArrowRight } from "lucide-react";
import { destinations } from "../data/destinations";

const categories = [
  "Semua",
  "Alam",
  "Budaya",
  "Adventure",
  "Edukasi",
];

export default function Destinations() {
  const [active, setActive] = useState("Semua");

  const filtered =
    active === "Semua"
      ? destinations
      : destinations.filter((item) => item.category === active);

  return (
    <section id="destinasi" className="py-28 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="uppercase tracking-[4px] text-green-600 font-semibold">
            Destinasi
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Jelajahi Tempat Terbaik
          </h2>

          <div className="h-0.75 w-24 rounded-full mt-4 mx-auto" style={{ background: "#58AF49" }} />

          <p className="mt-5 text-gray-500 max-w-2xl mx-auto">
            Temukan berbagai destinasi wisata yang menawarkan
            keindahan alam, budaya, hingga aktivitas edukatif
            bagi seluruh keluarga.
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

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-10 mt-16">

          {filtered.map((item) => (

            <div
              key={item.id}
              className="rounded-3xl overflow-hidden bg-white shadow hover:shadow-2xl transition duration-300 group"
            >

              <div className="relative overflow-hidden">

                <img
                  src={item.image}
                  alt={item.title}
                  className="h-72 w-full object-cover group-hover:scale-110 transition duration-700"
                />

                <span className="absolute top-5 left-5 bg-green-600 text-white px-4 py-2 rounded-full text-sm">
                  {item.category}
                </span>

              </div>

              <div className="p-7">

                <div className="flex justify-between">

                  <h3 className="text-2xl font-bold">
                    {item.title}
                  </h3>

                  <div className="flex items-center gap-1 text-yellow-500">

                    <Star size={18} fill="currentColor" />

                    {item.rating}

                  </div>

                </div>

                <div className="flex items-center gap-2 mt-3 text-gray-500">

                  <MapPin size={18} />

                  {item.location}

                </div>

                <p className="mt-5 text-gray-600 leading-7">

                  {item.description}

                </p>

                <div className="flex justify-between items-center mt-8">

                  <span className="text-green-700 font-semibold">
                    👥 {item.visitors}
                  </span>

                  <button className="flex items-center gap-2 font-semibold text-green-600 hover:gap-3 transition">

                    Lihat Detail

                    <ArrowRight size={18} />

                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}