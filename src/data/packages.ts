import campingGround from "../assets/photos/camping-ground-siang.webp";
import apiUnggun from "../assets/photos/api-unggun-kebersamaan.webp";
import prosesiPernikahan from "../assets/photos/prosesi-pernikahan.webp";

// Widuri tidak mempublikasikan rate card / harga paket secara resmi di
// manapun (sudah dicek: tidak ada di Instagram, Google Maps, maupun
// platform tiket online). Karena itu field harga sengaja diarahkan ke
// WhatsApp, bukan angka Rupiah karangan.

export const packages = [
  {
    id: 1,
    title: "Camping & Kemah Pramuka",
    duration: "1 Hari - 1 Malam",
    people: "Perorangan / Rombongan",
    image: campingGround,
    features: [
      "Lahan camping ground luas",
      "Bisa bawa tenda sendiri atau sewa",
      "Cocok untuk kemah pramuka sekolah",
    ],
  },

  {
    id: 2,
    title: "Outbound & Makrab",
    duration: "Sesuai Kebutuhan Acara",
    people: "Kelompok / Organisasi",
    image: apiUnggun,
    features: [
      "Area terbuka untuk games & team building",
      "Suasana api unggun malam hari",
      "Cocok untuk malam keakraban (makrab)",
    ],
  },

  {
    id: 3,
    title: "Acara & Wedding",
    duration: "Sesuai Kebutuhan Acara",
    people: "Sesuai Kapasitas Acara",
    image: prosesiPernikahan,
    features: [
      "Sudah pernah dipakai untuk resepsi & prosesi pernikahan",
      "Area terbuka tepi embung dengan latar alam",
      "Cocok juga untuk pentas seni/budaya",
    ],
  },
];
