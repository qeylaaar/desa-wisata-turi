import {
  Clock3,
  Users,
  Check,
  MessageCircle,
} from "lucide-react";

import { packages } from "../data/packages";

export default function Packages() {
  return (
    <section id="paket" className="py-28 bg-gray-50 scroll-mt-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="uppercase tracking-[4px] text-green-600 font-semibold">
            Layanan Widuri
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Pilih Kebutuhan Kunjunganmu
          </h2>

          <p className="text-gray-500 mt-5 max-w-2xl mx-auto">
            Widuri tidak mematok paket harga tetap — setiap kebutuhan
            (jumlah orang, durasi, fasilitas tambahan) disesuaikan
            langsung dengan pengelola lewat WhatsApp.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-10 mt-20">

          {packages.map((item) => (

            <div
              key={item.id}
              className="relative rounded-3xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition duration-500 hover:-translate-y-2"
            >

              <div className="overflow-hidden">

                <img
                  src={item.image}
                  alt={item.title}
                  className="h-64 w-full object-cover hover:scale-110 duration-700"
                />

              </div>

              <div className="p-8">

                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>

                <div className="flex gap-6 text-gray-500 mt-6 flex-wrap">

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
                        className="text-green-600 shrink-0"
                      />

                      {feature}

                    </div>

                  ))}
                </div>

                <a
                  href={`https://wa.me/628175417952?text=${encodeURIComponent(
                    `Halo Widuri, saya ingin tanya-tanya soal ${item.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3.5 rounded-xl font-semibold transition mt-10 w-full"
                >
                  <MessageCircle size={18} />
                  Tanya Harga via WhatsApp
                </a>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
