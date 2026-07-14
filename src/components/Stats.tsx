// Ikon di section ini sengaja digambar custom (bukan pakai library ikon
// generik) supaya tidak terkesan template/AI — bentuknya juga sengaja
// merujuk ke elemen asli Widuri: gapura kembar, Gunung Merapi, riak Embung
// Kaliaji, dan tenda kemah. Badge di belakangnya pakai bentuk "blob"
// organik, bukan lingkaran sempurna.

function BlobBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-16 h-16 mx-auto group-hover:scale-110 duration-300">
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full text-widuri-100"
        fill="currentColor"
      >
        <path d="M50 6 C 68 4, 88 16, 92 36 C 96 56, 86 78, 66 88 C 46 98, 18 92, 8 72 C -2 52, 6 24, 26 12 C 34 7, 42 7, 50 6 Z" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-widuri-700">
        {children}
      </div>
    </div>
  );
}

function TentIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" width={30} height={30}>
      <path d="M6 38 H42" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M24 8 L9 38" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 8 L39 38" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 16 L18 38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 16 L30 38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 8 L24 4" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M24 4 L30 6 L24 9 Z" fill="var(--color-terracotta-500)" />
    </svg>
  );
}

function MerapiIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" width={30} height={30}>
      <path
        d="M4 37 L16 21 L24 32 L15 37 Z"
        fill="var(--color-widuri-300)"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M15 37 L27 13 L42 37 Z"
        fill="var(--color-widuri-500)"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M25 18 C 27 15, 26 12, 28 9"
        stroke="var(--color-ink-500)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function GapuraIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" width={30} height={30}>
      <path d="M9 40 V22 L13 18 V11" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 40 V22 L13 18" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M39 40 V22 L35 18 V11" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M31 40 V22 L35 18" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 40 H19" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M29 40 H42" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

function RippleIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" width={30} height={30}>
      <path d="M8 18 C 12 14, 16 14, 20 18 C 24 22, 28 22, 32 18 C 36 14, 40 14, 40 14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M6 27 C 10 23, 14 23, 18 27 C 22 31, 26 31, 30 27 C 34 23, 38 23, 42 27" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M8 36 C 12 32, 16 32, 20 36 C 24 40, 28 40, 32 36 C 36 32, 40 32, 40 32" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </svg>
  );
}

// Fakta singkat ini disusun hanya dari info yang benar-benar bisa
// dikonfirmasi (bio Instagram resmi, Google Maps, dokumentasi foto, dan
// poster paket resmi dari pengelola). Sengaja tidak ada angka "jumlah
// pengunjung" atau "jumlah UMKM" karena Widuri tidak mempublikasikan data
// tersebut di manapun.

const stats = [
  {
    icon: TentIcon,
    value: "7+",
    title: "Program Tersedia",
    desc: "Camping, outbound, kemah pramuka, makrab, sikrab, tracking sungai & wedding.",
  },
  {
    icon: MerapiIcon,
    value: "Kaki Merapi",
    title: "Lokasi",
    desc: "Donokerto, Kapanewon Turi, Kabupaten Sleman, DI Yogyakarta.",
  },
  {
    icon: GapuraIcon,
    value: "Gratis",
    title: "Masuk Embung Kaliaji",
    desc: "Tanpa biaya tiket masuk untuk menikmati Embung Kaliaji.",
  },
  {
    icon: RippleIcon,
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
                className="bg-white rounded-3xl border border-cream-300 shadow-sm hover:shadow-xl duration-300 p-8 text-center group"
              >
                <BlobBadge>
                  <Icon />
                </BlobBadge>

                <h2 className="text-3xl font-bold mt-6">
                  {item.value}
                </h2>

                <h3 className="font-semibold mt-3 text-lg">
                  {item.title}
                </h3>

                <p className="text-ink-600 mt-2">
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
