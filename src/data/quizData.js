export const QUIZ_QUESTIONS = [
  {
    id: 1,
    contextTag: 'Memahami Bab Baru',
    question:
      'Saat mulai mempelajari bab baru yang cukup padat untuk ujian minggu depan, cara mana yang paling cepat membuatmu paham?',
    options: [
      {
        id: 'q1-v',
        text: 'Melihat diagram, peta konsep, atau rangkuman berwarna yang merangkum alur materinya.',
        style: 'visual',
      },
      {
        id: 'q1-a',
        text: 'Mendengarkan penjelasan guru/dosen, video kuliah, atau berdiskusi lisan bersama teman.',
        style: 'auditory',
      },
      {
        id: 'q1-k',
        text: 'Langsung mencoba mengerjakan contoh soal atau mempraktikkan langkahnya sambil mencatat singkat.',
        style: 'kinesthetic',
      },
    ],
  },
  {
    id: 2,
    contextTag: 'Mencatat Materi',
    question:
      'Saat mengikuti kelas atau membaca modul kuliah/sekolah, seperti apa gaya catatan yang paling membantumu saat mengulang materi?',
    options: [
      {
        id: 'q2-a',
        text: 'Merekam poin penjelasan penting atau menulis ulang kalimat dengan kata-kata seperti sedang bercerita.',
        style: 'auditory',
      },
      {
        id: 'q2-k',
        text: 'Menulis poin singkat sambil membuat kartu soal/latihan yang bisa dibolak-balik saat belajar.',
        style: 'kinesthetic',
      },
      {
        id: 'q2-v',
        text: 'Menghias catatan dengan stabilo berbeda warna, panah penghubung, tabel, atau sketsa kecil.',
        style: 'visual',
      },
    ],
  },
  {
    id: 3,
    contextTag: 'Mengingat Istilah & Rumus',
    question:
      'Ketika harus menghafal banyak istilah, definisi, atau rumus untuk PAS/UTS/UAS, trik mana yang paling manjur untukmu?',
    options: [
      {
        id: 'q3-k',
        text: 'Menulisnya berulang kali di kertas buram sambil langsung menerapkannya ke latihan soal.',
        style: 'kinesthetic',
      },
      {
        id: 'q3-v',
        text: 'Membayangkan letak rumus di halaman buku atau membuat poster tempel di meja belajar.',
        style: 'visual',
      },
      {
        id: 'q3-a',
        text: 'Mengucapkannya keras-keras, membuat singkatan berirama, atau menjelaskannya ke diri sendiri.',
        style: 'auditory',
      },
    ],
  },
  {
    id: 4,
    contextTag: 'Belajar Kelompok',
    question:
      'Saat belajar bareng teman menjelang ujian, peran apa yang paling sering dan nyaman kamu lakukan?',
    options: [
      {
        id: 'q4-v',
        text: 'Menggambar skema materi di papan tulis/kertas agar semua orang bisa melihat gambar besarnya.',
        style: 'visual',
      },
      {
        id: 'q4-k',
        text: 'Mengajak simulasi kuis cepat atau membagi soal latihan untuk dikerjakan bersama-sama.',
        style: 'kinesthetic',
      },
      {
        id: 'q4-a',
        text: 'Membahas materi lewat tanya jawab lisan dan saling menjelaskan bagian yang belum dimengerti.',
        style: 'auditory',
      },
    ],
  },
  {
    id: 5,
    contextTag: 'Mengatasi Materi Sulit',
    question:
      'Kamu mentok di satu topik yang sangat susah dipahami padahal ujian sudah dekat. Apa reaksi pertamamu?',
    options: [
      {
        id: 'q5-a',
        text: 'Mencari penjelasan audio/video yang membahas langkah demi langkah atau menelepon teman untuk bertanya.',
        style: 'auditory',
      },
      {
        id: 'q5-v',
        text: 'Mencari infografik, grafik alur, atau ilustrasi visual supaya terbayang hubungannya.',
        style: 'visual',
      },
      {
        id: 'q5-k',
        text: 'Mencari studi kasus nyata, simulasi interaktif, atau membongkar kunci jawaban soal langkah demi langkah.',
        style: 'kinesthetic',
      },
    ],
  },
  {
    id: 6,
    contextTag: 'Menjaga Fokus Belajar',
    question:
      'Kondisi lingkungan belajar seperti apa yang membuat konsentrasimu bertahan paling lama?',
    options: [
      {
        id: 'q6-k',
        text: 'Bisa bebas bergerak sesekali, ganti posisi duduk, atau memakai jeda singkat setelah selesai 1 set soal.',
        style: 'kinesthetic',
      },
      {
        id: 'q6-a',
        text: 'Suasana tenang tanpa obrolan mengganggu, atau ditemani suara bacaan sendiri saat mereview materi.',
        style: 'auditory',
      },
      {
        id: 'q6-v',
        text: 'Meja belajar rapi, pencahayaan terang, dan materi tertata jelas di layar atau kertas.',
        style: 'visual',
      },
    ],
  },
  {
    id: 7,
    contextTag: 'Mengukur Kesiapan Ujian',
    question:
      'Bagaimana cara kamu memastikan bahwa kamu benar-benar sudah siap menghadapi soal ujian besok?',
    options: [
      {
        id: 'q7-v',
        text: 'Melihat ulang seluruh mind-map atau ringkasan satu halaman dan memastikan semua bagian terbayang jelas.',
        style: 'visual',
      },
      {
        id: 'q7-k',
        text: 'Mengerjakan paket tryout/soal tahun lalu dengan batas waktu sungguhan seperti ujian asli.',
        style: 'kinesthetic',
      },
      {
        id: 'q7-a',
        text: 'Mencoba menjelaskan ulang seluruh poin penting dengan suara lantang tanpa melihat buku.',
        style: 'auditory',
      },
    ],
  },
  {
    id: 8,
    contextTag: 'Strategi H-1 Ujian',
    question:
      'Malam sebelum ujian (H-1), kamu hanya punya waktu 60 menit untuk review akhir. Apa yang kamu pilih?',
    options: [
      {
        id: 'q8-a',
        text: 'Membaca keras-keras poin kunci atau mendengarkan rekaman ringkasan materi sambil bersantai.',
        style: 'auditory',
      },
      {
        id: 'q8-v',
        text: 'Memindai cepat catatan berwarna, tabel perbandingan, dan diagram inti yang sudah dibuat.',
        style: 'visual',
      },
      {
        id: 'q8-k',
        text: 'Mengerjakan 10–15 soal pilihan paling sering keluar atau latihan kilat dengan flashcard.',
        style: 'kinesthetic',
      },
    ],
  },
];

export const STYLE_PROFILES = {
  visual: {
    key: 'visual',
    label: 'Visual',
    tagline: 'Menyerap materi paling cepat lewat gambar, pola, tata letak, dan pemetaan konsep.',
    description:
      'Otakmu bekerja paling optimal ketika informasi disusun secara terstruktur dan mudah dilihat mata. Dibandingkan paragraf panjang yang monoton, kamu jauh lebih cepat mengingat materi ujian saat disajikan dalam bentuk diagram, tabel perbandingan, kode warna, dan mind-map.',
    accentColor: '#2563EB',
    softBg: '#EFF6FF',
    borderColor: '#BFDBFE',
    examTips: [
      'Ubah modul atau slide dosen/guru yang penuh teks menjadi mind-map satu halaman per bab.',
      'Gunakan 3 warna stabilo dengan aturan konsisten (misal: kuning = definisi, biru = rumus, merah muda = jebakan soal).',
      'Buat tabel perbandingan untuk materi yang sering tertukar saat ujian (seperti teori, periode, atau rumus mirip).',
      'Tempel lembar ringkasan berisi diagram kunci di area yang sering kamu lihat 3 hari sebelum ujian.',
      'Saat membaca soal ujian yang panjang, garis bawahi kata kunci agar pola pertanyaannya langsung terlihat.',
    ],
    studyTools: [
      'Mind-map & Flowchart per bab',
      'Catatan kode warna (Color-coding)',
      'Tabel perbandingan & Infografik ringkas',
    ],
  },
  auditory: {
    key: 'auditory',
    label: 'Auditori',
    tagline: 'Mengunci pemahaman paling kuat lewat penjelasan lisan, diskusi, dan pengulangan suara.',
    description:
      'Kamu memproses konsep akademik paling efektif melalui pendengaran dan dialog. Mendengarkan alur penjelasan yang runtut atau menyuarakan ulang materi dengan bahasamu sendiri membuat ingatan bertahan lebih lama saat mengerjakan soal ujian.',
    accentColor: '#0D9488',
    softBg: '#F0FDFA',
    borderColor: '#99F6E4',
    examTips: [
      'Terapkan teknik Feynman lisan: jelaskan ulang materi yang baru dibaca dengan suara lantang seolah mengajari teman.',
      'Rekam ringkasan materi berdurasi 3–5 menit dengan suaramu sendiri lalu putar ulang saat perjalanan atau H-1 ujian.',
      'Jadwalkan sesi belajar kelompok singkat (30 menit) khusus untuk saling tanya-jawab dan menguji argumen.',
      'Saat belajar dari teks padat, baca bagian penting dengan pelafalan jelas agar ritme kalimatnya menempel di ingatan.',
      'Ubah daftar istilah atau urutan proses rumit menjadi akronim atau frasa berirama yang mudah diucapkan.',
    ],
    studyTools: [
      'Teknik Feynman (jelaskan ulang lisan)',
      'Voice note ringkasan materi pribadi',
      'Diskusi tanya-jawab & Podcast materi',
    ],
  },
  kinesthetic: {
    key: 'kinesthetic',
    label: 'Kinestetik',
    tagline: 'Paling cepat paham lewat praktik langsung, latihan soal, simulasi, dan aktivitas aktif.',
    description:
      'Kamu belajar paling maksimal ketika terlibat langsung secara fisik dan aktif memproses masalah. Membaca teori berjam-jam tanpa aksi membuatmu cepat jenuh, tetapi langsung mengerjakan soal, simulasi, atau menulis ulang membuat konsep langsung terkunci.',
    accentColor: '#D97706',
    softBg: '#FFFBEB',
    borderColor: '#FDE68A',
    examTips: [
      'Mulai sesi belajar langsung dengan mengerjakan 5 soal pemanasan untuk memetakan bagian mana yang belum dikuasai.',
      'Gunakan flashcard fisik untuk menguji diri sendiri secara aktif sambil berpindah posisi atau berjalan ringan.',
      'Terapkan siklus belajar aktif 25 menit fokus latihan soal + 5 menit istirahat bergerak (Pomodoro aktif).',
      'Tulis ulang langkah penyelesaian soal sulit dengan tangan di kertas buram, jangan hanya membaca kunci jawabannya.',
      'Lakukan simulasi tryout dengan timer sungguhan agar tubuh dan pikiran terbiasa dengan ritme ujian.',
    ],
    studyTools: [
      'Bank soal & Simulasi tryout berwaktu',
      'Flashcard fisik & Kertas buram coretan',
      'Siklus Pomodoro + Belajar aktif',
    ],
  },
};

export const TIE_BREAKER_ORDER = [8, 5, 1];
