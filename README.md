<p align="center">
  <img src="public/icon.svg" width="96" alt="Logo Stempel KTP">
</p>

# Stempel KTP

Stempel KTP adalah aplikasi web untuk memberi watermark diagonal pada foto KTP. Watermark berisi keperluan, nama penerima, dan tanggal, sehingga foto itu hanya jelas untuk satu keperluan dan lebih sulit dipakai ulang untuk hal lain.

Semua proses berjalan di browser. Foto tidak pernah diunggah ke server.

Developer: **Hanz Dev Official**

- Telegram: https://t.me/hanzdevoffc
- Email: hanzzcodee@gmail.com
- Dukung pengembangan: https://saweria.co/hanzreally

---

## Daftar isi

1. [Untuk apa web ini dibuat](#untuk-apa-web-ini-dibuat)
2. [Fitur utama](#fitur-utama)
3. [Cara memakai](#cara-memakai)
4. [Halaman dalam aplikasi](#halaman-dalam-aplikasi)
5. [Privasi dan cara kerja](#privasi-dan-cara-kerja)
6. [Teknologi](#teknologi)
7. [Struktur folder](#struktur-folder)
8. [Menjalankan di komputer sendiri](#menjalankan-di-komputer-sendiri)
9. [Build dan deploy](#build-dan-deploy)
10. [Kustomisasi](#kustomisasi)
11. [Kontak dan dukungan](#kontak-dan-dukungan)

---

## Untuk apa web ini dibuat

Foto KTP sering diminta untuk berkas pendaftaran, lamaran kerja, sewa, atau administrasi lain. Foto yang beredar tanpa keterangan bisa disalahgunakan. Watermark yang jelas, diagonal, dan memuat keperluan serta penerima mempersempit penggunaan foto tersebut.

Tujuan pembuatan Stempel KTP:

- **Sederhana.** Pengguna cukup memilih foto, mengisi tiga kolom, lalu mengunduh hasilnya.
- **Privat.** Foto identitas tidak dikirim ke server mana pun. Pemrosesan dilakukan langsung di perangkat.
- **Gratis dan terbuka.** Tidak memerlukan pemasangan aplikasi. Bisa dibuka lewat browser di komputer maupun ponsel.
- **Bisa dipasang sebagai aplikasi.** Aplikasi mendukung PWA, sehingga bisa ditambahkan ke layar utama.

Watermark membantu membatasi penggunaan, tetapi tidak menggantikan kebijakan keamanan dari pihak yang meminta fotokopi KTP. Gunakan aplikasi ini hanya untuk KTP milik Anda sendiri atau KTP yang memang Anda berhak mengolahnya.

---

## Fitur utama

- **Unggah foto KTP** dengan tombol pilih atau seret-dan-lepas.
- **Keperluan, penerima, dan tanggal** sebagai teks watermark. Tanggal bisa diatur atau dikosongkan.
- **Pengaturan watermark**, meliputi:
  - warna tinta dari beberapa preset,
  - transparansi,
  - ukuran huruf,
  - jarak pola,
  - sudut kemiringan,
  - posisi tanggal.
- **Pratinjau langsung** sebelum mengunduh.
- **Ringkasan** kondisi foto dan pengaturan dalam bentuk kartu.
- **Unduh hasil** dalam format JPG atau PNG.
- **Halaman privasi** yang menjelaskan apa yang terjadi pada foto.
- **Mode PWA** dengan ikon dan manifest, sehingga bisa dipasang di layar utama.
- **Tampilan responsif.** Di layar lebar ada sidebar, di ponsel ada navigasi bawah.

---

## Cara memakai

1. Buka aplikasi, lalu pilih **Pilih Foto Baru** atau gunakan **Pakai Contoh Kartu** untuk mencoba.
2. Isi **keperluan** (misalnya "Pendaftaran Kos"), **penerima** (misalnya nama instansi), dan **tanggal**.
3. Atur warna, transparansi, ukuran, jarak, dan sudut di tab **Pengaturan**.
4. Periksa hasil di tab **Pratinjau**.
5. Unduh hasil dari area pratinjau.

---

## Halaman dalam aplikasi

| Alamat | Isi |
| --- | --- |
| `/` | Aplikasi utama Stempel KTP (studio, pengaturan, pratinjau, privasi). |
| `/tentang` | Penjelasan tujuan, alasan proses lokal, dan cara pakai. |
| `/developer` | Profil Hanz Dev Official, kontak Telegram dan email, tautan Saweria, serta QR dukungan. |
| Alamat lain | Halaman 404 dengan tautan kembali ke beranda dan halaman developer. |

Tautan ke `/tentang` dan `/developer` ada di bagian bawah sidebar pada layar lebar.

---

## Privasi dan cara kerja

- Foto dibaca oleh browser dan diproses di memori perangkat. Hasil watermark dibuat dengan canvas di browser.
- Tidak ada upload foto ke server dalam alur normal aplikasi.
- Hasil diunduh langsung ke perangkat Anda.
- Anda bisa menutup tab kapan saja. Tidak ada akun yang harus dibuat.

Karena proses berjalan di perangkat, kualitas dan kecepatan bergantung pada spesifikasi perangkat Anda.

---

## Teknologi

- [Next.js](https://nextjs.org/) 15 dengan App Router dan React 19.
- TypeScript.
- Tailwind CSS v4 untuk gaya.
- [lucide-react](https://lucide.dev/) untuk ikon.
- Font:
  - **Caprasimo** untuk judul dan elemen tampilan (file `app/fonts/Caprasimo-Regular.ttf`).
  - **Plus Jakarta Sans** untuk teks isi.
  - **JetBrains Mono** untuk angka dan teks teknis.
- Konfigurasi PWA lewat `app/manifest.ts`.

---

## Struktur folder

```
app/
  layout.tsx          Layout utama, font, metadata, dan warna tema
  page.tsx            Halaman utama (aplikasi)
  globals.css         Gaya global dan variabel tema
  manifest.ts         Manifest PWA
  not-found.tsx       Halaman 404
  tentang/page.tsx    Halaman Tentang
  developer/page.tsx  Halaman Developer
  fonts/              File font Caprasimo
components/
  StempelKtpApp.tsx   Shell aplikasi utama
  SidebarNav.tsx      Sidebar desktop, navigasi bawah mobile, tautan Telegram
  UploadZone.tsx      Area unggah foto
  WatermarkControls.tsx  Form keperluan, penerima, tanggal, dan pengaturan
  PreviewCanvas.tsx   Pratinjau dan aksi unduh
  SummaryTiles.tsx    Kartu ringkasan
  PrivacyPanel.tsx    Penjelasan privasi
  PWAInstallButton.tsx  Tombol pasang aplikasi
  AboutSection.tsx    Konten halaman Tentang
  PageShell.tsx       Kerangka halaman Tentang, Developer, dan 404
hooks/
  use-mobile.ts       Deteksi layar ponsel
lib/
  watermark.ts        Logika render watermark pada canvas
  watermark.test.ts   Pengujian untuk logika watermark
  utils.ts            Fungsi bantu kecil
public/
  icon.svg            Logo utama (sumber semua ikon)
  icon-maskable.svg   Logo untuk ikon maskable
  pwa-*.png           Ikon PWA
  apple-touch-icon.png  Ikon untuk iOS
  images/developer.jpg  Foto profil developer
  images/qr-dukung.jpg  QR dukungan Saweria
  images/stempel-hero.jpg  Ilustrasi pada tampilan utama
```

---

## Menjalankan di komputer sendiri

Persyaratan:

- Node.js 18.18 atau yang lebih baru.
- npm (atau pnpm/yarn).

Langkah:

```bash
npm install
npm run dev
```

Buka http://localhost:3000 di browser.

Perintah lain:

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan. |
| `npm run build` | Membuat build produksi. |
| `npm run start` | Menjalankan hasil build. |
| `npm run lint` | Memeriksa kode dengan ESLint. |
| `npm run clean` | Membersihkan cache build Next.js. |

Catatan: file `lib/watermark.test.ts` berisi pengujian untuk logika watermark, tetapi belum ada skrip npm khusus untuk menjalankannya.

---

## Build dan deploy

```bash
npm run build
npm run start
```

Aplikasi bisa dideploy ke platform yang mendukung Next.js, misalnya Vercel, Netlify, atau server Node.js sendiri. Karena pemrosesan foto dilakukan di browser, aplikasi tidak memerlukan database atau penyimpanan berkas di server.

---

## Kustomisasi

- **Font judul.** Ubah `app/layout.tsx` pada bagian `localFont` bila ingin mengganti font Caprasimo.
- **Logo.** Ubah `public/icon.svg` dan `public/icon-maskable.svg`, lalu render ulang PNG-nya (192, 512, dan 180 px untuk apple touch).
- **Kontak dan dukungan.** Tautan Telegram ada di `components/SidebarNav.tsx` dan `app/developer/page.tsx`. Tautan Saweria ada di `app/developer/page.tsx`.

---

## Kontak dan dukungan

- Telegram: https://t.me/hanzdevoffc
- Email: hanzzcodee@gmail.com
- Saweria: https://saweria.co/hanzreally

Dibuat oleh **Hanz Dev Official**.
