import campingGround from "../assets/photos/camping-ground-siang.webp";
import trackingSungai from "../assets/photos/tracking-sungai-rombongan.webp";
import malamKebersamaan from "../assets/photos/malam-kebersamaan-peserta.webp";
import apiUnggunKemah from "../assets/photos/api-unggun-kemah-pramuka.webp";
import kafePerahu from "../assets/photos/kafe-perahu-malam.webp";
import tariTradisional from "../assets/photos/tari-tradisional-malam.webp";

// Daftar aktivitas ini disusun berdasarkan info resmi dari bio Instagram
// @wisatadusunturi ("Kemah Pramuka - Outbound - Weeding - Camping - Makrab -
// Tracking Sungai - dll") ditambah dokumentasi foto asli yang tersedia.
// Durasi/level bersifat estimasi umum karena Widuri tidak mempublikasikan
// rate card baku — selalu konfirmasi detail ke pengelola via WhatsApp.

export const activities = [
  {
    id: 1,
    title: "Camping",
    duration: "1 Malam",
    level: "Semua Usia",
    icon: "🏕️",
    image: campingGround,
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
    image: malamKebersamaan,
    description:
      "Kegiatan outbound untuk sekolah, kampus, maupun perusahaan — cocok untuk membangun kekompakan tim.",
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
    image: tariTradisional,
    description:
      "Sesekali ada pentas tari/seni tradisional di area panggung terbuka Widuri. Jadwal tidak tetap, konfirmasi ke pengelola.",
  },
];
