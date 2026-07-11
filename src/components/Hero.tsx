import { Search, Calendar, MapPin } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="beranda"
      className="relative h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb')",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative max-w-7xl mx-auto h-full flex flex-col justify-center text-white px-6">

        <span className="uppercase tracking-[5px] text-yellow-300">
          Desa Wisata
        </span>

        <h1 className="text-6xl font-black max-w-3xl mt-4 leading-tight">
          Jelajahi Keindahan Alam,
          Budaya,
          dan Kehangatan Desa.
        </h1>

        <p className="mt-6 text-lg text-gray-200 max-w-xl">
          Nikmati pengalaman wisata yang autentik mulai dari panorama alam,
          budaya lokal, kuliner tradisional hingga aktivitas masyarakat desa.
        </p>

        <div className="bg-white rounded-2xl shadow-2xl mt-12 p-5 text-gray-700 max-w-5xl">

          <div className="grid md:grid-cols-4 gap-4">

            <div className="flex items-center gap-3">
              <MapPin />
              <div>
                <p className="text-xs">Destinasi</p>
                <input
                  className="outline-none"
                  placeholder="Cari lokasi..."
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Calendar />
              <div>
                <p className="text-xs">Tanggal</p>
                <input
                  type="date"
                  className="outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Search />
              <div>
                <p className="text-xs">Kategori</p>
                <select className="outline-none">
                  <option>Wisata Alam</option>
                  <option>Budaya</option>
                  <option>Kuliner</option>
                </select>
              </div>
            </div>

            <button className="bg-green-600 rounded-xl text-white font-semibold hover:bg-green-700 duration-300">
              Cari Wisata
            </button>

          </div>
        </div>

        <div className="flex gap-4 flex-wrap mt-10">

          {[
            "Air Terjun",
            "Camping",
            "Kuliner",
            "Embung",
            "Tracking",
            "Budaya",
          ].map((item) => (
            <span
              key={item}
              className="bg-white/20 px-5 py-2 rounded-full backdrop-blur-sm"
            >
              {item}
            </span>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Hero;