// PENTING — baca sebelum mengubah file ini:
// Testimoni di bawah ini BUKAN karangan. Diambil dari ulasan Google Maps
// asli & terverifikasi untuk 2 listing Widuri (dicek Juli 2026):
//   1. "Wisata Dusun Turi"       — rating 4.8 (107 ulasan)
//   2. "Bumi Perkemahan Widuri"  — rating 4.9 (94 ulasan)
// Semua ulasan aslinya berbahasa Inggris, jadi diterjemahkan ke Bahasa
// Indonesia (diterjemahkan apa adanya, tidak ditambah-tambahi) — ditandai
// jelas di komponennya. Tidak ada nama/foto reviewer yang dicantumkan
// karena data itu memang tidak tersedia lewat pencarian — dari pada
// mengarang nama, testimoni ditampilkan bersumber ke "Google Maps" saja.
// Link tiap ulasan mengarah ke listing aslinya via place_id supaya bisa
// dicek langsung oleh siapapun. Kalau nanti ada ulasan baru/lebih bagus,
// tinggal tambah entry baru di sini dengan format yang sama.

export type Testimonial = {
  id: number;
  quote: string;
  listing: string;
  mapsUrl: string;
};

export type PlaceRating = {
  name: string;
  rating: number;
  count: number;
  mapsUrl: string;
};

// Format URL sengaja pakai skema resmi Google
// (maps/search/?api=1&query=...&query_place_id=...), BUKAN format lama
// (maps/place/?q=place_id:...) — format lama itu penyebab link tidak
// kebuka dengan benar di HP (gagal serah-terima ke app Google Maps di
// Android/iOS). Format ini yang didokumentasikan resmi oleh Google dan
// teruji jalan di browser desktop, browser HP, maupun app Google Maps.
const WISATA_DUSUN_TURI_URL =
  "https://www.google.com/maps/search/?api=1&query=Wisata+Dusun+Turi&query_place_id=ChIJN6a-BMtfei4RuiK9JopUYsA";
const BUMI_PERKEMAHAN_WIDURI_URL =
  "https://www.google.com/maps/search/?api=1&query=Bumi+Perkemahan+Widuri&query_place_id=ChIJYY4NAQBfei4Rq3nXVrPOy9k";

export const placeRatings: PlaceRating[] = [
  {
    name: "Wisata Dusun Turi",
    rating: 4.8,
    count: 107,
    mapsUrl: WISATA_DUSUN_TURI_URL,
  },
  {
    name: "Bumi Perkemahan Widuri",
    rating: 4.9,
    count: 94,
    mapsUrl: BUMI_PERKEMAHAN_WIDURI_URL,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "Sambutannya sangat hangat, makanannya enak, permainannya seru, pemandangannya bagus.",
    listing: "Wisata Dusun Turi",
    mapsUrl: WISATA_DUSUN_TURI_URL,
  },
  {
    id: 2,
    quote: "Tempat terbaik untuk acara pernikahan.",
    listing: "Wisata Dusun Turi",
    mapsUrl: WISATA_DUSUN_TURI_URL,
  },
  {
    id: 3,
    quote:
      "Tempat yang bagus sekali untuk acara makrab, semua orang di sana sangat membantu dan baik, sigap menangani situasi apa pun. Saya diberi tahu oleh salah satu pemuda di sana bahwa tempat ini mereka bangun bersama — sebenarnya tanah desa, tapi mereka berhasil memanfaatkannya jadi sangat berguna. Suasananya sangat bagus, harganya terjangkau, harga makanannya juga tidak semahal tempat lain.",
    listing: "Wisata Dusun Turi",
    mapsUrl: WISATA_DUSUN_TURI_URL,
  },
  {
    id: 4,
    quote:
      "Bisa jadi pilihan bagus untuk camping. Semua staf sangat ramah dan membantu, dan fasilitas yang ditawarkan cukup lengkap.",
    listing: "Bumi Perkemahan Widuri",
    mapsUrl: BUMI_PERKEMAHAN_WIDURI_URL,
  },
  {
    id: 5,
    quote:
      "Pengalaman camping semalam di sini benar-benar memikat. Lokasinya luas, ada dua area outbound, tapi hanya yang di selatan yang cocok untuk camping. Direkomendasikan untuk grup pribadi. Kamar mandinya banyak, pendoponya cukup besar untuk memasak bersama kalau hujan. Sound system disediakan oleh Widuri, tapi perlu pengaturan lebih dulu.",
    listing: "Bumi Perkemahan Widuri",
    mapsUrl: BUMI_PERKEMAHAN_WIDURI_URL,
  },
  {
    id: 6,
    quote:
      "Beberapa waktu lalu, saya dan teman sekelas dari kelas 10 SMK BOPKRI 1 Yogyakarta berkesempatan berkemah 3 hari di Widuri, dan itu pengalaman yang tak terlupakan! Lokasinya sangat indah, dikelilingi pepohonan hijau dan udara segar. Area campingnya luas, jadi kami bisa bebas mendirikan tenda tanpa merasa sempit.",
    listing: "Bumi Perkemahan Widuri",
    mapsUrl: BUMI_PERKEMAHAN_WIDURI_URL,
  },
];
