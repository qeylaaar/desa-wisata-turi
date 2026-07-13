import heroImage from "../assets/photos/embung-kaliaji-siang.webp";

const Hero = () => {
  return (
    <section
      id="beranda"
      className="relative h-screen bg-cover bg-center scroll-mt-24"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      <div className="absolute inset-0 bg-black/55"></div>

      <div className="relative max-w-7xl mx-auto h-full flex flex-col justify-center text-white px-6 pt-20">

        <span className="uppercase tracking-[5px] text-yellow-300">
          Wisata Dusun Turi &middot; Sleman, Yogyakarta
        </span>

        <h1 className="text-5xl md:text-6xl font-black max-w-3xl mt-4 leading-tight">
          Widuri, Jejak Alam
          di Kaki Gunung Merapi.
        </h1>

        <p className="mt-6 text-lg text-gray-200 max-w-xl">
          Nikmati camping, susur sungai, embung yang menenangkan, hingga
          kafe unik dan budaya khas Dusun Turi, Sleman.
        </p>

        <div className="flex gap-4 flex-wrap mt-10">

          {[
            "Camping",
            "Embung Kaliaji",
            "Tracking Sungai",
            "Kemah Pramuka",
            "Kafe Perahu",
            "Budaya Lokal",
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
