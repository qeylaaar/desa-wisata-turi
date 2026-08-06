// Semua jawaban di bawah ini diambil dari data yang SUDAH diverifikasi
// sebelumnya di project ini (poster resmi paket & ketentuan dari pengelola,
// serta info jam buka dari Google Maps) — bukan jawaban karangan baru.
// Kalau nanti nambah FAQ baru, pastikan jawabannya juga bersumber jelas.

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "Apakah tenda disediakan untuk Paket Kemah?",
    answer:
      "Tidak. Paket Kemah A (2 Hari 1 Malam) maupun Paket B (3 Hari 2 Malam) tidak termasuk tenda — peserta perlu membawa tenda sendiri atau menyewa dari pihak lain. Fasilitas yang disediakan Widuri meliputi camping ground, aula/pendopo, dapur, MCK, listrik, dan keamanan.",
  },
  {
    question: "Apa bedanya Makrab dan Sikrab?",
    answer:
      "Makrab (Malam Keakraban) adalah paket menginap semalam, sedangkan Sikrab (Siang Keakraban) adalah versi tanpa menginap yang berlangsung sekitar 8 jam di siang hari. Keduanya cocok untuk acara organisasi, kampus, atau sekolah — tinggal disesuaikan apakah acaramu perlu bermalam atau tidak.",
  },
  {
    question: "Boleh tidak bawa catering/makanan dari luar?",
    answer:
      "Boleh. Kalau menggunakan jasa catering dari luar Widuri, akan dikenakan biaya tambahan per porsi sesuai ketentuan resmi yang berlaku untuk paket Makrab, Sikrab, dan Kemah. Rinciannya bisa ditanyakan langsung ke pengelola lewat WhatsApp.",
  },
  {
    question: "Bagaimana kalau jumlah peserta kurang dari minimal paket?",
    answer:
      "Setiap paket punya jumlah peserta minimal masing-masing. Kalau peserta kurang dari minimal, akan dikenakan biaya tambahan per orang untuk menutup selisihnya sesuai ketentuan tiap paket.",
  },
  {
    question: "Widuri buka jam berapa?",
    answer:
      "Widuri buka 24 jam setiap hari. Meski begitu, untuk reservasi camping, kemah, atau acara berkelompok, tetap disarankan konfirmasi jadwal lewat WhatsApp terlebih dahulu supaya lokasi & fasilitas sudah siap saat kamu datang.",
  },
  {
    question: "Bagaimana cara reservasi atau booking?",
    answer:
      "Hubungi kontak WhatsApp yang tersedia di setiap kategori paket (lihat section Paket di atas). Pemesanan baru dianggap resmi setelah uang muka (DP) dibayarkan — umumnya 15% dari total biaya, dengan pelunasan H-2 atau H-1 tergantung jenis paketnya.",
  },
];
