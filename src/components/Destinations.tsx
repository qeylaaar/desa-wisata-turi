import { useState } from "react";
import { MapPin, ArrowRight } from "lucide-react";
import { destinations } from "../data/destinations";

const categories = [
  "Semua",
  "Alam",
  "Budaya",
  "Adventure",
  "Kuliner",
];

export default function Destinations() {
  const [active, setActive] = useState("Semua");

  const filtered =
    active === "Semua"
      ? destinations
      : destinations.filter((item) => item.category === active);

  return (
    <section id="destinasi" className="py-28 bg-white scroll-mt-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="uppercase tracking-[4px] text-widuri-700 font-semibold">
            Destinasi
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Jelajahi Tempat Terbaik
          </h2>

          <p className="mt-5 text-ink-600 max-w-2xl mx-auto">
            Temukan berbagai destinasi wisata yang menawarkan
            keindahan alam, budaya, hingga petualangan seru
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
                  ? "bg-widuri-600 text-white"
                  : "bg-cream-200 hover:bg-widuri-100"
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
                  loading="lazy"
                  className="h-72 w-full object-cover group-hover:scale-110 transition duration-700"
                />

                <span className="absolute top-5 left-5 bg-widuri-600 text-white px-4 py-2 rounded-full text-sm">
                  {item.category}
                </span>

              </div>

              <div className="p-7">

                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>

                <div className="flex items-center gap-2 mt-3 text-ink-600">

                  <MapPin size={18} />

                  {item.location}

                </div>

                <p className="mt-5 text-ink-600 leading-7">

                  {item.description}

                </p>

                <a
                  href={`https://wa.me/628175417952?text=${encodeURIComponent(
                    `Halo Widuri, saya ingin tanya tentang ${item.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-semibold text-widuri-700 hover:gap-3 transition mt-8"
                >

                  Tanya via WhatsApp

                  <ArrowRight size={18} />

                </a>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
