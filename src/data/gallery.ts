import embungPanorama from "../assets/photos/embung-kaliaji-panorama-siang.webp";
import gapuraMalam from "../assets/photos/gapura-embung-malam.webp";
import gapuraBunga from "../assets/photos/gapura-bunga-embung.webp";
import keluargaSpotFoto from "../assets/photos/keluarga-spot-foto-gapura.webp";
import dekorasiPernikahan from "../assets/photos/dekorasi-pernikahan-gapura.webp";
import prosesiPernikahan from "../assets/photos/prosesi-pernikahan.webp";
import trackingSungaiRombongan from "../assets/photos/tracking-sungai-rombongan.webp";
import susurSungai from "../assets/photos/susur-sungai-bersama.webp";
import rombonganSusurSungai from "../assets/photos/rombongan-susur-sungai.webp";
import tubingAirTerjun from "../assets/photos/tubing-air-terjun-mini.webp";
import campingSiangLuas from "../assets/photos/camping-ground-siang-luas.webp";
import campingMalamTenda from "../assets/photos/camping-malam-tenda-kuning.webp";
import campingMalamKebersamaan from "../assets/photos/camping-malam-kebersamaan.webp";
import campingMalamObor from "../assets/photos/camping-malam-obor-gapura.webp";
import panggungTangga from "../assets/photos/panggung-tangga-siang.webp";
import papanCampingClose from "../assets/photos/papan-camping-ground-close.webp";
import papanCampingPohon from "../assets/photos/papan-camping-ground-pohon.webp";
import papanFasilitasEmbung from "../assets/photos/papan-fasilitas-embung-kaliaji.webp";
import tamanMalamLampion from "../assets/photos/taman-malam-lampion.webp";
import malamKebersamaan from "../assets/photos/malam-kebersamaan-peserta.webp";
import apiUnggunKemah from "../assets/photos/api-unggun-kemah-pramuka.webp";
import angklung from "../assets/photos/pentas-musik-angklung.webp";
import tariTradisional from "../assets/photos/tari-tradisional-malam.webp";
import tariLorong from "../assets/photos/tari-tradisional-lorong-malam.webp";
import pertukaranBudaya from "../assets/photos/program-pertukaran-budaya.webp";
import senamPagi from "../assets/photos/senam-pagi-lapangan.webp";
import kafePerahu from "../assets/photos/kafe-perahu-malam.webp";

// Update: seluruh foto & judul di galeri ini sudah dicek ulang satu per satu
// (dibandingkan langsung dengan isi fotonya, bukan cuma nama file) supaya
// judul benar-benar menggambarkan apa yang tampak di foto. Sebelumnya ada
// beberapa pasangan yang salah total (misal "Embung Kaliaji" memakai foto
// papan nama, "Spot Foto Gapura Bunga" memakai foto tenda malam, dst) —
// lihat README bagian "Update Terbaru" untuk daftar lengkap perbaikannya.

export const galleryCategories = [
  "Semua",
  "Alam",
  "Camping",
  "Kuliner",
  "Budaya",
];

export const gallery = [
  {
    id: 1,
    title: "Embung Kaliaji di Siang Hari",
    category: "Alam",
    image: embungPanorama,
  },
  {
    id: 2,
    title: "Gapura Kembar & Embung di Malam Hari",
    category: "Alam",
    image: gapuraMalam,
  },
  {
    id: 3,
    title: "Spot Foto Gapura Bunga",
    category: "Alam",
    image: gapuraBunga,
  },
  {
    id: 4,
    title: "Keluarga di Spot Foto Gapura",
    category: "Alam",
    image: keluargaSpotFoto,
  },
  {
    id: 5,
    title: "Keseruan Tracking Sungai",
    category: "Alam",
    image: trackingSungaiRombongan,
  },
  {
    id: 6,
    title: "Susur Sungai Bersama",
    category: "Alam",
    image: susurSungai,
  },
  {
    id: 7,
    title: "Rombongan Pelajar Susur Sungai",
    category: "Alam",
    image: rombonganSusurSungai,
  },
  {
    id: 8,
    title: "Tubing di Air Terjun Mini",
    category: "Alam",
    image: tubingAirTerjun,
  },
  {
    id: 9,
    title: "Papan Fasilitas Embung Kaliaji",
    category: "Alam",
    image: papanFasilitasEmbung,
  },
  {
    id: 10,
    title: "Camping Ground di Siang Hari",
    category: "Camping",
    image: campingSiangLuas,
  },
  {
    id: 11,
    title: "Deretan Tenda Kuning di Malam Hari",
    category: "Camping",
    image: campingMalamTenda,
  },
  {
    id: 12,
    title: "Kebersamaan Malam di Camping Ground",
    category: "Camping",
    image: campingMalamKebersamaan,
  },
  {
    id: 13,
    title: "Camping Ground Beralaskan Obor Malam",
    category: "Camping",
    image: campingMalamObor,
  },
  {
    id: 14,
    title: "Suasana Taman di Malam Hari",
    category: "Camping",
    image: tamanMalamLampion,
  },
  {
    id: 15,
    title: "Malam Kebersamaan Peserta",
    category: "Camping",
    image: malamKebersamaan,
  },
  {
    id: 16,
    title: "Api Unggun Kemah Pramuka",
    category: "Camping",
    image: apiUnggunKemah,
  },
  {
    id: 17,
    title: "Aktivitas Pagi di Lapangan",
    category: "Camping",
    image: senamPagi,
  },
  {
    id: 18,
    title: "Gerbang Widuri Camping Ground",
    category: "Camping",
    image: papanCampingClose,
  },
  {
    id: 19,
    title: "Papan Nama Widuri Camping Ground",
    category: "Camping",
    image: papanCampingPohon,
  },
  {
    id: 20,
    title: "Persiapan Acara di Panggung Taman",
    category: "Budaya",
    image: panggungTangga,
  },
  {
    id: 21,
    title: "Pentas Musik Angklung",
    category: "Budaya",
    image: angklung,
  },
  {
    id: 22,
    title: "Tari Tradisional saat Malam Budaya",
    category: "Budaya",
    image: tariTradisional,
  },
  {
    id: 23,
    title: "Tari Tradisional di Lorong Taman",
    category: "Budaya",
    image: tariLorong,
  },
  {
    id: 24,
    title: "Program Pertukaran Budaya",
    category: "Budaya",
    image: pertukaranBudaya,
  },
  {
    id: 25,
    title: "Dekorasi Pernikahan Tepi Embung",
    category: "Budaya",
    image: dekorasiPernikahan,
  },
  {
    id: 26,
    title: "Prosesi Pernikahan di Widuri",
    category: "Budaya",
    image: prosesiPernikahan,
  },
  {
    id: 27,
    title: "Kafe Perahu di Malam Hari",
    category: "Kuliner",
    image: kafePerahu,
  },
];
