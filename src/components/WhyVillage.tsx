import panoramaAlam from "../assets/photos/embung-kaliaji-siang.webp";
import spotInstagramable from "../assets/photos/spot-foto-gapura-bunga.webp";
import kafePerahuFoto from "../assets/photos/kafe-perahu-malam.webp";
import budayaFoto from "../assets/photos/pentas-seni-tradisional.webp";

// Catatan akurasi: teks di bawah sengaja disesuaikan agar match dengan
// data terverifikasi di src/data/ (destinations.ts, activities.ts) —
// tidak ada klaim "makanan khas desa" karena satu-satunya foto & sumber
// kuliner yang ada hanya Kafe Perahu, bukan kuliner tradisional buatan warga.

const features = [
  {
    image: panoramaAlam,
    title: "Panorama Alam",
    text: "Nikmati sejuknya udara kaki Gunung Merapi, dari aliran sungai hingga panorama tenang Embung Kaliaji.",
  },
  {
    image: spotInstagramable,
    title: "Spot Instagramable",
    text: "Beragam spot foto unik dan estetik, mulai dari gapura bunga, cocok untuk segala usia.",
  },
  {
    image: kafePerahuFoto,
    title: "Kafe Perahu Widuri",
    text: "Bersantai di kafe unik berbentuk perahu kayu, ditemani lampu hangat dan suasana kolam yang syahdu di malam hari.",
  },
  {
    image: budayaFoto,
    title: "Budaya Lokal",
    text: "Saksikan pentas seni dan tari tradisional yang sesekali digelar di panggung terbuka Widuri.",
  },
];

export default function WhyVillage() {
  return (
    <section id="tentang" className="py-28 bg-gray-50 scroll-mt-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="uppercase tracking-[5px] text-green-600 font-semibold">
            Mengapa Kami
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Pengalaman Wisata yang Berbeda
          </h2>

          <p className="text-gray-500 mt-5 max-w-2xl mx-auto">
            Desa wisata menghadirkan perpaduan alam,
            budaya, edukasi, dan keramahan masyarakat
            sehingga memberikan pengalaman yang
            berkesan bagi setiap pengunjung.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => (

            <div
              key={index}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:-translate-y-2 hover:shadow-xl duration-300"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
              </div>

              <div className="p-7">
                <h3 className="text-xl font-bold">
                  {item.title}
                </h3>

                <p className="text-gray-500 mt-3 leading-7">
                  {item.text}
                </p>
              </div>
            </div>

          ))}

        </div>

      </div>
    </section>
  );
}
