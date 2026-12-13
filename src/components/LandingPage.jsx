import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock,
  Compass,
  Ear,
  Eye,
  FileWarning,
  Hand,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';

export function LandingPage({ onStartQuiz }) {
  return (
    <main>
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <span className="badge-pill">
              <Sparkles size={15} />
              Khusus Siswa SMA &amp; Mahasiswa • Gratis Tanpa Login
            </span>

            <h1 className="hero-title">
              Belajar Berjam-jam Tapi Cepat Lupa Saat Ujian?{' '}
              <span className="hero-highlight">Temukan Gaya Belajar yang Pas</span>
            </h1>

            <p className="hero-subtitle">
              Jawab 8 pertanyaan singkat seputar kebiasaan belajar ujian &amp; akademik. Dalam kurang
              dari 2 menit, ketahui apakah kamu tipe <strong>Visual</strong>,{' '}
              <strong>Auditori</strong>, atau <strong>Kinestetik</strong> lengkap dengan tips siap
              pakai.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={onStartQuiz}
              >
                Mulai Kuis Sekarang
                <ArrowRight size={19} />
              </button>
              <a className="btn btn-secondary btn-lg" href="#cara-kerja">
                Lihat Cara Kerja
              </a>
            </div>

            <div className="hero-trust-row">
              <span className="trust-item">
                <Clock size={16} color="#2563EB" />8 pertanyaan (&lt; 2 menit)
              </span>
              <span className="trust-item">
                <ShieldCheck size={16} color="#0D9488" />
                Tanpa login &amp; tanpa simpan data
              </span>
              <span className="trust-item">
                <Target size={16} color="#D97706" />
                Tips khusus PAS, UTBK, UTS &amp; UAS
              </span>
            </div>
          </div>

          {/* Interactive Result Preview Card */}
          <aside className="preview-card" aria-label="Contoh tampilan hasil BelajarPas">
            <div className="preview-card-header">
              <div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-subtle)' }}>
                  Contoh Hasil Analisis
                </p>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>
                  Gaya Belajar: Visual
                </h2>
              </div>
              <span className="preview-tag">Skor Dominan</span>
            </div>

            <div className="preview-bar-list">
              <div className="preview-bar-row">
                <div className="preview-bar-label">
                  <span>Visual</span>
                  <span style={{ color: '#2563EB' }}>63%</span>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: '63%', backgroundColor: '#2563EB' }}
                  />
                </div>
              </div>

              <div className="preview-bar-row">
                <div className="preview-bar-label">
                  <span>Kinestetik</span>
                  <span style={{ color: '#D97706' }}>25%</span>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: '25%', backgroundColor: '#D97706' }}
                  />
                </div>
              </div>

              <div className="preview-bar-row">
                <div className="preview-bar-label">
                  <span>Auditori</span>
                  <span style={{ color: '#0D9488' }}>12%</span>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: '12%', backgroundColor: '#0D9488' }}
                  />
                </div>
              </div>
            </div>

            <div className="preview-tip-box">
              <strong>Contoh Tips Ujian:</strong> Ubah bab tebal menjadi mind-map satu halaman dan
              pakai 3 warna stabilo untuk membedakan definisi, rumus, serta jebakan soal.
            </div>
          </aside>
        </div>
      </section>

      {/* MASALAH SECTION */}
      <section id="masalah" className="section section-white">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Masalah yang Sering Terjadi</span>
            <h2 className="section-title">
              Bukan Kamu yang Kurang Pintar—Mungkin Metodenya yang Salah
            </h2>
            <p className="section-desc">
              Banyak siswa SMA dan mahasiswa kelelahan menjelang ujian karena memaksakan cara belajar
              yang tidak cocok dengan cara otaknya memproses informasi.
            </p>
          </div>

          <div className="grid-3">
            <article className="card card-muted">
              <div
                className="icon-box"
                style={{ backgroundColor: '#FEF2F2', color: '#DC2626' }}
              >
                <FileWarning size={22} />
              </div>
              <h3 className="card-title">Baca Berulang Tapi Cepat Menguap</h3>
              <p className="card-text">
                Menghabiskan 3 jam menatap buku paket atau slide dosen, tetapi saat ketemu soal PAS,
                UTBK, atau UTS langsung blank.
              </p>
            </article>

            <article className="card card-muted">
              <div
                className="icon-box"
                style={{ backgroundColor: '#FFFBEB', color: '#D97706' }}
              >
                <Compass size={22} />
              </div>
              <h3 className="card-title">Ikut-Ikutan Cara Belajar Teman</h3>
              <p className="card-text">
                Temanmu sukses dengan catatan aesthetic atau belajar bareng, tapi kamu malah susah
                fokus dan tidak menangkap inti materinya.
              </p>
            </article>

            <article className="card card-muted">
              <div
                className="icon-box"
                style={{ backgroundColor: '#EFF6FF', color: '#2563EB' }}
              >
                <Clock size={22} />
              </div>
              <h3 className="card-title">Kuis Lain Terlalu Panjang &amp; Ribet</h3>
              <p className="card-text">
                Kebanyakan tes gaya belajar punya puluhan soal kaku dan mewajibkan daftar akun dulu
                sebelum menampilkan hasilnya.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* MANFAAT SECTION */}
      <section id="manfaat" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Manfaat BelajarPas</span>
            <h2 className="section-title">
              Satu Kuis Singkat untuk Strategi Belajar Lebih Terarah
            </h2>
            <p className="section-desc">
              Dirancang khusus untuk kebutuhan akademik sehari-hari agar persiapan ujian terasa lebih
              ringan dan efektif.
            </p>
          </div>

          <div className="grid-3">
            <article className="card">
              <div
                className="icon-box"
                style={{ backgroundColor: '#EFF6FF', color: '#2563EB' }}
              >
                <Brain size={22} />
              </div>
              <h3 className="card-title">Kenali Peta Belajarmu</h3>
              <p className="card-text">
                Dapatkan persentase lengkap antara Visual, Auditori, dan Kinestetik sehingga kamu tahu
                kekuatan utamamu sekaligus gaya pendukungnya.
              </p>
            </article>

            <article className="card">
              <div
                className="icon-box"
                style={{ backgroundColor: '#F0FDFA', color: '#0D9488' }}
              >
                <CheckCircle2 size={22} />
              </div>
              <h3 className="card-title">Tips Praktis Siap Pakai</h3>
              <p className="card-text">
                Bukan sekadar label teori—setiap hasil dilengkapi 5 langkah konkret menghadapi ujian
                dan rekomendasi alat belajar yang relevan.
              </p>
            </article>

            <article className="card">
              <div
                className="icon-box"
                style={{ backgroundColor: '#FFFBEB', color: '#D97706' }}
              >
                <Layers size={22} />
              </div>
              <h3 className="card-title">Cepat &amp; Mudah Disimpan</h3>
              <p className="card-text">
                Selesai dalam 2 menit tanpa login. Kamu bisa langsung menyalin ringkasan hasil untuk
                disimpan di catatan HP atau dibagikan ke teman belajar.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* CARA KERJA SECTION */}
      <section id="cara-kerja" className="section section-white">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Cara Kerja</span>
            <h2 className="section-title">Cuma 3 Langkah Menuju Belajar Lebih Efektif</h2>
          </div>

          <div className="grid-3">
            <article className="card card-muted">
              <span className="step-number">1</span>
              <h3 className="card-title">Jawab 8 Skenario Belajar</h3>
              <p className="card-text">
                Pilih respon yang paling sesuai kebiasaanmu saat memahami bab baru, mencatat di kelas,
                hingga menghadapi H-1 ujian.
              </p>
            </article>

            <article className="card card-muted">
              <span className="step-number">2</span>
              <h3 className="card-title">Isi Nama &amp; Email Singkat</h3>
              <p className="card-text">
                Masukkan nama panggilan dan email untuk mempersonalisasi laporan hasilmu. Cukup
                simulasi tanpa login dan tanpa basis data.
              </p>
            </article>

            <article className="card card-muted">
              <span className="step-number">3</span>
              <h3 className="card-title">Lihat Profil &amp; Terapkan Tips</h3>
              <p className="card-text">
                Terima hasil gaya belajar dominanmu, rincian skor persentase, serta daftar tips
                belajar ujian yang bisa langsung dipraktikkan.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 3 GAYA BELAJAR PREVIEW */}
      <section id="gaya-belajar" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">3 Profil Belajar</span>
            <h2 className="section-title">Kamu Termasuk Tipe yang Mana?</h2>
            <p className="section-desc">
              Setiap orang bisa memakai ketiganya, namun selalu ada satu gaya dominan yang membuatmu
              memahami materi ujian jauh lebih cepat.
            </p>
          </div>

          <div className="grid-3">
            <article className="card">
              <span
                className="style-pill-badge"
                style={{ backgroundColor: '#EFF6FF', color: '#2563EB' }}
              >
                <Eye size={15} /> Visual
              </span>
              <h3 className="card-title">Paham Lewat Pola &amp; Gambar</h3>
              <p className="card-text">
                Mudah mengingat lewat diagram, mind-map, stabilo berwarna, dan tata letak catatan
                yang rapi.
              </p>
            </article>

            <article className="card">
              <span
                className="style-pill-badge"
                style={{ backgroundColor: '#F0FDFA', color: '#0D9488' }}
              >
                <Ear size={15} /> Auditori
              </span>
              <h3 className="card-title">Paham Lewat Suara &amp; Diskusi</h3>
              <p className="card-text">
                Cepat menangkap materi dari penjelasan lisan, membaca keras, voice note, dan tanya
                jawab kelompok.
              </p>
            </article>

            <article className="card">
              <span
                className="style-pill-badge"
                style={{ backgroundColor: '#FFFBEB', color: '#D97706' }}
              >
                <Hand size={15} /> Kinestetik
              </span>
              <h3 className="card-title">Paham Lewat Praktik &amp; Soal</h3>
              <p className="card-text">
                Belajar paling efektif saat langsung mencoba latihan soal, membuat flashcard fisik,
                dan simulasi ujian.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ SINGKAT */}
      <section className="section section-white">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Pertanyaan Umum</span>
            <h2 className="section-title">Yang Sering Ditanyakan Sebelum Mulai</h2>
          </div>

          <div className="faq-list">
            <div className="faq-item">
              <p className="faq-q">Apakah kuis ini cocok untuk siswa SMA maupun mahasiswa?</p>
              <p className="faq-a">
                Ya. Seluruh 8 skenario dirancang relevan untuk persiapan ulangan/PAS/UTBK di SMA
                maupun UTS/UAS/praktikum di bangku kuliah.
              </p>
            </div>
            <div className="faq-item">
              <p className="faq-q">Apakah saya harus membuat akun atau data saya disimpan?</p>
              <p className="faq-a">
                Tidak. Pengisian nama dan email sebelum hasil muncul hanya simulasi di browser untuk
                personalisasi tampilan dan tidak disimpan ke server atau basis data mana pun.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <h2 className="cta-banner-title">
              Siap Belajar Lebih Cerdas untuk Ujian Berikutnya?
            </h2>
            <p className="cta-banner-desc">
              Luangkan 2 menit sekarang untuk mengetahui gaya belajarmu dan ubah cara kamu
              menyiapkan materi mulai hari ini.
            </p>
            <button
              type="button"
              className="btn btn-white btn-lg"
              onClick={onStartQuiz}
            >
              Mulai Kuis 8 Pertanyaan
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>
            <strong>BelajarPas</strong> — Kuis Gaya Belajar untuk Siswa SMA &amp; Mahasiswa.
            Aplikasi mini demo tanpa penyimpanan data.
          </p>
        </div>
      </footer>
    </main>
  );
}
