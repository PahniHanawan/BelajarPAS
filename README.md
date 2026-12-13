# BelajarPas — Kuis Gaya Belajar

Aplikasi web mini dan landing page untuk membantu **siswa SMA dan mahasiswa** mengenali gaya belajar dominan (**Visual**, **Auditori**, atau **Kinestetik**) dalam konteks persiapan ujian dan studi akademik.

**Demo Online:** https://belajarpas-ten.vercel.app/

---

## Fitur Utama

- **Landing Page (3B+):** Menjelaskan masalah belajar menjelang ujian, manfaat kuis, cara kerja 3 langkah, preview 3 profil gaya belajar, FAQ singkat, serta tombol ajakan menuju kuis.
- **Kuis 8 Pertanyaan (3A):** Skenario kebiasaan belajar untuk ujian & akademik (PAS, UTBK, UTS, UAS) lengkap dengan progress bar, tombol `Sebelumnya`/`Selanjutnya`, dan validasi jawaban wajib.
- **Formulir Nama & Email Dummy (3A):** Gerbang personalisasi sebelum hasil ditampilkan dengan validasi format sisi klien—tanpa login dan tanpa penyimpanan ke basis data.
- **Halaman Hasil Lengkap (3A):**
  - Sapaan personal serta profil gaya belajar dominan (*tie-breaker* deterministik pada soal prioritas `[8, 5, 1]` jika skor seri).
  - Grafik persentase Visual, Auditori, dan Kinestetik (pembulatan total tepat `100%`).
  - 5 tips taktis persiapan ujian & akademik + 3 rekomendasi media/kebiasaan belajar.
  - Tombol **Salin Ringkasan Hasil** dan **Ulangi Kuis**.

---

## Tangkapan Layar

### 1. Landing Page
![Landing Page BelajarPas](Screenshoot/LandingPage.png)

### 2. Kuis 8 Pertanyaan (Pertanyaan 1 & Pertanyaan 8)
![Pertanyaan 1 Kuis BelajarPas](Screenshoot/Pertanyaan1.png)
![Pertanyaan 8 Kuis BelajarPas](Screenshoot/Pertanyaan8.png)

### 3. Formulir Nama & Email (Dummy)
![Formulir Nama dan Email BelajarPas](Screenshoot/TampilanMasukkan%20Nama%20Dan%20Email.png)

### 4. Halaman Hasil & Rincian Skor
![Halaman Hasil BelajarPas](Screenshoot/Hasil.png)

---

## Tech Stack

- **Frontend:** React 19 + Vite 8
- **Ikon:** `lucide-react`
- **Styling:** CSS murni dengan desain responsif *mobile-first* & Google Fonts (`Plus Jakarta Sans`, `Inter`)
- **Linter:** Oxlint

---

## Struktur Proyek

```text
BelajarPAS/
├── public/
│   ├── favicon.ico
│   └── favicon.svg
├── Screenshoot/
│   ├── LandingPage.png
│   ├── Pertanyaan1.png
│   ├── Pertanyaan8.png
│   ├── TampilanMasukkan Nama Dan Email.png
│   └── Hasil.png
├── src/
│   ├── components/
│   │   ├── LandingPage.jsx
│   │   ├── LeadFormGate.jsx
│   │   ├── Navbar.jsx
│   │   ├── QuizFlow.jsx
│   │   └── ResultView.jsx
│   ├── data/
│   │   └── quizData.js
│   ├── utils/
│   │   └── scoring.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Menjalankan Secara Lokal

Pastikan Node.js dan npm sudah terpasang, lalu jalankan perintah berikut:

```bash
# 1. Install dependensi
npm install

# 2. Jalankan server pengembangan
npm run dev

# 3. Pemeriksaan lint
npm run lint

# 4. Build produksi
npm run build
```

---

## Catatan Simulasi

Aplikasi ini dibuat sebagai proyek demo edukatif. Isian nama dan email pada formulir sebelum hasil hanya disimpan sementara di memori browser untuk personalisasi tampilan hasil, tidak dikirim ke server, dan tidak disimpan ke basis data mana pun.
