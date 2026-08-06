# Widuri — Website Wisata Dusun Turi

Website resmi untuk **Widuri (Wisata Dusun Turi)**, destinasi wisata alam di kaki Gunung Merapi, Kapanewon Turi, Kabupaten Sleman, Daerah Istimewa Yogyakarta. Dibangun dengan React + TypeScript + Tailwind CSS v4 (Vite).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

Perintah lain:

```bash
npm run build    # build production ke folder dist/
npm run preview  # preview hasil build
npm run lint     # cek kualitas kode
```

## Struktur Konten

Semua **teks & data** website ada di `src/data/`, jadi untuk mengubah isi konten **tidak perlu sentuh kode komponen**:

| File | Isi |
|---|---|
| `src/data/destinations.ts` | Daftar destinasi (Bumi Perkemahan Widuri, Embung Kaliaji, dst) |
| `src/data/activities.ts` | Daftar aktivitas (tracking, camping, workshop, dll) |
| `src/data/wisataEdukatif.ts` | Kegiatan wisata edukatif (gamelan, melukis caping, jemparingan, memasak tradisional) |
| `src/data/eventPackages.ts` | **Paket & harga resmi** (Kemah, Outbound, Makrab, Sikrab, Pernikahan) + syarat/ketentuan + kontak per kategori |
| `src/data/gallery.ts` | Foto galeri + kategori |
| `src/data/testimonials.ts` | Testimoni pengunjung (ulasan asli Google Maps) |
| `src/data/faq.ts` | Pertanyaan & jawaban FAQ (semua bersumber dari data yang sudah diverifikasi) |

Komponen tampilan ada di `src/components/`, satu file per section (Hero, Navbar, Footer, dll), dirangkai di `src/App.tsx`.

## 🔎 Catatan Akurasi Data (penting, baca ini)

Website ini dibangun berdasar **studi literatur terbatas** (Google Maps, bio Instagram resmi [@wisatadusunturi](https://www.instagram.com/wisatadusunturi/), dan foto dokumentasi asli) — bukan wawancara langsung dengan pengelola. Supaya tidak menyesatkan pengunjung, berikut status tiap bagian:

**✅ Terverifikasi** (ada sumber jelas):
- Nama, lokasi (Donokerto, Kapanewon Turi, Sleman), kontak WhatsApp +62 817-5417-952 (Pak Toni) & Instagram — dikonfirmasi langsung dari bio Instagram resmi.
- Daftar aktivitas inti (Camping, Tracking Sungai, Outbound, Kemah Pramuka, Makrab, Wedding) — sama seperti tertulis di bio Instagram resmi.
- Embung Kaliaji: lokasi, dibangun 2012, gratis — dari beberapa artikel wisata independen.
- Foto di Hero/Galeri/Destinasi/Aktivitas — asli dari kamu, bukan stok. **(Update Juli 2026)** Setiap foto sudah dicek ulang satu per satu secara visual (bukan cuma percaya nama filenya) supaya judul & isi foto benar-benar cocok — lihat bagian "Update Terbaru" untuk daftar perbaikannya.
- **(Baru, Juli 2026) Semua harga & paket di section "Paket"** — Kemah (Paket A/B), Outbound, Makrab, Sikrab, dan Pernikahan (Paket A/B/C), lengkap dengan syarat/ketentuan dan nomor kontak per kategori — disalin langsung dari poster/flyer resmi yang dikirim pengelola Widuri. Lihat `src/data/eventPackages.ts` untuk detail & catatan sumbernya.
- **(Baru, Juli 2026 lanjutan 11) Section "Wisata Edukatif" (gamelan, melukis caping, jemparingan, memasak tradisional), perluasan "Tracking Sungai & Sawah", dan menu kuliner khas (opor bebek Bu Suyud, gudangan, sego wiwit, pecel)** — semuanya bersumber dari `Profil_Widuri.pdf` (PDF resmi dari Pak Tony) dan poster "HARGA PAKET OUTBOND/AUTING ANAK SD". Lihat bagian "Update Terbaru" untuk detail lengkap & sumber tiap poin.

**⚠️ Sengaja dihapus/tidak dicantumkan** karena tidak ketemu sumber valid, supaya website ini tidak menyebarkan info yang salah:
- ~~Rating bintang & jumlah pengunjung per destinasi~~ — sebelumnya sempat saya isi angka contoh (mis. "4.8", "5.000+ pengunjung"), ini **salah** karena dikarang, sudah saya hapus total dari `destinations.ts`. *(Catatan Juli 2026: setelah dicek ulang lewat Google Maps, rating asli Widuri ternyata memang 4.8–4.9 — kebetulan mirip angka karangan dulu, tapi itu tetap salah dilakukan saat itu karena belum ada sumbernya. Sekarang rating 4.8/4.9 yang tampil di section Testimoni sudah 100% bersumber dari Google Maps asli, bukan kebetulan yang sama lagi.)*
- ~~"Sunrise Kaki Merapi" & "Kebun Salak Sleman"~~ sebagai destinasi — dihapus dari `destinations.ts` karena tidak ada satupun sumber yang mengonfirmasi Widuri sendiri mengelola/menawarkan ini secara spesifik (Sleman memang daerah salak, tapi itu tidak sama dengan "Widuri punya kebun salak").
- ~~Harga paket (Rp250.000, dll) & "Adventure Village"/"Culture Experience"~~ di `packages.ts` — angka dan nama ini peninggalan file awal project, tidak ada di manapun secara online. Sempat diganti jadi 3 kategori layanan tanpa harga dengan tombol "Tanya via WhatsApp". **(Update Juli 2026: sudah tidak berlaku)** — kamu mengirimkan poster harga resmi, jadi `packages.ts` sudah diganti total menjadi `eventPackages.ts` berisi harga & paket sungguhan. Lihat bagian "Update Terbaru" di bawah.
- ~~Statistik "15+ Destinasi, 25.000+ Pengunjung, 40+ UMKM, 12 Event/Tahun"~~ di `Stats.tsx` — juga peninggalan file awal, tidak bersumber. Diganti jadi fakta yang benar-benar bisa dipertanggungjawabkan (jumlah aktivitas, lokasi, gratis masuk Embung, tahun dibangun).
- ~~Testimoni~~ — sebelumnya saya sempat isi 4 testimoni **karangan** (nama, foto, kutipan fiktif), lalu dihapus total dan diganti ajakan jujur "belum ada ulasan, jadilah yang pertama". **(Update Juli 2026: sudah tidak kosong lagi)** — sekarang berisi 6 kutipan ulasan asli dari Google Maps (lihat bagian "Update Terbaru" di atas untuk detail & keterbatasannya).
- ~~"Workshop Batik" & "Jeep Adventure"~~ di `activities.ts` — tidak ada di bio resmi maupun sumber manapun, kemungkinan konten generik dari template awal. Sudah diganti aktivitas yang benar-benar tercantum di bio resmi.

**❓ Masih perlu konfirmasi dari kamu / pengelola** (saya tidak punya cara memverifikasi ini dari internet):
- ~~Harga & rate card tiap layanan~~ — **sudah beres per Juli 2026**, lihat `eventPackages.ts`.
- Jam operasional pasti.
- Apakah "Sunrise Kaki Merapi" dan "Kebun Salak" sebenarnya memang bagian dari penawaran Widuri (kalau iya, kasih tahu saya / kasih fotonya, saya pasang lagi dengan benar).
- ~~Tracking Sungai masih pakai foto stok~~ — sudah diganti foto asli kegiatan susur sungai.
- **(Baru) Ketentuan Paket Kemah** — poster "Ketentuan" (umum, berlaku per 1 Januari 2026) dan poster "Paket A (2H1M)" mencantumkan angka syarat yang sedikit berbeda (biaya kekurangan peserta Rp 3.000 vs Rp 4.000/orang, biaya fun games/outbound digabung Rp 30.000 vs dipisah Rp 25.000 + Rp 35.000, dll). Karena poster umum jelas mencantumkan tanggal berlaku terbaru, situs ini menampilkan **poster umum** sebagai syarat resmi untuk Paket A & B. Tolong konfirmasi ke pengelola apakah ini benar, atau apakah Paket A punya syarat tersendiri yang masih berlaku.
- **(Baru) Nomor 0813-2843-6602** — di poster tertulis "0813 2843, 6602" (ada koma di tengah). Saya asumsikan ini satu nomor yang terpisah tanda baca (bukan dua nomor terpisah, karena "2843" dan "6602" saja bukan nomor telepon yang valid). Mohon dicek ulang ke pengelola sebelum go-live.
- **(Baru) Nomor kontak khusus Pernikahan** (0818-474-737 & 0838-6904-1409) — hanya muncul di poster Pernikahan, saya tampilkan sebagai kontak khusus paket tersebut. Kalau ternyata nomor ini juga bisa dipakai untuk kategori lain (atau sebaliknya), kabari saya.
- **(Baru, lanjutan 11-13) Foto untuk Melukis Caping & Tracking Sawah** — teksnya sudah bersumber jelas dari `Profil_Widuri.pdf`, tapi foto yang dipasang adalah foto asli **paling relevan yang sudah tersedia**, bukan foto yang benar-benar menangkap momen spesifik kegiatan tersebut (Melukis Caping pakai foto outbound umum; Tracking Sawah masih pakai foto Tracking Sungai, belum ada foto terpisah). *(Memasak Tradisional sudah diganti ke foto close-up hidangan tradisional asli per lanjutan 13 — lebih pas dari sebelumnya, meski masih foto hasil masakan, bukan foto prosesnya.)* Kalau ada foto yang lebih pas untuk salah satu/semuanya, kirim saja, nanti langsung disesuaikan.

## ⚠️ Lainnya yang Perlu Diperbarui Sebelum Go-Live

1. **Testimoni asli** — kumpulkan review sungguhan (screenshot chat, komentar IG, Google review — dengan izin) lalu isi `testimonials.ts` mengikuti format yang sudah dicontohkan di komentar file tersebut.
2. **Kontak** — nomor & Instagram sudah dari sumber resmi, tapi tetap disarankan dikonfirmasi ulang langsung ke pengelola sebelum go-live, karena info di internet bisa saja berubah/salah update.
3. **Domain/hosting** — `og:image` sudah memakai foto asli (`/og-image.jpg`) dan otomatis mengikuti domain saat di-deploy.

## Rekomendasi Deploy

Project ini adalah static site (Vite build), bisa langsung di-deploy gratis ke **Vercel**, **Netlify**, atau **Cloudflare Pages** — cukup hubungkan repo, build command `npm run build`, output directory `dist`.

## Update Terbaru

### Juli 2026 (lanjutan 13) — Ganti Foto Kartu "Memasak Tradisional"

Kamu minta foto di kartu "Memasak Tradisional" (section Wisata Edukatif) diganti pakai foto makanan yang sudah ada. Diganti dari foto "Workshop Budaya Tradisional" (generik) ke foto close-up hidangan tradisional asli — di-crop dari halaman "Makanan Tradisional" di `Profil_Widuri.pdf` (sumber yang sama dengan foto kuliner khas di Galeri, cuma beda bagian yang di-crop: kali ini fokus 1 hidangan dari kolase yang sama). File baru: `makanan-tradisional-nasi-lauk.webp`.

Catatan jujur: ini foto hidangan jadi (hasil masakan), bukan foto proses "sedang memasak" — tapi jauh lebih menggugah selera & lebih relevan dibanding foto workshop generik sebelumnya. Kalau ada foto proses memasaknya langsung (warga sedang menyiapkan/memasak), tetap lebih pas untuk dipasang di sini.

### Agustus 2026 — Semua Nominal Harga Dihapus dari Website

Atas permintaan penyusun, **seluruh nominal harga/tarif dihapus dari tampilan website**. Struktur paket, fasilitas, minimal peserta, durasi, dan syarat/ketentuan tetap utuh seperti poster resmi — yang hilang hanya angka rupiahnya. Rinciannya:

- `src/data/eventPackages.ts` — field `price`, `unit`, `startingPrice`, `priceNote` dan fungsi `formatRupiah()` dihapus dari tipe & data. Tipe `CampingTier` sekarang hanya menyimpan `minParticipants`.
- Nominal di syarat & ketentuan diganti jadi kalimat tanpa angka, misal "dikenai biaya tambahan Rp 4.000/orang" → "dikenai biaya tambahan per orang". Isi ketentuannya tidak dihilangkan, hanya angkanya.
- `src/components/Packages.tsx` — kartu paket tidak lagi menampilkan harga; kartu tier harga di Paket Kemah diganti jadi kartu info **Durasi** dan **Jumlah peserta (minimal)**. Subjudul section jadi "Daftar paket & ketentuan resmi...".
- `src/components/Hero.tsx` — tombol "Lihat Paket & Harga" → "Lihat Paket Wisata"; subjudul hero tidak lagi menyebut harga.
- `src/data/faq.ts` + FAQ schema di `index.html` — nominal Rp di jawaban catering & kekurangan peserta dihapus, diarahkan ke kontak WhatsApp pengelola.

Catatan: data harga aslinya masih tersimpan di poster resmi pengelola dan di riwayat Git project ini, jadi kalau nanti mau ditampilkan lagi tinggal dikembalikan.

### Juli 2026 (lanjutan 12) — 4 Foto Baru: Liwetan (Kuliner) & Pipa Pancuran (Outbound)

Kamu kirim 4 foto baru langsung dengan keterangan kategorinya masing-masing:

- **Liwetan / kenduri bersama siswa** (2 foto) → masuk Galeri kategori **Kuliner** (id 57-58). Salah satunya (foto "996397") sebenarnya sudah ada di batch `foto_widuri.zip` yang lama, tapi baru sekarang resmi dipasang di Galeri dengan keterangan yang benar — sebelumnya belum sempat kepakai di manapun. Foto ini juga jadi bukti visual pertama untuk tradisi "sego wiwit/kenduri" yang sudah disebut di teks Wisata Kuliner & Paket Outing Edukatif SD, tapi sebelumnya belum ada fotonya.
- **Fun games Pipa Pancuran** (2 foto, termasuk 1 di tepi Embung Kaliaji) → masuk Galeri kategori **Outbound** (id 59-60), keduanya foto baru. Deskripsi aktivitas "Outbound" (`activities.ts`) juga diperbarui, sekarang menyebut "pipa pancuran" secara eksplisit karena sudah ada foto aslinya.

Resolusi ke-4 foto ini relatif kecil (sekitar 200-400px) dibanding foto lain di project ini — cukup untuk ukuran thumbnail Galeri, tapi kalau nanti dipakai untuk gambar besar (hero/card utama), sebaiknya minta versi resolusi lebih tinggi dulu ke pengelola.

### Juli 2026 (lanjutan 11) — Revisi Pak Tony: "Destinasi Wisata", Section Wisata Edukatif, Kuliner, Paket SD, Google Maps

Kamu kirim revisi dari Pak Tony (5 poin) + minta riset kompetitor sekitar. File yang jadi sumber: `Profil_Widuri.pdf` (PDF resmi, 8 halaman, dibuat Pak Tony via Canva) dan `HARGA PAKET OUTBOND/AUTING ANAK SD.pdf` (poster harga). Berikut perubahannya per poin:

1. **"Desa wisata" → "destinasi wisata"** — diganti di `WhyVillage.tsx` (teks "Desa wisata menghadirkan..." → "Destinasi wisata ini menghadirkan...") dan meta keywords `index.html`. Judul destinasi "Pentas Seni & Budaya Desa" di `destinations.ts` juga disederhanakan jadi "Pentas Seni & Budaya" (kata "Desa"-nya dihapus). Sebenarnya title/description utama situs ini dari awal memang sudah pakai "destinasi wisata alam" (bukan "desa wisata"), jadi cuma 2 titik ini yang perlu diperbaiki.

2. **Section baru "Wisata Edukatif"** (`WisataEdukatif.tsx` + `data/wisataEdukatif.ts`), tampil setelah section Aktivitas — 4 kartu: **Belajar Gamelan**, **Melukis Caping**, **Jemparingan**, **Memasak Tradisional**. Ini BUKAN konten karangan — semua 4 poin ini tertulis eksplisit di `Profil_Widuri.pdf` (halaman "Kegiatan Wisata Widuri": *"Auting/pengenalan kearifan lokal: makanan tradisional, belajar gamelan, melukis caping, tradisi wiwit"* + poin terpisah *"Jemparingan"*), dan durasi tiap kegiatan disalin dari poster "Paket A" (lihat poin 5). Foto Gamelan & Jemparingan pakai foto asli yang sudah terverifikasi sebelumnya di project ini. Foto Melukis Caping & Memasak Tradisional pakai foto asli yang paling relevan yang sudah ada (topi caping saat outbound, & workshop budaya tradisional) — **tapi belum tentu momen paling pas** (bukan foto "sedang melukis"/"sedang masak" persis). Kalau ada foto yang lebih spesifik, kirim saja, nanti diganti.

3. **"Tracking Sungai" → "Tracking Sungai & Sawah"** di section Aktivitas (`activities.ts`) — sumbernya sama, `Profil_Widuri.pdf` menyebut tracking Widuri mencakup *"dusun, embung, sawah, kebun, sungai sempor"* sekaligus (bukan cuma sungai). **Catatan:** foto masih pakai foto sungai yang sudah ada — belum ada foto khusus momen tracking di area sawah, jadi belum aku pasang foto terpisah untuk itu. Kalau ada, kirim saja.

4. **Kuliner: opor bebek Bu Suyud dimunculkan** — deskripsi aktivitas "Wisata Kuliner" (`activities.ts`) diperkaya sebutan menu khas (opor bebek Bu Suyud, gudangan, sego wiwit, pecel), sesuai halaman "Makanan Tradisional" di `Profil_Widuri.pdf`. Juga menambah 1 foto baru di Galeri (`kuliner-khas-opor-bebek-dkk.webp`) — di-crop langsung dari kolase foto makanan di PDF resmi tersebut (jadi foto asli dari materi Widuri, bukan stok/karangan), menampilkan opor bebek, gudangan, sego wiwit, dan nasi goreng bersamaan.

5. **Paket baru: "Paket Outing Edukatif (SD)"** ditambahkan sebagai plan ke-2 di kategori Outbound (`eventPackages.ts`), berdampingan dengan "Paket Outbound" reguler yang sudah ada. Disalin dari poster "HARGA PAKET OUTBOND/AUTING ANAK SD": Rp 100.000/peserta, minimal 50 orang, durasi 09.00–14.00 (±5 jam), mencakup melukis caping, gamelan, tracking sawah/embung, membuat makanan tradisional, fun games, refleksi, dan konsumsi (welcome drink, sego wiwit/kenduri, makan siang prasmanan). Fasilitas (16 unit MCK, aula, dll) ditambahkan sebagai blok syarat & ketentuan terpisah. Nama plan sengaja tidak ditulis "Paket A" seperti di poster aslinya (supaya tidak rancu dengan "Paket A" di kategori Kemah yang sudah ada duluan).

6. **Google Maps sekarang bisa langsung buka app di HP** — section Kontak sebelumnya cuma punya peta iframe tertanam (tidak bisa di-tap untuk buka app Google Maps). Ditambahkan: (a) blok "Alamat" sekarang jadi link yang bisa di-tap, dan (b) tombol "Buka Lokasi di Google Maps" di bawah peta — keduanya pakai format universal link resmi Google (`maps/search/?api=1&query=...&query_place_id=...`) yang sama seperti yang sudah diverifikasi bekerja di section Testimoni (lanjutan 8), dengan `place_id` listing "Bumi Perkemahan Widuri".

**Riset kompetitor** (Jaka Garong, Embung Pancoh, Lembah Merapi, Kawi Gesang, Pulesari, Pule Wulung) dilakukan sebelum menulis konten di atas — 2 temuan penting yang memengaruhi pendekatan: Kawigesang (tetangga langsung, berbagi Embung Kaliaji) sudah lebih dulu punya jemparingan, dan Embung Pancoh sudah punya kombinasi gamelan+tracking sawah yang mirip. Karena itu, foto & teks di section Wisata Edukatif sengaja diprioritaskan pakai dokumentasi asli Widuri sendiri (bukan deskripsi generik) supaya tidak terkesan meniru.

**⚠️ Belum sempat dicek build & lint di sesi ini** — lingkungan kerja sesi ini tidak ada akses internet untuk `npm install`, jadi `npm run build` dan `npm run lint` tidak bisa dijalankan seperti biasanya. Sebagai gantinya, seluruh file `.ts`/`.tsx` (termasuk yang lama) sudah dicek manual pakai TypeScript compiler dalam mode parse-only (cek sintaks murni, tanpa resolusi modul) — hasilnya nol error sintaks. Tetap **disarankan jalankan `npm install && npm run build && npm run lint` di komputer kamu sebelum deploy**, untuk menangkap hal-hal yang tidak kelihatan dari cek sintaks saja (misalnya import yang tidak kepakai).

### Juli 2026 (lanjutan 10) — Revisi: Jam Kunjungan, Kontak Disatukan, Foto Outbound/Pernikahan Diganti, 2 Aktivitas Dihapus

Kamu kirim 4 screenshot bagian yang mau direvisi. Berikut perubahannya:

- **Jam Kunjungan tidak lagi menyebut "menurut data Google Maps"** — kalimatnya dibuat lebih wajar seperti pengelola bicara sendiri: "Buka 24 jam setiap hari. Untuk reservasi camping/rombongan & kelompok besar, tetap disarankan konfirmasi & booking lewat WhatsApp sebelum berkunjung." Frasa yang sama juga dirapikan di FAQ (`faq.ts`) dan di data terstruktur `FAQPage` (`index.html`) supaya konsisten satu sama lain — datanya sendiri tidak berubah (tetap 24 jam), cuma cara penyampaiannya yang tidak lagi menyebut sumbernya secara eksplisit ke pengunjung.
- **Kontak disederhanakan jadi 3 orang untuk semua keperluan: Pak Toni, Mas Kenny, Mba Fani.** Sebelumnya section Kontak & paket Pernikahan punya 2 nomor tambahan khusus pernikahan (0818-474-737 & 0838-6904-1409) tanpa nama jelas — sudah dihapus. Sekarang kelima kategori paket (Kemah, Outbound, Makrab, Sikrab, Pernikahan) sama-sama memakai kontak yang sama (`KONTAK_UMUM` di `eventPackages.ts`), begitu juga section Kontak di halaman utama.
- **Foto paket Outbound diganti** dari foto susur sungai yang dipakai ulang (`susur-sungai-bersama.webp`) menjadi foto ice breaking formasi lingkaran dari atas (`outbound-lingkaran-kekompakan.webp`) — foto asli yang sudah ada di aset, lebih spesifik menggambarkan aktivitas outbound sungguhan.
- **Foto paket Pernikahan diganti** dari foto prosesi (`prosesi-pernikahan.webp`) menjadi foto keluarga bahagia pengantin (`pernikahan-keluarga-bahagia.webp`) — juga dari foto asli yang sudah ada di aset, secara visual lebih hangat & meyakinkan untuk kartu paket. Foto lain (dekorasi, tamu di gapura, prosesi) masih tersedia di Galeri kalau sewaktu-waktu mau tukar lagi.
- **Jemparingan & Wahana Kereta Wisata dihapus dari section Aktivitas** (`activities.ts`) atas permintaan pengelola karena sudah tercakup poin aktivitas lain. Foto keduanya tidak dihapus dari project — masih tampil di Galeri, hanya tidak lagi jadi kartu aktivitas tersendiri.

Sudah dicek build (`npm run build`) dan lint (`npm run lint`) — tidak ada error.

### Juli 2026 (lanjutan 9) — Batch Foto Baru (foto_widuri.zip): 28 Foto Ditambahkan + 2 Aktivitas Baru Ditemukan

Kamu kirim 49 foto tambahan (`foto_widuri.zip`). Semua dibuka & dicek manual satu per satu (foto duplikat/nyaris identik disaring, foto beresolusi sangat rendah dipertimbangkan kualitasnya) — 28 foto terbaik & paling relevan dipilih dan dipasang dengan keterangan yang sesuai isi aslinya:

**2 aktivitas yang ternyata ada tapi belum pernah tercantum di situs ini:**
- **Jemparingan** (panahan tradisional khas Yogyakarta) — ketahuan dari foto dokumentasi asli, ditambahkan sebagai aktivitas baru di section Aktivitas.
- **Wahana Kereta Wisata** — kereta wisata keliling Embung Kaliaji, juga ketahuan dari foto dokumentasi, ditambahkan sebagai aktivitas baru.

**3 foto "menu" (section) di-upgrade karena ditemukan versi yang lebih baik:**
- **WhyVillage "Panorama Alam"** — diganti ke foto senja yang menampilkan gapura kembar, embung, prosesi pernikahan, DAN pentas budaya sekaligus dalam satu foto emas/golden hour yang sangat indah.
- **Aktivitas "Outbound"** — diganti ke foto asli kegiatan ice breaking (formasi lingkaran, dilihat dari atas), jauh lebih spesifik dibanding foto sebelumnya yang sebenarnya foto susur sungai yang dipakai ulang.
- **Aktivitas "Pentas Seni & Budaya"** — diganti ke foto penari Widuri Art Festival di depan gapura kembar, kualitas & relevansi lebih tinggi dari foto sebelumnya.

**Ditemukan juga: Widuri Art Festival** — event tahunan resmi (didukung Dana Keistimewaan DIY & Visiting Jogja, edisi 2025 sekitar akhir Oktober) dengan pentas musik, tari, dan pameran seni kolektif di area gapura. Beberapa foto dari event ini masuk ke Galeri & jadi salah satu foto Aktivitas Pentas Seni & Budaya.

**Galeri dirombak lagi**, dari 27 jadi 55 foto, dengan 2 kategori filter baru: **Outbound** dan **Pernikahan** (sebelumnya pernikahan tercampur di kategori Budaya) — supaya lebih mudah dicari sesuai kebutuhan.

**Foto yang TIDAK dipakai** (supaya transparan): beberapa foto nyaris identik/duplikat disaring (misal beberapa foto penari yang sama persis), foto plakat/papan info yang kurang menarik secara visual, dan 1 file video (`.mp4`) — video belum didukung di galeri situs ini (beda infrastruktur dari foto), belum dipakai.

Watermark "Activate Windows" pada 1 foto baru (paduan suara festival) sudah dihapus, konsisten dengan foto-foto lain di situs ini.

Sudah dicek build & lint — tidak ada error.

### Juli 2026 (lanjutan 8) — Perbaikan: Link Google Maps di Testimoni Tidak Kebuka di HP

- **Penyebabnya ditemukan**: link Google Maps di section Testimoni (badge rating & kartu kutipan) pakai format URL lama (`maps/place/?q=place_id:...`) yang tidak konsisten diserah-terimakan ke app Google Maps di HP (Android/iOS) — di desktop biasanya tetap kebuka karena langsung lewat browser, tapi di HP proses "serah terima ke app" ini yang gagal.
- **Diganti ke format resmi Google** untuk link tempat (`maps/search/?api=1&query=...&query_place_id=...`) — ini format yang didokumentasikan resmi oleh Google khusus untuk kasus ini, dan seharusnya konsisten kebuka baik di browser HP maupun kalau ter-handoff ke app Google Maps.
- Peta embed di section Kontak (iframe) **tidak terdampak** masalah ini — itu format berbeda yang memang didesain untuk ditanam di halaman, bukan untuk dibuka sebagai link.
- Sudah dicek build & lint — tidak ada error.

### Juli 2026 (lanjutan 7) — Nama Kontak Camping/Makrab/Sikrab Ditambahkan

- Nomor **0822-4123-1117** dan **0813-2843-6602** (dipakai untuk Camping/Outbound/Makrab/Sikrab) sekarang diberi nama sesuai info dari pengelola: **Mas Kenny** dan **Mba Fani**. Diperbarui di section Kontak dan di kontak setiap kategori paket terkait (Kemah, Makrab, Sikrab).

### Juli 2026 (lanjutan 6) — Ikon Section Statistik Diganti Jadi Custom (Bukan Generik Lagi)

Masukanmu: ikon di section statistik (7+ Program, Kaki Merapi, Gratis, 2012) kelihatan terlalu "AI" — benar, itu pola paling gampang dikenali dari template/situs buatan AI: ikon generik (dari library ikon gratis) di dalam lingkaran pastel sempurna. Hampir semua landing page instan pakai pola ini.

- **4 ikon digambar ulang secara custom** (bukan dari library ikon lagi), dan sengaja dibuat merujuk ke elemen ASLI Widuri, bukan simbol generik:
  - Program Tersedia → tenda dengan bendera kecil
  - Lokasi (Kaki Merapi) → siluet dua puncak gunung dengan asap tipis (merujuk Merapi yang masih aktif)
  - Gratis Masuk → **siluet gapura kembar** (landmark asli Widuri di tepi Embung Kaliaji) — menggantikan ikon dompet generik
  - Embung Dibangun → riak air tenang (merujuk Embung Kaliaji), menggantikan ikon kalender generik
- **Badge di belakang ikon diganti dari lingkaran sempurna jadi bentuk "blob" organik** — detail kecil ini juga bagian dari pola yang gampang dikenali sebagai template.
- Warna tetap konsisten pakai token warna yang sudah ada (`widuri`, `terracotta`, `ink`), jadi tidak menambah palet baru.
- Sudah dicek build & lint — tidak ada error.

### Juli 2026 (lanjutan 5) — Audit Menyeluruh: Standar Website Wisata

Kamu minta dicek menyeluruh dan diperbaiki walau hal kecil. Berikut yang ditemukan & diperbaiki:

**SEO & data terstruktur**
- **Favicon diganti total** — sebelumnya favicon.svg adalah ikon generik "gunung + matahari" dengan warna lama (`#166534`, `#fde047`) yang bahkan tidak dipakai lagi di situs ini. Sekarang favicon dibuat dari logo Widuri asli (`src/assets/logo/widuri-logo.png`), lengkap 3 ukuran PNG (16/32/48px) + `apple-touch-icon.png` (180px, untuk "Add to Home Screen" di iOS) + `icon-512.png` + `site.webmanifest`.
- **`robots.txt` & `sitemap.xml` ditambahkan** (sebelumnya tidak ada sama sekali). `sitemap.xml` pakai placeholder domain — **wajib diganti** dengan domain asli setelah deploy (ada catatan jelas di dalam filenya).
- **Data terstruktur (Schema.org JSON-LD) ditambahkan** di `index.html` — tipe `TouristAttraction`/`Campground` berisi alamat, koordinat, rating (4.8/107 ulasan dari Google Maps), dan jam buka; plus `FAQPage` yang cocok dengan section FAQ baru. Ini membantu Google menampilkan rating/jam buka langsung di hasil pencarian. **Catatan:** field `image` & canonical URL di sini juga pakai placeholder domain, perlu diganti setelah deploy.
- Meta `og:url` ditambahkan (sebelumnya belum ada).

**Section baru**
- **FAQ ditambahkan** — section baru berisi 6 pertanyaan yang paling relevan (tenda tidak disediakan, beda Makrab/Sikrab, boleh catering luar, biaya kurang peserta, jam buka, cara reservasi). Semua jawaban bersumber dari data yang sudah diverifikasi sebelumnya di project ini (poster resmi & Google Maps) — tidak ada jawaban karangan baru. Ditambahkan ke menu Navbar & Footer.
- **Jam Kunjungan di section Kontak diperbarui** — sebelumnya cuma "setiap hari" tanpa detail, sekarang pakai data asli dari Google Maps: **buka 24 jam setiap hari**, dengan catatan tetap disarankan konfirmasi WhatsApp untuk reservasi kelompok.

**Aksesibilitas**
- **Tombol ikon tanpa label diperbaiki** — tombol "kembali ke atas" dan tombol tutup/sebelumnya/berikutnya di lightbox galeri sebelumnya tidak punya `aria-label` (cuma ikon, tidak terbaca screen reader). Sudah ditambahkan semua.
- **Fokus keyboard di galeri diperbaiki** — thumbnail galeri sebelumnya pakai `focus:outline-none` tanpa gantinya (jadi kalau navigasi pakai keyboard/Tab, tidak kelihatan lagi yang mana sedang difokus). Sudah diganti jadi ring fokus yang terlihat jelas.
- **Lightbox galeri sekarang mendukung keyboard** — tombol Esc untuk menutup, tombol panah kiri/kanan untuk pindah foto, plus atribut `role="dialog"` `aria-modal` supaya lebih ramah pembaca layar.

**Performa**
- **`loading="lazy"` ditambahkan** ke gambar di section Destinasi, Aktivitas, Tentang Kami, dan Paket (sebelumnya cuma ada di Galeri) — gambar yang belum terlihat di layar tidak akan dimuat sampai pengunjung scroll mendekatinya, mempercepat waktu muat awal halaman.

Semua perubahan sudah dicek build (`npm run build`), lint (`npm run lint`), dan validasi JSON-LD (dua blok, keduanya valid) — tidak ada error.

### Juli 2026 (lanjutan 4) — Hero Balik ke Foto Plang + Testimoni Asli dari Google Maps

- **Background Hero dikembalikan** ke foto plang kayu "Widuri Camping Ground" (`papan-camping-ground-close.webp`) sesuai permintaan — sempat diganti ke foto dekorasi pernikahan di update sebelumnya, sekarang dikembalikan seperti semula.
- **Testimoni sekarang berisi ulasan ASLI dari Google Maps**, bukan lagi ajakan kosong "jadilah yang pertama". Sumbernya 2 listing resmi Widuri di Google Maps:
  - **"Wisata Dusun Turi"** — 4.8/5 (107 ulasan)
  - **"Bumi Perkemahan Widuri"** — 4.9/5 (94 ulasan)
  - 6 kutipan ulasan ditampilkan, dipilih dari yang paling lengkap & positif, lengkap dengan tautan langsung ke listing aslinya (lewat `place_id`) supaya bisa dicek siapa saja bahwa ini bukan karangan.
- **Catatan penting soal testimoni ini:**
  - Ulasan aslinya berbahasa Inggris → diterjemahkan ke Bahasa Indonesia (diterjemahkan apa adanya, tidak ditambah-tambahi isinya). Ini ditandai jelas di tiap kartu ("Diterjemahkan dari ulasan asli berbahasa Inggris").
  - **Tidak ada nama atau foto reviewer** yang ditampilkan — pencarian tidak mengembalikan data nama/foto reviewer, jadi daripada mengarang nama, testimoni ditampilkan bersumber ke "Google Maps" saja + nama listing-nya. Ini konsisten dengan prinsip situs ini: tidak pernah mengarang identitas orang.
  - **Instagram & Facebook belum bisa dicek** — permintaanmu menyebut Google Maps, Instagram, atau Facebook, tapi aku cuma punya akses pencarian ke Google Maps (lewat Google Places). Tidak ada akses browsing ke Instagram/Facebook di lingkungan kerja ini. Kalau ada ulasan/komentar bagus di sana yang ingin ditambahkan, kirim saja teksnya (atau screenshot-nya), nanti aku pasang dengan format & atribusi yang sama.
  - **Temuan tambahan:** listing Google Maps "Wisata Dusun Turi" mencantumkan nomor telepon `+62 818-0400-3546` — beda dari 5 nomor yang sudah ada di situs ini. Belum aku tambahkan ke section Kontak (di luar permintaan saat ini), tapi worth dicek apakah nomor ini juga masih aktif dipakai pengelola.
- Section Testimoni dirombak jadi grid kartu kutipan + badge rating (bisa diklik, mengarah ke Google Maps asli), menggantikan carousel foto bulat (karena memang tidak ada foto reviewer asli untuk ditampilkan).
- Sudah dicek build & lint — tidak ada error.

### Juli 2026 (lanjutan 3) — Font Judul Diganti Lagi: Bevan → Fraunces

Masukanmu: font Bevan (percobaan sebelumnya) kurang cocok untuk website wisata — walau sudah tidak terkesan buatan AI, karakternya terlalu berat/kaku ("badge petualangan vintage") untuk sebuah destinasi wisata keluarga yang ramah.

- **Font judul baru: Fraunces** — serif hangat dengan kontras lembut (bukan serif elegan-tipis kontras tinggi seperti Playfair/Didot). Dipilih karena tetap gampang dibaca, tapi punya karakter (lengkungan huruf yang khas) yang mengundang untuk dibaca — cocok untuk konten cerita/destinasi wisata, tetap luwes dipakai dari judul camping yang santai sampai judul paket pernikahan yang lebih elegan.
- **Kenapa bukan serif elegan biasa (Playfair-style):** karena situs ini sudah pakai latar krem + aksen terracotta, serif elegan kontras-tinggi justru salah satu kombinasi paling gampang dikenali sebagai "template buatan AI". Fraunces aman karena kontrasnya lembut/hangat, bukan tipis-elegan.
- Font isi tetap **Karla** (tidak diganti, tidak ada masukan soal itu).
- 4 ketebalan Fraunces di-load (500/600/700/800) sesuai kebutuhan heading di seluruh halaman.
- Sudah dicek build & lint — tidak ada error.

### Juli 2026 (lanjutan 2) — Ganti Font, Supaya Tidak Terkesan "Buatan AI"

Kamu bilang tampilan font-nya kelihatan seperti buatan AI. Setelah dipikir ulang, itu masukan yang valid: **Baloo 2** (rounded/bulat) dipasangkan dengan **Plus Jakarta Sans** adalah kombinasi font yang sangat sering dipakai di template & produk buatan AI generik — dua-duanya "aman" tapi jadi terasa generik karena itu juga.

- **Font judul baru: Bevan** — slab serif tebal dengan karakter "papan nama kayu/badge petualangan vintage", jauh lebih dekat dengan gaya huruf tebal di papan nama kayu asli Widuri (foto papan "Camping Ground") dan poster-poster resmi (MAKRAB/SIKRAB/PAKET KEMAH) dibanding font rounded generik.
- **Font isi baru: Karla** — sans humanis yang hangat, tetap mudah dibaca untuk teks panjang, tapi bukan pilihan "default" yang sama seperti kebanyakan situs/produk AI (Inter, Plus Jakarta Sans, Poppins, dst).
- **Catatan desain penting:** sengaja **tidak** memilih font serif elegan/tipis (misalnya gaya Playfair/Didot) karena dipadukan dengan latar krem + aksen terracotta yang sudah dipakai situs ini, kombinasi itu justru salah satu ciri paling gampang dikenali sebagai "situs buatan AI". Bevan aman dipakai karena karakternya tebal/vintage-petualangan, bukan elegan-editorial.
- Kedua font tetap di-hosting sendiri lewat `@fontsource` (bukan Google Fonts CDN), dan hanya perlu 1 file untuk Bevan (memang cuma tersedia 1 ketebalan — pas untuk judul besar yang memang harus terlihat tebal) + 5 ketebalan untuk Karla.
- Heading (h1/h2/h3) otomatis pakai Bevan lewat CSS, judul kecil dalam kartu (h4 syarat/ketentuan, dll) tetap pakai Karla supaya tidak berat dibaca.
- Sudah dicek build (`npm run build`) & lint (`npm run lint`) — tidak ada error.

### Juli 2026 (lanjutan) — Perbaikan Total Foto & Galeri

Konteks: kamu melaporkan foto di beberapa bagian (terutama "Embung Kaliaji" dan galeri) tidak sesuai keterangannya. Setelah dicek ulang **satu per satu secara visual**, ternyata benar — sebelumnya foto-foto dipasang hanya berdasarkan nama file tanpa membuka & memverifikasi isi aslinya, dan **10 dari 20 foto salah label total**. Sudah diperbaiki tuntas:

- **Audit visual menyeluruh** — semua foto dibuka & dicocokkan manual dengan judulnya. Contoh temuan: file bernama `embung-kaliaji-siang.webp` ternyata isinya foto papan nama Camping Ground (bukan embung), file `spot-foto-gapura-bunga.webp` ternyata isinya tenda kuning di malam hari (bukan gapura bunga), file `papan-nama-widuri.webp` ternyata isinya justru foto panorama Embung Kaliaji yang asli.
- **Semua file di-rename sesuai isi aslinya** (bukan cuma ganti caption di atas foto yang salah) supaya tidak membingungkan lagi ke depannya — misalnya `papan-nama-widuri.webp` → `embung-kaliaji-panorama-siang.webp`, `deretan-tenda-kuning.webp` → `gapura-bunga-embung.webp`. Daftar lengkap 10 rename ada di komentar bagian atas `src/data/destinations.ts` & `gallery.ts`.
- **8 foto baru yang kamu kirim sudah dipasang**, termasuk foto gapura kembar Widuri di malam hari (dipakai jadi **Hero baru**, menggantikan foto papan nama yang salah), dekorasi pernikahan tepi embung, tari tradisional di lorong taman, papan fasilitas Embung Kaliaji, dan rombongan susur sungai.
- **Destinasi baru "Gapura Kembar Widuri"** ditambahkan (kategori Alam) — landmark paling ikonik di Widuri ini sebelumnya belum punya slot sendiri di section Destinasi.
- **Galeri dirombak total**, dari 20 jadi 27 foto — setiap judul sudah dicocokkan ulang dengan isi fotonya, tidak ada lagi yang salah pasang.
- **Watermark "Activate Windows"** di foto Pentas Musik Angklung akhirnya benar-benar terhapus (README versi lama sempat mengklaim ini sudah beres, ternyata belum — sekarang sudah dicek ulang dan benar-benar hilang).
- **Foto og:image** (preview link saat di-share ke WhatsApp/media sosial) diganti dari foto papan nama menjadi foto dekorasi pernikahan tepi embung yang jauh lebih menarik.
- Semua perubahan sudah dicek build (`npm run build`) dan lint (`npm run lint`) — tidak ada error, dan sudah dipastikan tidak ada import foto yang rusak/hilang.

**⚠️ Keterbatasan yang perlu kamu tahu:** aku tidak punya akses browsing internet umum (Google Maps, Instagram, dst.) di lingkungan kerja ini, jadi perbaikan di atas 100% memakai (1) foto yang sudah kamu upload sebelumnya — yang ternyata salah pasang, dan (2) 8 foto baru yang baru kamu kirim. Kalau masih ada bagian yang menurutmu butuh foto lain/lebih banyak, kirim saja fotonya langsung ke chat, nanti aku pasang persis sesuai keterangannya.

### Juli 2026 — Paket & Harga Resmi + Identitas Visual Baru

- **Paket & harga resmi ditambahkan** — section "Paket" dirombak total jadi tab per kategori (Kemah, Outbound, Makrab, Sikrab, Pernikahan), berisi harga, minimal peserta, fasilitas, dan syarat/ketentuan asli dari poster resmi yang kamu kirim. Data ada di `src/data/eventPackages.ts` (menggantikan `packages.ts` yang lama).
- **Nomor kontak diperluas** — section Kontak sekarang juga menampilkan nomor 0822-4123-1117 & 0813-2843-6602 (Camping/Outbound/Makrab/Sikrab) dan 0818-474-737 & 0838-6904-1409 (Pernikahan), selain nomor utama Pak Toni yang sudah ada.
- **Identitas warna baru** — palet warna diturunkan langsung dari materi resmi Widuri: hijau dari logo, terracotta & emas dari poster Paket Kemah (api unggun), navy dari poster Outbound, serta krem hangat yang dipakai di hampir semua poster resmi (menggantikan putih/abu-abu polos). Setiap kombinasi teks/latar sudah dicek rasio kontrasnya (WCAG AA). Semua token warna didefinisikan terpusat di `src/index.css` lewat Tailwind v4 `@theme` (mudah diubah lagi kalau perlu): `widuri` (hijau), `terracotta`, `gold`, `navy`, `cream`, `ink` (pengganti abu-abu netral untuk teks).
- **Tipografi baru** — judul memakai **Baloo 2** (rounded, hangat, senada dengan bentuk lengkung logo & judul poster), teks isi memakai **Plus Jakarta Sans**. Kedua font di-hosting sendiri lewat paket npm `@fontsource` (tidak bergantung ke Google Fonts CDN saat situs live).
- **CTA banner baru** — banner gradasi hijau→terracotta ditambahkan setelah section Paket, sebagai ajakan chat WhatsApp setelah pengunjung lihat harga.
- **Hero diperbarui** — tambah 2 tombol aksi ("Lihat Paket & Harga", "Chat via WhatsApp") dan overlay gradasi (dari hitam polos menjadi gradasi hijau tua → hitam).
- **Statistik diperbarui** — "6+ Aktivitas" menjadi "7+ Program" untuk mencerminkan Sikrab sebagai kategori resmi tersendiri (sebelumnya belum ada sumber yang memisahkannya dari Makrab).
- Semua perubahan sudah dicek build (`npm run build`) dan lint (`npm run lint`) — tidak ada error.

### Sebelumnya

- **Logo resmi** — Navbar, Footer, dan LoadingScreen sekarang memakai file logo resmi Widuri (`src/assets/logo/widuri-logo.png`), ditempatkan dalam chip putih membulat agar tetap kontras di atas background gelap tanpa merusak warna asli logo.
- **Pembersihan foto** — 2 foto (`suasana-malam-taman.webp`, `pentas-musik-angklung.webp`) sempat coba di-crop ulang untuk menghapus watermark timestamp kamera dan watermark "Activate Windows". *(Catatan Juli 2026: percobaan crop watermark "Activate Windows" ternyata belum berhasil saat itu — sudah diperbaiki ulang & dipastikan hilang, lihat bagian update di atas.)*
- **Proporsi kartu foto** diperbaiki di section "Tentang" & "Paket" supaya foto potret (portrait) dari HP tidak ke-crop terlalu ketat saat dipasang di kartu.
- **Aktivitas** kini menampilkan foto asli penuh (bukan ikon kecil) untuk tiap kartu, dengan badge ikon & info berefek frosted-glass (blur) di atasnya.
