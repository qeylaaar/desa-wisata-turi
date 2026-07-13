import campingGround from "../assets/photos/camping-ground-siang.webp";
import spotFotoGapura from "../assets/photos/spot-foto-gapura-bunga.webp";
import pentasSeni from "../assets/photos/pentas-seni-tradisional.webp";
import kafePerahu from "../assets/photos/kafe-perahu-malam.webp";
import trackingSungaiRombongan from "../assets/photos/tracking-sungai-rombongan.webp";

// Catatan: hanya destinasi yang bisa dikonfirmasi dari bio Instagram resmi
// (@wisatadusunturi), Google Maps, atau foto dokumentasi asli yang dimasukkan
// di sini. Rating & jumlah pengunjung sengaja TIDAK dicantumkan karena tidak
// ada data resmi/terverifikasi untuk itu.

export const destinations = [
  {
    id: 1,
    title: "Bumi Perkemahan Widuri",
    category: "Adventure",
    location: "Donokerto, Turi, Sleman",
    image: campingGround,
    description:
      "Area camping utama Widuri, dipakai untuk kemah pramuka, outbound, camping, makrab, hingga acara pernikahan (wedding) outdoor — sesuai info resmi dari akun Instagram pengelola.",
  },

  {
    id: 2,
    title: "Embung Kaliaji",
    category: "Alam",
    location: "Sangurejo, Turi, Sleman",
    image: spotFotoGapura,
    description:
      "Embung (kolam penampung air) buatan tahun 2012 di dekat Widuri, dengan gazebo dan spot memancing, tanpa biaya masuk.",
  },

  {
    id: 3,
    title: "Tracking Sungai",
    category: "Adventure",
    location: "Dusun Turi, Sleman",
    image: trackingSungaiRombongan,
    description:
      "Salah satu aktivitas resmi yang ditawarkan Widuri sesuai info pengelola. Detail rute & tingkat kesulitan sebaiknya ditanyakan langsung ke pengelola sebelum berkunjung.",
  },

  {
    id: 4,
    title: "Pentas Seni & Budaya Desa",
    category: "Budaya",
    location: "Wisata Dusun Turi",
    image: pentasSeni,
    description:
      "Dari dokumentasi kegiatan, Widuri pernah menjadi lokasi pentas seni/tari tradisional. Jadwal pentas tidak tetap — konfirmasi ke pengelola untuk cek apakah ada pertunjukan saat kunjunganmu.",
  },

  {
    id: 5,
    title: "Kafe Perahu Widuri",
    category: "Kuliner",
    location: "Wisata Dusun Turi",
    image: kafePerahu,
    description:
      "Kafe dengan konsep unik berbentuk perahu kayu di area Widuri, ditemani lampu hangat dan suasana kolam di malam hari.",
  },
];
