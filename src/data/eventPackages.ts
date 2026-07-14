import kemahImage from "../assets/photos/camping-ground-siang-luas.webp";
import outbondImage from "../assets/photos/susur-sungai-bersama.webp";
import makrabImage from "../assets/photos/malam-kebersamaan-peserta.webp";
import sikrabImage from "../assets/photos/plaza-terbuka-tepi-embung.webp";
import pernikahanImage from "../assets/photos/prosesi-pernikahan.webp";

// =============================================================================
// SUMBER DATA — dibaca langsung dari poster/flyer resmi yang dikirim pengelola
// Widuri (Juli 2026): "MAKRAB 2026 Menginap", "SIKRAB 2026 Tidak Menginap"
// (Paket 1–2 & Paket 3–4), "Pernikahan", "Paket Kemah A (2H1M)", "Paket Kemah B
// (3H2M)", "Ketentuan Paket Kemah", dan "Outbound". Semua harga, syarat & nomor
// kontak di bawah ini disalin apa adanya dari poster tersebut — tidak ada angka
// karangan. Beberapa catatan penyesuaian editorial dijelaskan inline di bawah.
// =============================================================================

export type FeaturePlan = {
  id: string;
  name: string;
  price: number;
  unit: string;
  minParticipants: number;
  duration?: string;
  features: string[];
};

export type CampingTier = {
  minParticipants: number;
  price: number;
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
  startingPrice: number;
  priceNote: string;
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
      "Sewa lahan camping ground Widuri lengkap dengan aula, dapur, dan penerangan. Harga per orang mengikuti jumlah rombongan — makin besar rombongan, makin hemat per orangnya. Tenda tidak termasuk.",
    image: kemahImage,
    accent: "terracotta",
    startingPrice: 25000,
    priceNote: "mulai Rp 25.000/orang",
    campingPlans: [
      {
        id: "kemah-a",
        name: "Paket A",
        duration: "2 Hari 1 Malam",
        tiers: [
          { minParticipants: 55, price: 25000 },
          { minParticipants: 45, price: 30000 },
          { minParticipants: 30, price: 35000 },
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
          { minParticipants: 55, price: 40000 },
          { minParticipants: 45, price: 45000 },
          { minParticipants: 35, price: 50000 },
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
          "Apabila peserta kurang dari minimal, dikenai biaya tambahan Rp 4.000/orang",
          "Penambahan kegiatan fun games dikenakan biaya Rp 25.000/orang",
          "Penambahan kegiatan outbound dikenakan biaya Rp 35.000/orang",
          "Paket api unggun Rp 110.000",
          "Jika menggunakan jasa catering dari luar Widuri, dikenai biaya tambahan Rp 1.500/porsi",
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
    tagline: "Ice breaking, fun games & susur sungai",
    description:
      "Paket sehari penuh untuk membangun kekompakan rombongan — dari ice breaking, aneka fun games, sampai susur sungai — ditutup dengan snack dan makan siang.",
    image: outbondImage,
    accent: "navy",
    startingPrice: 85000,
    priceNote: "Rp 85.000/peserta",
    plans: [
      {
        id: "outbound-reguler",
        name: "Paket Outbound",
        price: 85000,
        unit: "/peserta",
        minParticipants: 40,
        features: [
          "Ice breaking",
          "Fun games: voli jumbo, bola tampah, piramida air, pipa pancuran",
          "Susur sungai",
          "Snack + makan 1 kali",
        ],
      },
    ],
    terms: [
      {
        items: [
          "Peserta minimal 40 orang",
          "Pesanan dianggap resmi setelah melakukan pembayaran uang muka",
        ],
      },
    ],
    contacts: [{ label: "Kontak Outbound", numbers: ["0817-5417-952 (Toni)"] }],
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
    startingPrice: 30000,
    priceNote: "mulai Rp 30.000/peserta",
    plans: [
      {
        id: "makrab-1",
        name: "Paket 1",
        price: 30000,
        unit: "/peserta",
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
        price: 35000,
        unit: "/peserta",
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
          "Apabila peserta kurang dari minimal, dikenai biaya tambahan Rp 3.000/orang",
          "Penambahan kegiatan fun games/outbound dikenakan biaya Rp 30.000/orang",
          "Susur sungai Rp 10.000/orang",
          "Pesan paket api unggun Rp 120.000",
          "Jika menggunakan jasa catering dari luar, dikenai biaya tambahan Rp 1.500/porsi",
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
    startingPrice: 20000,
    priceNote: "mulai Rp 20.000/peserta",
    plans: [
      {
        id: "sikrab-1",
        name: "Paket 1",
        price: 20000,
        unit: "/peserta",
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
        price: 25000,
        unit: "/peserta",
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
        price: 45000,
        unit: "/peserta",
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
        price: 85000,
        unit: "/peserta",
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
          "Apabila peserta kurang dari minimal, dikenai biaya tambahan Rp 3.000/orang",
          "Penambahan kegiatan fun games/outbound dikenakan biaya Rp 30.000/orang",
          "Penambahan kegiatan susur sungai dikenakan biaya Rp 10.000/orang",
          "Jika menggunakan jasa catering dari luar, dikenai biaya tambahan Rp 1.500/porsi",
          "Pemesanan dianggap resmi setelah pembayaran uang muka 15%",
          "Pelunasan H-2",
        ],
      },
      {
        label: "Ketentuan Paket 3 & 4",
        items: [
          "Peserta mematuhi tata tertib di Widuri",
          "Apabila peserta kurang dari minimal, dikenai biaya tambahan Rp 3.000/orang",
          "Pemesanan tempat dianggap resmi setelah pembayaran uang muka 15%",
          "Jika menggunakan jasa catering dari luar, dikenai biaya tambahan Rp 1.500/porsi",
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
    startingPrice: 3000000,
    priceNote: "mulai Rp 3.000.000",
    plans: [
      {
        id: "wedding-a",
        name: "Paket A",
        price: 3000000,
        unit: "",
        minParticipants: 0,
        features: ["Open space", "Aula", "MCK", "Areal parkir"],
      },
      {
        id: "wedding-b",
        name: "Paket B",
        price: 3500000,
        unit: "",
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
        price: 4000000,
        unit: "",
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
    contacts: [
      {
        label: "Kontak Pernikahan",
        numbers: ["0818-474-737", "0817-5417-952", "0838-6904-1409"],
      },
    ],
  },
];

export const primaryWhatsApp = "628175417952";

export function buildWhatsAppLink(categoryName: string, planName?: string) {
  const subject = planName ? `${categoryName} - ${planName}` : categoryName;
  const text = `Halo Widuri, saya ingin tanya-tanya soal paket ${subject}.`;
  return `https://wa.me/${primaryWhatsApp}?text=${encodeURIComponent(text)}`;
}

export function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}
