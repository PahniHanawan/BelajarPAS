import { BookOpenCheck, ArrowRight, Home } from 'lucide-react';

const STEP_LABELS = {
  quiz: 'Langkah 1/3 • Kuis 8 Soal',
  'lead-form': 'Langkah 2/3 • Isi Data Singkat',
  result: 'Langkah 3/3 • Hasil Belajar',
};

export function Navbar({ currentView, onGoHome, onStartQuiz }) {
  const isLanding = currentView === 'landing';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          type="button"
          className="brand-btn"
          onClick={onGoHome}
          aria-label="Kembali ke beranda BelajarPas"
        >
          <span className="brand-mark" aria-hidden="true">
            <BookOpenCheck size={20} />
          </span>
          <span>
            <span className="brand-title">BelajarPas</span>
            <span className="brand-sub">Kuis Gaya Belajar</span>
          </span>
        </button>

        {isLanding ? (
          <>
            <nav className="nav-links" aria-label="Navigasi halaman">
              <a className="nav-link" href="#masalah">
                Masalah
              </a>
              <a className="nav-link" href="#manfaat">
                Manfaat
              </a>
              <a className="nav-link" href="#cara-kerja">
                Cara Kerja
              </a>
              <a className="nav-link" href="#gaya-belajar">
                3 Tipe Belajar
              </a>
            </nav>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={onStartQuiz}
            >
              Mulai Kuis
              <ArrowRight size={16} />
            </button>
          </>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span className="nav-step-pill">{STEP_LABELS[currentView]}</span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={onGoHome}
            >
              <Home size={16} />
              Beranda
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
