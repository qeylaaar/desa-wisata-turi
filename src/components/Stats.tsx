import {
  Trees,
  Users,
  Store,
  Star,
} from "lucide-react";

const stats = [
  {
    icon: Trees,
    value: "15+",
    title: "Destinasi Wisata",
    desc: "Wisata alam, budaya, dan edukasi.",
  },
  {
    icon: Users,
    value: "25.000+",
    title: "Pengunjung",
    desc: "Wisatawan lokal maupun mancanegara.",
  },
  {
    icon: Store,
    value: "40+",
    title: "UMKM Lokal",
    desc: "Kuliner, kerajinan, dan produk khas desa.",
  },
  {
    icon: Star,
    value: "4.9",
    title: "Rating Pengunjung",
    desc: "Berdasarkan 94 ulasan di Google Maps.",
  },
];

export default function Stats() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-8">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white rounded-3xl border shadow-sm hover:shadow-xl duration-300 p-8 text-center group"
              >
                <div className="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center group-hover:scale-110 duration-300">
                  <Icon
                    className="text-green-600"
                    size={32}
                  />
                </div>

                <h2 className="text-4xl font-bold mt-6">
                  {item.value}
                </h2>

                <h3 className="font-semibold mt-3 text-lg">
                  {item.title}
                </h3>

                <p className="text-gray-500 mt-2">
                  {item.desc}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}