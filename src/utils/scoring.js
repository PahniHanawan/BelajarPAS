import { STYLE_PROFILES, TIE_BREAKER_ORDER } from '../data/quizData.js';

/**
 * Hitung skor, persentase tepat 100%, dan gaya belajar dominan
 * dengan tie-breaker deterministik berdasarkan soal prioritas [8, 5, 1].
 */
export function calculateLearningStyle(answers) {
  const scores = {
    visual: 0,
    auditory: 0,
    kinesthetic: 0,
  };

  Object.values(answers).forEach((style) => {
    if (scores[style] !== undefined) {
      scores[style] += 1;
    }
  });

  const total = Object.values(scores).reduce((sum, val) => sum + val, 0) || 1;

  const maxScore = Math.max(scores.visual, scores.auditory, scores.kinesthetic);
  const topCandidates = Object.keys(scores).filter((key) => scores[key] === maxScore);

  let dominantStyle = topCandidates[0];
  let tiedWith = null;

  if (topCandidates.length > 1) {
    for (const qId of TIE_BREAKER_ORDER) {
      const answerStyle = answers[qId];
      if (answerStyle && topCandidates.includes(answerStyle)) {
        dominantStyle = answerStyle;
        break;
      }
    }
    tiedWith = topCandidates.find((key) => key !== dominantStyle) || null;
  }

  // Largest remainder method agar total persentase selalu tepat 100%,
  // memprioritaskan dominantStyle saat remainder sama.
  const rawEntries = Object.entries(scores).map(([key, count]) => {
    const exact = (count / total) * 100;
    const floored = Math.floor(exact);
    return {
      key,
      floored,
      remainder: exact - floored,
    };
  });

  const remaining = 100 - rawEntries.reduce((sum, item) => sum + item.floored, 0);
  const sortedForRemainder = [...rawEntries].sort((a, b) => {
    if (Math.abs(b.remainder - a.remainder) > 1e-9) {
      return b.remainder - a.remainder;
    }
    if (a.key === dominantStyle) return -1;
    if (b.key === dominantStyle) return 1;
    return 0;
  });

  for (let i = 0; i < remaining; i += 1) {
    sortedForRemainder[i].floored += 1;
  }

  const percentages = {};
  rawEntries.forEach((item) => {
    percentages[item.key] = item.floored;
  });

  return {
    dominantStyle,
    tiedWith,
    scores,
    percentages,
  };
}

/**
 * Validasi input nama & email dummy di sisi klien.
 */
export function validateLeadForm({ name, email }) {
  const errors = {};
  const trimmedName = (name || '').trim();
  const trimmedEmail = (email || '').trim();

  if (!trimmedName) {
    errors.name = 'Nama wajib diisi terlebih dahulu.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Nama minimal terdiri dari 2 karakter.';
  } else if (trimmedName.length > 60) {
    errors.name = 'Nama maksimal 60 karakter.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail) {
    errors.email = 'Email wajib diisi sebelum hasil ditampilkan.';
  } else if (!emailRegex.test(trimmedEmail)) {
    errors.email = 'Masukkan format email yang valid (contoh: nama@email.com).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    cleaned: {
      name: trimmedName,
      email: trimmedEmail,
    },
  };
}

/**
 * Susun ringkasan hasil untuk tombol Salin Hasil.
 */
export function formatShareText({ name, result }) {
  const profile = STYLE_PROFILES[result.dominantStyle];
  const tipsPreview = profile.examTips
    .slice(0, 3)
    .map((tip, idx) => `${idx + 1}. ${tip}`)
    .join('\n');

  return [
    `Hasil Kuis Gaya Belajar BelajarPas — ${name}`,
    `Gaya Belajar Dominan: ${profile.label}`,
    `Rincian Skor: Visual ${result.percentages.visual}% | Auditori ${result.percentages.auditory}% | Kinestetik ${result.percentages.kinesthetic}%`,
    '',
    'Tips Utama Persiapan Ujian:',
    tipsPreview,
    '',
    'Coba kuisnya di BelajarPas!',
  ].join('\n');
}
