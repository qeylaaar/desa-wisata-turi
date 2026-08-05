import campingMalam from "../assets/photos/camping-malam-tenda-kuning.webp";
import trackingSungai from "../assets/photos/tracking-sungai-rombongan.webp";
import outboundLingkaran from "../assets/photos/outbound-lingkaran-kekompakan.webp";
import apiUnggunKemah from "../assets/photos/api-unggun-kemah-pramuka.webp";
import kafePerahu from "../assets/photos/kafe-perahu-malam.webp";
import tariFestivalGapura from "../assets/photos/tari-festival-gapura-siang.webp";

// Daftar aktivitas ini disusun berdasarkan info resmi dari bio Instagram
// @wisatadusunturi ("Kemah Pramuka - Outbound - Weeding - Camping - Makrab -
// Tracking Sungai - dll") ditambah dokumentasi foto asli yang tersedia.
// Durasi/level bersifat estimasi umum karena Widuri tidak mempublikasikan
// rate card baku — selalu konfirmasi detail ke pengelola via WhatsApp.
//
// Update Juli 2026 (revisi): Jemparingan & Wahana Kereta Wisata sempat
// ditambahkan sebagai aktivitas terpisah, lalu dihapus lagi atas permintaan
// pengelola karena sudah tercakup dalam poin-poin aktivitas lain di situs
// ini. Foto keduanya masih ada di Galeri. (Jemparingan sekarang tampil lagi,
// sebagai bagian dari section baru "Wisata Edukatif" — lihat wisataEdukatif.ts.)
//
// Update Juli 2026 (lanjutan 11): "Tracking Sungai" diperluas jadi "Tracking
// Sungai & Sawah" — sumbernya "Profil Widuri" (PDF resmi) yang mencantumkan
// tracking Widuri mencakup "dusun, embung, sawah, kebun, sungai sempor"
// sekaligus, bukan cuma sungai. Foto tetap pakai foto sungai yang sudah ada
// (rute sawah/embung/kebun-nya jadi satu rangkaian tracking yang sama, belum
// ada foto spesifik momen di area sawahnya — kalau ada, kirim saja untuk
// dipasang terpisah). Deskripsi "Wisata Kuliner" diperkaya sebutan menu khas
// (opor bebek Bu Suyud, dll) — sumber sama, halaman "Makanan Tradisional".
//
// Update Juli 2026 (lanjutan 12): deskripsi "Outbound" nyebut "pipa pancuran"
// eksplisit — sekarang ada foto aslinya (kamu kirim langsung), lihat gallery.ts.

export const activities = [
  {
    id: 1,
    title: "Camping",
    duration: "1 Malam",
    level: "Semua Usia",
    icon: "🏕️",
    image: campingMalam,
    description:
      "Menginap di area camping ground Widuri dengan tenda sendiri atau sewa, di alam terbuka kaki Gunung Merapi.",
  },

  {
    id: 2,
    title: "Tracking Sungai & Sawah",
    duration: "Fleksibel",
    level: "Perlu Fisik Cukup",
    icon: "🥾",
    image: trackingSungai,
    description:
      "Susur sungai, sawah, embung, hingga kebun di sekitar Dusun Turi — salah satu aktivitas andalan Widuri. Tanyakan rute & estimasi waktu ke pengelola sebelum berangkat.",
  },

  {
    id: 3,
    title: "Outbound",
    duration: "Sesuai Paket",
    level: "Kelompok",
    icon: "🤝",
    image: outboundLingkaran,
    description:
      "Kegiatan outbound untuk sekolah, kampus, maupun perusahaan — ice breaking, fun games seperti pipa pancuran, dan susur sungai bersama untuk membangun kekompakan tim.",
  },

  {
    id: 4,
    title: "Kemah Pramuka & Makrab",
    duration: "1-2 Hari",
    level: "Kelompok",
    icon: "⛺",
    image: apiUnggunKemah,
    description:
      "Widuri kerap digunakan untuk kemah pramuka sekolah maupun malam keakraban (makrab) organisasi/kampus.",
  },

  {
    id: 5,
    title: "Wisata Kuliner",
    duration: "Fleksibel",
    level: "Santai",
    icon: "🍜",
    image: kafePerahu,
    description:
      "Bersantai di Kafe Perahu Widuri, sambil mencicipi kuliner khas sekitar Turi — opor bebek Bu Suyud, gudangan, sego wiwit, hingga pecel.",
  },

  {
    id: 6,
    title: "Pentas Seni & Budaya",
    duration: "Sesuai Jadwal",
    level: "Semua Usia",
    icon: "🎭",
    image: tariFestivalGapura,
    description:
      "Widuri pernah menjadi lokasi Widuri Art Festival (Music, Dance & Collective Art Exhibition) di area gapura kembar. Jadwal tidak tetap, konfirmasi ke pengelola.",
  },
];
