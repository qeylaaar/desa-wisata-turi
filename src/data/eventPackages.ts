import kemahImage from "../assets/photos/camping-ground-siang-luas.webp";
import outbondImage from "../assets/photos/outbound-lingkaran-kekompakan.webp";
import makrabImage from "../assets/photos/malam-kebersamaan-peserta.webp";
import sikrabImage from "../assets/photos/plaza-terbuka-tepi-embung.webp";
import pernikahanImage from "../assets/photos/pernikahan-keluarga-bahagia.webp";

// =============================================================================
// SUMBER DATA — dibaca langsung dari poster/flyer resmi yang dikirim pengelola
// Widuri (Juli 2026): "MAKRAB 2026 Menginap", "SIKRAB 2026 Tidak Menginap"
// (Paket 1–2 & Paket 3–4), "Pernikahan", "Paket Kemah A (2H1M)", "Paket Kemah B
// (3H2M)", "Ketentuan Paket Kemah", "Outbound", dan "HARGA PAKET OUTBOND/
// AUTING ANAK SD" (lanjutan 11 — jadi plan "Paket Outing Edukatif (SD)" di
// kategori outbond). Semua isi paket, syarat & nomor kontak di bawah ini
// disalin apa adanya dari poster tersebut — tidak ada isi karangan.
//
// CATATAN REVISI: seluruh nominal harga/tarif SENGAJA TIDAK ditampilkan di
// website atas permintaan pengelola/penyusun. Informasi biaya diarahkan ke
// kontak WhatsApp pengelola. Struktur paket, fasilitas, dan ketentuan lain
// tetap sama persis seperti poster resmi.
// =============================================================================

export type FeaturePlan = {
  id: string;
  name: string;
  minParticipants: number;
  duration?: string;
  features: string[];
};

export type CampingTier = {
  minParticipants: number;
};

export type CampingPlan = {
  id: string;
  name: string;
  duration: string;
  tiers: CampingTier[];
  facilities: string[];
};

export type TermsBlock = {
  label?: string;
  note?: string;
  items: string[];
};

export type ContactGroup = {
  label: string;
  numbers: string[];
};

export type Accent = "widuri" | "terracotta" | "gold" | "navy";

export type EventCategory = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  accent: Accent;
  plans?: FeaturePlan[];
  campingPlans?: CampingPlan[];
  terms: TermsBlock[];
  contacts: ContactGroup[];
};

const KONTAK_UMUM: ContactGroup = {
  label: "Kontak Widuri",
  numbers: [
    "0822-4123-1117 (Mas Kenny)",
    "0813-2843-6602 (Mba Fani)",
    "0817-5417-952 (Pak Toni)",
  ],
};

export const eventCategories: EventCategory[] = [
  {
    id: "kemah",
    slug: "kemah",
    name: "Paket Kemah",
    tagline: "Camping bersama rombongan, menginap 1–2 malam",
    description:
      "Sewa lahan camping ground Widuri lengkap dengan aula, dapur, dan penerangan. Tersedia Paket A (2 Hari 1 Malam) dan Paket B (3 Hari 2 Malam) dengan ketentuan jumlah peserta minimal. Tenda tidak termasuk.",
    image: kemahImage,
    accent: "terracotta",
    campingPlans: [
      {
        id: "kemah-a",
        name: "Paket A",
        duration: "2 Hari 1 Malam",
        tiers: [
          { minParticipants: 55 },
          { minParticipants: 45 },
          { minParticipants: 30 },
        ],
        facilities: [
          "Camping ground",
          "Aula / pendopo utama",
          "Ruang koordinasi",
          "Dapur",
          "Tikar",
          "MCK + air bersih",
          "Listrik + penerangan",
          "Keamanan",
          "Tidak termasuk tenda",
        ],
      },
      {
        id: "kemah-b",
        name: "Paket B",
        duration: "3 Hari 2 Malam",
        tiers: [
          { minParticipants: 55 },
          { minParticipants: 45 },
          { minParticipants: 35 },
        ],
        facilities: [
          "Camping ground",
          "Aula / pendopo utama",
          "Ruang koordinasi",
          "Dapur",
          "Tikar",
          "Kamar mandi + air bersih",
          "Listrik + penerangan",
          "Keamanan",
          "Jelajah / tracking darat siang + pemandu",
          "Tidak termasuk tenda",
        ],
      },
    ],
    terms: [
      {
        label: "Ketentuan Umum Paket Kemah",
        note: "Berlaku efektif per 1 Januari 2026 — berlaku untuk Paket A & B",
        items: [
          "Peserta mematuhi tata tertib di Widuri",
          "Apabila peserta kurang dari minimal, dikenai biaya tambahan per orang",
          "Penambahan kegiatan fun games dikenakan biaya tambahan per orang",
          "Penambahan kegiatan outbound dikenakan biaya tambahan per orang",
          "Tersedia tambahan paket api unggun",
          "Jika menggunakan jasa catering dari luar Widuri, dikenai biaya tambahan per porsi",
          "Pesan tempat dengan DP 15%, pelunasan H-1",
        ],
      },
    ],
    contacts: [KONTAK_UMUM],
  },

  {
    id: "outbond",
    slug: "outbound",
    name: "Outbound",
    tagline: "Fun games, wisata edukatif & susur sungai",
    description:
      "Dua pilihan: Paket Outbound reguler (ice breaking, fun games, susur sungai) untuk rombongan umum, atau Paket Outing Edukatif khusus SD yang memadukan permainan dengan pengenalan kearifan lokal — melukis caping, gamelan, tracking sawah, hingga membuat makanan tradisional.",
    image: outbondImage,
    accent: "navy",
    plans: [
      {
        id: "outbound-reguler",
        name: "Paket Outbound",
        minParticipants: 40,
        features: [
          "Ice breaking",
          "Fun games: voli jumbo, bola tampah, piramida air, pipa pancuran",
          "Susur sungai",
          "Snack + makan 1 kali",
        ],
      },
      {
        // Sumber: poster resmi "HARGA PAKET OUTBOND/AUTING ANAK SD" (PDF
        // terpisah dari poster Outbound reguler di atas) — disalin apa
        // adanya, termasuk durasi tiap kegiatan. Nama plan sengaja tidak
        // ditulis "Paket A" seperti di poster aslinya supaya tidak rancu
        // dengan "Paket A" milik kategori Kemah.
        id: "outbound-edukatif-sd",
        name: "Paket Outing Edukatif (SD)",
        minParticipants: 50,
        duration: "09.00–14.00 WIB (±5 jam)",
        features: [
          "Melukis & menggambar caping (1,5 jam)",
          "Berlatih gamelan (1 jam)",
          "Tracking sawah / tracking embung (1 jam)",
          "Membuat makanan tradisional (1,5 jam)",
          "Fun games: bola tampah, piramida air, pipa pancuran",
          "Refleksi kegiatan",
          "Welcome drink & snack, sego wiwit/kenduri, makan siang prasmanan",
        ],
      },
    ],
    terms: [
      {
        label: "Ketentuan Umum",
        items: [
          "Peserta minimal 40 orang (Paket Outbound) / 50 orang (Paket Outing Edukatif SD)",
          "Program Outing Edukatif SD bisa disesuaikan dengan kebutuhan & referensi sekolah — durasi, lokasi, dan tema kegiatan",
          "Pesanan dianggap resmi setelah melakukan pembayaran uang muka",
        ],
      },
      {
        label: "Fasilitas Paket Outing Edukatif (SD)",
        note: "Sesuai poster resmi",
        items: [
          "Ruang terbuka hijau & aula/pendopo utama",
          "MCK 16 unit, listrik & penerangan, air bersih",
          "Sound system & mic, keamanan/parkir",
          "Pemandu/fasilitator",
        ],
      },
    ],
    contacts: [KONTAK_UMUM],
  },

  {
    id: "makrab",
    slug: "makrab",
    name: "Makrab",
    tagline: "Malam Keakraban — menginap",
    description:
      "Paket untuk malam keakraban organisasi, kampus, maupun komunitas. Peserta menginap semalam di Widuri, lengkap dengan aula, MCK, dan penerangan.",
    image: makrabImage,
    accent: "widuri",
    plans: [
      {
        id: "makrab-1",
        name: "Paket 1",
        minParticipants: 40,
        features: [
          "Open space",
          "Aula / pendopo utama",
          "Kamar mandi / MCK",
          "Listrik + penerangan",
          "Air bersih",
          "Keamanan",
          "Air galon",
        ],
      },
      {
        id: "makrab-2",
        name: "Paket 2",
        minParticipants: 30,
        features: [
          "Open space",
          "Aula / pendopo utama",
          "Kamar mandi / MCK",
          "Listrik + penerangan",
          "Air bersih",
          "Keamanan",
          "Sound system indoor",
        ],
      },
    ],
    terms: [
      {
        items: [
          "Peserta mematuhi tata tertib di Widuri",
          "Apabila peserta kurang dari minimal, dikenai biaya tambahan per orang",
          "Penambahan kegiatan fun games/outbound dikenakan biaya tambahan per orang",
          "Tersedia tambahan kegiatan susur sungai",
          "Tersedia tambahan paket api unggun",
          "Jika menggunakan jasa catering dari luar, dikenai biaya tambahan per porsi",
          "Pemesanan tempat dianggap resmi setelah pembayaran uang muka 15%",
          "Pelunasan H-2",
        ],
      },
    ],
    contacts: [KONTAK_UMUM],
  },

  {
    id: "sikrab",
    slug: "sikrab",
    name: "Sikrab",
    tagline: "Siang Keakraban — tanpa menginap",
    description:
      "Versi tanpa menginap dari acara keakraban, berlangsung 8 jam di siang hari. Cocok untuk rapat kerja, gathering kantor, atau acara sekolah yang tidak perlu bermalam.",
    image: sikrabImage,
    accent: "widuri",
    plans: [
      {
        id: "sikrab-1",
        name: "Paket 1",
        minParticipants: 40,
        duration: "8 jam",
        features: [
          "Open space",
          "Aula / pendopo utama",
          "Kamar mandi / MCK",
          "Listrik + penerangan",
          "Air bersih",
          "Keamanan",
        ],
      },
      {
        id: "sikrab-2",
        name: "Paket 2",
        minParticipants: 35,
        duration: "8 jam",
        features: [
          "Open space",
          "Aula / pendopo utama",
          "Kamar mandi / MCK",
          "Listrik + penerangan",
          "Air bersih",
          "Keamanan",
          "Sound system indoor",
        ],
      },
      {
        id: "sikrab-3",
        name: "Paket 3",
        minParticipants: 40,
        duration: "08.00 – 16.00",
        features: [
          "Open space",
          "Aula / pendopo utama",
          "Makan 1 kali (siang)",
          "Kamar mandi / MCK",
          "Listrik",
          "Air bersih",
          "Keamanan",
        ],
      },
      {
        id: "sikrab-4",
        name: "Paket 4",
        minParticipants: 35,
        duration: "08.00 – 16.00",
        features: [
          "Open space",
          "Aula / pendopo utama",
          "Makan 1 kali (siang)",
          "Welcome drink (snack)",
          "Kamar mandi / MCK",
          "Listrik",
          "Air bersih",
          "Keamanan",
          "Fun games / outbound",
          "Susur sungai",
        ],
      },
    ],
    terms: [
      {
        label: "Ketentuan Paket 1 & 2",
        items: [
          "Peserta mematuhi tata tertib di Widuri",
          "Apabila peserta kurang dari minimal, dikenai biaya tambahan per orang",
          "Penambahan kegiatan fun games/outbound dikenakan biaya tambahan per orang",
          "Penambahan kegiatan susur sungai dikenakan biaya tambahan per orang",
          "Jika menggunakan jasa catering dari luar, dikenai biaya tambahan per porsi",
          "Pemesanan dianggap resmi setelah pembayaran uang muka 15%",
          "Pelunasan H-2",
        ],
      },
      {
        label: "Ketentuan Paket 3 & 4",
        items: [
          "Peserta mematuhi tata tertib di Widuri",
          "Apabila peserta kurang dari minimal, dikenai biaya tambahan per orang",
          "Pemesanan tempat dianggap resmi setelah pembayaran uang muka 15%",
          "Jika menggunakan jasa catering dari luar, dikenai biaya tambahan per porsi",
          "Pelunasan H-2",
        ],
      },
    ],
    contacts: [KONTAK_UMUM],
  },

  {
    id: "pernikahan",
    slug: "pernikahan",
    name: "Pernikahan",
    tagline: "Resepsi & prosesi outdoor tepi embung",
    description:
      "Area terbuka tepi embung dengan latar alam untuk resepsi maupun prosesi pernikahan outdoor, sudah beberapa kali dipakai untuk acara nyata di Widuri.",
    image: pernikahanImage,
    accent: "gold",
    plans: [
      {
        id: "wedding-a",
        name: "Paket A",
        minParticipants: 0,
        features: ["Open space", "Aula", "MCK", "Areal parkir"],
      },
      {
        id: "wedding-b",
        name: "Paket B",
        minParticipants: 0,
        features: [
          "Open space",
          "Aula",
          "MCK",
          "Petugas keamanan",
          "Petugas parkir",
        ],
      },
      {
        id: "wedding-c",
        name: "Paket C",
        minParticipants: 0,
        features: [
          "Open space",
          "Aula",
          "MCK",
          "Petugas keamanan / parkir",
          "Sound outdoor",
        ],
      },
    ],
    terms: [],
    contacts: [KONTAK_UMUM],
  },
];

export const primaryWhatsApp = "628175417952";

export function buildWhatsAppLink(categoryName: string, planName?: string) {
  const subject = planName ? `${categoryName} - ${planName}` : categoryName;
  const text = `Halo Widuri, saya ingin tanya-tanya soal paket ${subject}.`;
  return `https://wa.me/${primaryWhatsApp}?text=${encodeURIComponent(text)}`;
}

