import {
  Star,
  Clock3,
  Users,
  Check,
} from "lucide-react";

import { packages } from "../data/packages";

export default function Packages() {
  return (
    <section id="paket" className="py-28 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="uppercase tracking-[4px] text-green-600 font-semibold">
            Paket Wisata
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Pilih Pengalaman Terbaikmu
          </h2>

          <div className="h-0.75 w-24 rounded-full mt-4 mx-auto" style={{ background: "#58AF49" }} />

          <p className="text-gray-500 mt-5 max-w-2xl mx-auto">
            Paket wisata dirancang agar pengunjung dapat
            menikmati keindahan alam, budaya,
            kuliner, dan aktivitas desa dalam satu perjalanan.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-10 mt-20">

          {packages.map((item) => (

            <div
              key={item.id}
              className={`relative rounded-3xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition duration-500 hover:-translate-y-2

              ${
                item.popular
                  ? "border-2 border-green-600"
                  : ""
              }`}
            >

              {item.popular && (

                <div className="absolute top-5 right-5 bg-green-600 text-white text-sm px-4 py-2 rounded-full z-10">
                  ⭐ Paling Populer
                </div>

              )}

              <div className="overflow-hidden">

                <img
                  src={item.image}
                  alt={item.title}
                  className="h-60 w-full object-cover hover:scale-110 duration-700"
                />

              </div>

              <div className="p-8">

                <div className="flex justify-between items-center">

                  <h3 className="text-2xl font-bold">
                    {item.title}
                  </h3>

                  <div className="flex items-center gap-1 text-yellow-500">

                    <Star
                      size={18}
                      fill="currentColor"
                    />

                    {item.rating}

                  </div>

                </div>

                <div className="flex gap-6 text-gray-500 mt-6">

                  <div className="flex items-center gap-2">

                    <Clock3 size={18} />

                    {item.duration}

                  </div>

                  <div className="flex items-center gap-2">

                    <Users size={18} />

                    {item.people}

                  </div>

                </div>

                <div className="mt-8">

                  {item.features.map((feature) => (

                    <div
                      key={feature}
                      className="flex items-center gap-3 mb-3"
                    >
                      <Check
                        size={18}
                        className="text-green-600"
                      />

                      {feature}

                    </div>

                  ))}
                </div>

                <div className="flex justify-between items-center mt-10">

                  <div>

                    <p className="text-gray-500 text-sm">
                      Mulai dari
                    </p>

                    <h2 className="text-3xl font-bold text-green-700">

                      {item.price}

                    </h2>

                  </div>

                  <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition">
                    Booking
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