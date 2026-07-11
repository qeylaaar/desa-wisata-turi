import {
  Mountain,
  Camera,
  Utensils,
  HeartHandshake,
} from "lucide-react";

const features = [
  {
    icon: Mountain,
    title: "Panorama Alam",
    text: "Nikmati pegunungan, sungai, persawahan, dan udara yang masih alami.",
  },
  {
    icon: Camera,
    title: "Spot Instagramable",
    text: "Puluhan lokasi foto menarik yang cocok untuk semua kalangan.",
  },
  {
    icon: Utensils,
    title: "Kuliner Tradisional",
    text: "Berbagai makanan khas desa yang dibuat langsung oleh masyarakat.",
  },
  {
    icon: HeartHandshake,
    title: "Budaya Lokal",
    text: "Rasakan keramahan masyarakat dan berbagai tradisi yang masih lestari.",
  },
];

export default function WhyVillage() {
  return (
    <section id="tentang" className="py-28 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="uppercase tracking-[5px] text-green-600 font-semibold">
            Mengapa Kami
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Pengalaman Wisata yang Berbeda
          </h2>

          <div className="h-0.75 w-24 rounded-full mt-4 mx-auto" style={{ background: "#58AF49" }} />

          <p className="text-gray-500 mt-5 max-w-2xl mx-auto">
            Desa wisata menghadirkan perpaduan alam,
            budaya, edukasi, dan keramahan masyarakat
            sehingga memberikan pengalaman yang
            berkesan bagi setiap pengunjung.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-sm hover:-translate-y-2 hover:shadow-xl duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center">
                  <Icon
                    size={30}
                    className="text-green-600"
                  />
                </div>

                <h3 className="text-xl font-bold mt-8">
                  {item.title}
                </h3>

                <p className="text-gray-500 mt-4 leading-7">
                  {item.text}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}