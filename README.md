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

## ⚠️ Lainnya yang Perlu Diperbarui Sebelum Go-Live

1. **Testimoni asli** — kumpulkan review sungguhan (screenshot chat, komentar IG, Google review — dengan izin) lalu isi `testimonials.ts` mengikuti format yang sudah dicontohkan di komentar file tersebut.
2. **Kontak** — nomor & Instagram sudah dari sumber resmi, tapi tetap disarankan dikonfirmasi ulang langsung ke pengelola sebelum go-live, karena info di internet bisa saja berubah/salah update.
3. **Domain/hosting** — `og:image` sudah memakai foto asli (`/og-image.jpg`) dan otomatis mengikuti domain saat di-deploy.

## Rekomendasi Deploy

Project ini adalah static site (Vite build), bisa langsung di-deploy gratis ke **Vercel**, **Netlify**, atau **Cloudflare Pages** — cukup hubungkan repo, build command `npm run build`, output directory `dist`.

## Update Terbaru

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
