import {
  Tent,
  MapPin,
  Wallet,
  CalendarDays,
} from "lucide-react";

// Fakta singkat ini disusun hanya dari info yang benar-benar bisa
// dikonfirmasi (bio Instagram resmi, Google Maps, dokumentasi foto).
// Sengaja tidak ada angka "jumlah pengunjung" atau "jumlah UMKM" karena
// Widuri tidak mempublikasikan data tersebut di manapun.

const stats = [
  {
    icon: Tent,
    value: "6+",
    title: "Aktivitas Tersedia",
    desc: "Camping, tracking sungai, outbound, kemah pramuka, makrab & wedding.",
  },
  {
    icon: MapPin,
    value: "Kaki Merapi",
    title: "Lokasi",
    desc: "Donokerto, Kapanewon Turi, Kabupaten Sleman, DI Yogyakarta.",
  },
  {
    icon: Wallet,
    value: "Gratis",
    title: "Masuk Embung Kaliaji",
    desc: "Tanpa biaya tiket masuk untuk menikmati Embung Kaliaji.",
  },
  {
    icon: CalendarDays,
    value: "2012",
    title: "Embung Dibangun",
    desc: "Embung Kaliaji dibangun sejak tahun 2012.",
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

                <h2 className="text-3xl font-bold mt-6">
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
