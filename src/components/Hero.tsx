import heroImage from "../assets/photos/papan-camping-ground-close.webp";

const Hero = () => {
  return (
    <section
      id="beranda"
      className="relative h-screen bg-cover bg-center scroll-mt-24"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-widuri-950/90 via-widuri-950/55 to-black/30"></div>

      <div className="relative max-w-7xl mx-auto h-full flex flex-col justify-center text-white px-6 pt-20">

        <span className="uppercase tracking-[5px] text-gold-300">
          Wisata Dusun Turi &middot; Sleman, Yogyakarta
        </span>

        <h1 className="text-5xl md:text-6xl font-extrabold max-w-3xl mt-4 leading-tight">
          Widuri, Jejak Alam
          di Kaki Gunung Merapi.
        </h1>

        <p className="mt-6 text-lg text-gray-200 max-w-xl">
          Camping, kemah pramuka, outbound, makrab, hingga pernikahan outdoor
          &mdash; lengkap dengan paket &amp; harga resmi dari pengelola Widuri.
        </p>

        <div className="flex gap-4 flex-wrap mt-10">

          {[
            "Camping & Kemah",
            "Outbound",
            "Makrab & Sikrab",
            "Wedding",
            "Susur Sungai",
            "Embung Kaliaji",
            "Kafe Perahu",
          ].map((item) => (
            <span
              key={item}
              className="bg-white/20 px-5 py-2 rounded-full backdrop-blur-sm"
            >
              {item}
            </span>
          ))}

        </div>

        <div className="flex gap-4 flex-wrap mt-10">
          <a
            href="#paket"
            className="bg-widuri-600 hover:bg-widuri-700 transition px-7 py-3.5 rounded-xl font-semibold"
          >
            Lihat Paket & Harga
          </a>
          <a
            href="https://wa.me/628175417952"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/15 hover:bg-white/25 backdrop-blur-sm transition px-7 py-3.5 rounded-xl font-semibold border border-white/30"
          >
            Chat via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
