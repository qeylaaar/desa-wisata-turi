import campingMalam from "../assets/photos/camping-malam-tenda-kuning.webp";
import trackingSungai from "../assets/photos/tracking-sungai-rombongan.webp";
import rombonganSusurSungai from "../assets/photos/rombongan-susur-sungai.webp";
import apiUnggunKemah from "../assets/photos/api-unggun-kemah-pramuka.webp";
import kafePerahu from "../assets/photos/kafe-perahu-malam.webp";
import pertukaranBudaya from "../assets/photos/program-pertukaran-budaya.webp";

// Daftar aktivitas ini disusun berdasarkan info resmi dari bio Instagram
// @wisatadusunturi ("Kemah Pramuka - Outbound - Weeding - Camping - Makrab -
// Tracking Sungai - dll") ditambah dokumentasi foto asli yang tersedia.
// Durasi/level bersifat estimasi umum karena Widuri tidak mempublikasikan
// rate card baku — selalu konfirmasi detail ke pengelola via WhatsApp.
//
// Update (foto): foto tiap kartu sudah dicek ulang agar sesuai judul —
// sebelumnya beberapa kartu memakai foto yang salah (misal "Camping" memakai
// foto taman malam, bukan foto tenda).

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
    title: "Tracking Sungai",
    duration: "Fleksibel",
    level: "Perlu Fisik Cukup",
    icon: "🥾",
    image: trackingSungai,
    description:
      "Susur sungai di sekitar Dusun Turi — salah satu aktivitas andalan Widuri. Tanyakan rute & estimasi waktu ke pengelola sebelum berangkat.",
  },

  {
    id: 3,
    title: "Outbound",
    duration: "Sesuai Paket",
    level: "Kelompok",
    icon: "🤝",
    image: rombonganSusurSungai,
    description:
      "Kegiatan outbound untuk sekolah, kampus, maupun perusahaan — ice breaking, fun games, dan susur sungai bersama untuk membangun kekompakan tim.",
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
      "Bersantai di Kafe Perahu Widuri, kafe unik berbentuk perahu kayu, terutama nyaman dikunjungi saat malam hari.",
  },

  {
    id: 6,
    title: "Pentas Seni & Budaya",
    duration: "Sesuai Jadwal",
    level: "Semua Usia",
    icon: "🎭",
    image: pertukaranBudaya,
    description:
      "Sesekali ada pentas tari/seni tradisional maupun program pertukaran budaya di area terbuka Widuri. Jadwal tidak tetap, konfirmasi ke pengelola.",
  },
];
