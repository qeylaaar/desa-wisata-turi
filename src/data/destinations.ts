import campingLuas from "../assets/photos/camping-ground-siang-luas.webp";
import embungPanorama from "../assets/photos/embung-kaliaji-panorama-siang.webp";
import trackingSungaiRombongan from "../assets/photos/tracking-sungai-rombongan.webp";
import tariTradisional from "../assets/photos/tari-tradisional-malam.webp";
import kafePerahu from "../assets/photos/kafe-perahu-malam.webp";
import gapuraMalam from "../assets/photos/gapura-embung-malam.webp";

// Catatan: hanya destinasi yang bisa dikonfirmasi dari bio Instagram resmi
// (@wisatadusunturi), Google Maps, atau foto dokumentasi asli yang dimasukkan
// di sini. Rating & jumlah pengunjung sengaja TIDAK dicantumkan karena tidak
// ada data resmi/terverifikasi untuk itu.
//
// Update (foto): setiap foto di bawah sudah dicek ulang satu per satu supaya
// benar-benar menampilkan objek yang disebutkan di judul & deskripsi (foto
// lama sempat salah pasang — misal "Embung Kaliaji" memakai foto tenda
// malam). Lihat README bagian "Update Terbaru" untuk detail perbaikannya.

export const destinations = [
  {
    id: 1,
    title: "Bumi Perkemahan Widuri",
    category: "Adventure",
    location: "Donokerto, Turi, Sleman",
    image: campingLuas,
    description:
      "Area camping utama Widuri, dipakai untuk kemah pramuka, outbound, camping, makrab, hingga acara pernikahan (wedding) outdoor — sesuai info resmi dari akun Instagram pengelola.",
  },

  {
    id: 2,
    title: "Embung Kaliaji",
    category: "Alam",
    location: "Sangurejo, Turi, Sleman",
    image: embungPanorama,
    description:
      "Embung (kolam penampung air) buatan tahun 2012 di dekat Widuri, dengan gazebo dan spot memancing, tanpa biaya masuk.",
  },

  {
    id: 3,
    title: "Gapura Kembar Widuri",
    category: "Alam",
    location: "Tepi Embung Kaliaji, Wisata Dusun Turi",
    image: gapuraMalam,
    description:
      "Dua gapura batu kembar bergaya candi bentar di tepi Embung Kaliaji — spot foto paling ikonik di Widuri, terutama saat malam hari dengan pantulan lampu di air.",
  },

  {
    id: 4,
    title: "Tracking Sungai",
    category: "Adventure",
    location: "Dusun Turi, Sleman",
    image: trackingSungaiRombongan,
    description:
      "Salah satu aktivitas resmi yang ditawarkan Widuri sesuai info pengelola. Detail rute & tingkat kesulitan sebaiknya ditanyakan langsung ke pengelola sebelum berkunjung.",
  },

  {
    id: 5,
    title: "Pentas Seni & Budaya Desa",
    category: "Budaya",
    location: "Wisata Dusun Turi",
    image: tariTradisional,
    description:
      "Dari dokumentasi kegiatan, Widuri pernah menjadi lokasi pentas seni/tari tradisional. Jadwal pentas tidak tetap — konfirmasi ke pengelola untuk cek apakah ada pertunjukan saat kunjunganmu.",
  },

  {
    id: 6,
    title: "Kafe Perahu Widuri",
    category: "Kuliner",
    location: "Wisata Dusun Turi",
    image: kafePerahu,
    description:
      "Kafe dengan konsep unik berbentuk perahu kayu di area Widuri, ditemani lampu hangat dan suasana kolam di malam hari.",
  },
];
