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
| `src/data/packages.ts` | Paket wisata & harga |
| `src/data/gallery.ts` | Foto galeri + kategori |
| `src/data/testimonials.ts` | Testimoni pengunjung |

Komponen tampilan ada di `src/components/`, satu file per section (Hero, Navbar, Footer, dll), dirangkai di `src/App.tsx`.

## 🔎 Catatan Akurasi Data (penting, baca ini)

Website ini dibangun berdasar **studi literatur terbatas** (Google Maps, bio Instagram resmi [@wisatadusunturi](https://www.instagram.com/wisatadusunturi/), dan foto dokumentasi asli) — bukan wawancara langsung dengan pengelola. Supaya tidak menyesatkan pengunjung, berikut status tiap bagian:

**✅ Terverifikasi** (ada sumber jelas):
- Nama, lokasi (Donokerto, Kapanewon Turi, Sleman), kontak WhatsApp +62 817-5417-952 (Pak Toni) & Instagram — dikonfirmasi langsung dari bio Instagram resmi.
- Daftar aktivitas inti (Camping, Tracking Sungai, Outbound, Kemah Pramuka, Makrab, Wedding) — sama seperti tertulis di bio Instagram resmi.
- Embung Kaliaji: lokasi, dibangun 2012, gratis — dari beberapa artikel wisata independen.
- Foto di Hero/Galeri/sebagian Destinasi — asli dari kamu, bukan stok.

**⚠️ Sengaja dihapus/tidak dicantumkan** karena tidak ketemu sumber valid, supaya website ini tidak menyebarkan info yang salah:
- ~~Rating bintang & jumlah pengunjung per destinasi~~ — sebelumnya sempat saya isi angka contoh (mis. "4.8", "5.000+ pengunjung"), ini **salah** karena dikarang, sudah saya hapus total dari `destinations.ts`.
- ~~"Sunrise Kaki Merapi" & "Kebun Salak Sleman"~~ sebagai destinasi — dihapus dari `destinations.ts` karena tidak ada satupun sumber yang mengonfirmasi Widuri sendiri mengelola/menawarkan ini secara spesifik (Sleman memang daerah salak, tapi itu tidak sama dengan "Widuri punya kebun salak").
- ~~Harga paket (Rp250.000, dll) & "Adventure Village"/"Culture Experience"~~ di `packages.ts` — angka dan nama ini peninggalan file awal project, tidak ada di manapun secara online. Sudah diganti jadi 3 kategori layanan nyata (Camping & Kemah Pramuka / Outbound & Makrab / Acara & Wedding) tanpa harga, dengan tombol "Tanya via WhatsApp".
- ~~Statistik "15+ Destinasi, 25.000+ Pengunjung, 40+ UMKM, 12 Event/Tahun"~~ di `Stats.tsx` — juga peninggalan file awal, tidak bersumber. Diganti jadi fakta yang benar-benar bisa dipertanggungjawabkan (jumlah aktivitas, lokasi, gratis masuk Embung, tahun dibangun).
- ~~Testimoni~~ — sebelumnya saya sempat isi 4 testimoni **karangan** (nama, foto, kutipan fiktif). Ini saya sadari **tidak pantas** ditampilkan sebagai ulasan sungguhan di website bisnis nyata, jadi sudah dihapus total. Section testimoni sekarang jadi ajakan jujur "belum ada ulasan, jadilah yang pertama" mengarah ke Instagram.
- ~~"Workshop Batik" & "Jeep Adventure"~~ di `activities.ts` — tidak ada di bio resmi maupun sumber manapun, kemungkinan konten generik dari template awal. Sudah diganti aktivitas yang benar-benar tercantum di bio resmi.

**❓ Masih perlu konfirmasi dari kamu / pengelola** (saya tidak punya cara memverifikasi ini dari internet):
- Harga & rate card tiap layanan (camping, outbound, dll) — situs manapun tidak mempublikasikan ini, jadi diarahkan ke WhatsApp.
- Jam operasional pasti.
- Apakah "Sunrise Kaki Merapi" dan "Kebun Salak" sebenarnya memang bagian dari penawaran Widuri (kalau iya, kasih tahu saya / kasih fotonya, saya pasang lagi dengan benar).
- ~~Tracking Sungai masih pakai foto stok~~ — sudah diganti foto asli kegiatan susur sungai.

## ⚠️ Lainnya yang Perlu Diperbarui Sebelum Go-Live

1. **Testimoni asli** — kumpulkan review sungguhan (screenshot chat, komentar IG, Google review — dengan izin) lalu isi `testimonials.ts` mengikuti format yang sudah dicontohkan di komentar file tersebut.
2. **Kontak** — nomor & Instagram sudah dari sumber resmi, tapi tetap disarankan dikonfirmasi ulang langsung ke pengelola sebelum go-live, karena info di internet bisa saja berubah/salah update.
3. **Domain/hosting** — `og:image` sudah memakai foto asli (`/og-image.jpg`) dan otomatis mengikuti domain saat di-deploy.

## Rekomendasi Deploy

Project ini adalah static site (Vite build), bisa langsung di-deploy gratis ke **Vercel**, **Netlify**, atau **Cloudflare Pages** — cukup hubungkan repo, build command `npm run build`, output directory `dist`.

## Update Terbaru

- **Logo resmi** — Navbar, Footer, dan LoadingScreen sekarang memakai file logo resmi Widuri (`src/assets/logo/widuri-logo.png`), ditempatkan dalam chip putih membulat agar tetap kontras di atas background gelap tanpa merusak warna asli logo.
- **Pembersihan foto** — 2 foto (`suasana-malam-taman.webp`, `pentas-musik-angklung.webp`) di-crop ulang untuk menghapus watermark timestamp kamera dan watermark "Activate Windows" yang ikut kefoto.
- **Proporsi kartu foto** diperbaiki di section "Tentang" & "Paket" supaya foto potret (portrait) dari HP tidak ke-crop terlalu ketat saat dipasang di kartu.
- **Aktivitas** kini menampilkan foto asli penuh (bukan ikon kecil) untuk tiap kartu, dengan badge ikon & info berefek frosted-glass (blur) di atasnya.
