import gamelanFoto from "../assets/photos/pentas-gamelan-tradisional.webp";
import capingFoto from "../assets/photos/outbound-topi-caping-kelompok.webp";
import jemparinganFoto from "../assets/photos/jemparingan-panahan-tradisional.webp";
import masakFoto from "../assets/photos/makanan-tradisional-nasi-lauk.webp";

// Sumber data: "Profil Widuri" (PDF resmi dari Pak Toni, halaman "Kegiatan
// Wisata Widuri") yang secara eksplisit mencantumkan poin "Auting/pengenalan
// kearifan lokal: makanan tradisional, belajar gamelan, melukis caping,
// tradisi wiwit" dan "Jemparingan" sebagai kegiatan resmi — plus poster
// "HARGA PAKET OUTBOND/AUTING ANAK SD" (Paket A) yang merinci durasi tiap
// kegiatan (dipakai sebagai referensi "duration" di bawah). Bukan konten
// karangan baru — sudah ada di dua dokumen resmi tersebut, sebelumnya belum
// pernah ditampilkan sebagai section tersendiri di website ini.
//
// Foto: gamelan & jemparingan pakai foto asli yang sudah diverifikasi di
// project ini sebelumnya (lihat activities.ts/gallery.ts). Melukis Caping
// pakai foto kelompok bertopi caping saat outbound (foto asli, konteks
// caping-nya sesuai, meski bukan momen "sedang melukis" persis). Memasak
// Tradisional (lanjutan 13) pakai foto close-up hidangan tradisional asli
// (di-crop dari halaman "Makanan Tradisional" di PDF resmi Profil Widuri,
// sumber sama dengan foto kuliner khas di gallery.ts) — ini foto hasil
// masakannya, bukan foto proses "sedang memasak", tapi lebih pas & lebih
// menggugah selera dibanding foto workshop generik sebelumnya. Kalau Pak
// Toni/pihak Widuri punya foto proses memasak/melukis caping-nya langsung,
// kirim saja, nanti diganti supaya lebih pas lagi.

export const wisataEdukatif = [
  {
    id: 1,
    title: "Belajar Gamelan",
    icon: "🎶",
    duration: "±1 Jam",
    image: gamelanFoto,
    description:
      "Kenalan dengan gamelan Jawa bersama warga Widuri — dari mengenal tiap instrumen sampai mencoba menabuhnya bersama-sama.",
  },
  {
    id: 2,
    title: "Melukis Caping",
    icon: "🎨",
    duration: "±1,5 Jam",
    image: capingFoto,
    description:
      "Menggambar & mewarnai caping (topi anyaman bambu khas petani) sebagai karya yang bisa dibawa pulang sendiri.",
  },
  {
    id: 3,
    title: "Jemparingan",
    icon: "🏹",
    duration: "Fleksibel",
    image: jemparinganFoto,
    description:
      "Mencoba panahan tradisional gaya Mataram — dilakukan sambil duduk bersila, khas dan berbeda dari panahan modern.",
  },
  {
    id: 4,
    title: "Memasak Tradisional",
    icon: "🍲",
    duration: "±1,5 Jam",
    image: masakFoto,
    description:
      "Praktik langsung membuat makanan tradisional khas Turi bersama warga, termasuk sego wiwit yang biasa disajikan dalam kenduri.",
  },
];
