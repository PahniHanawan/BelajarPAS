import { useState } from 'react';
import {
  BarChart3,
  Check,
  Copy,
  Ear,
  Eye,
  Hand,
  Home,
  Info,
  Lightbulb,
  RotateCcw,
  Wrench,
} from 'lucide-react';
import { STYLE_PROFILES } from '../data/quizData';
import { formatShareText } from '../utils/scoring';

const STYLE_ICONS = {
  visual: Eye,
  auditory: Ear,
  kinesthetic: Hand,
};

const ORDERED_STYLES = ['visual', 'auditory', 'kinesthetic'];

export function ResultView({ lead, result, onRetakeQuiz, onGoHome }) {
  const [copyStatus, setCopyStatus] = useState('idle');
  const dominantProfile = STYLE_PROFILES[result.dominantStyle];
  const tiedProfile = result.tiedWith ? STYLE_PROFILES[result.tiedWith] : null;
  const DominantIcon = STYLE_ICONS[result.dominantStyle];

  const handleCopyResult = async () => {
    const shareText = formatShareText({ name: lead.name, result });

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareText);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = shareText;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 2500);
    } catch {
      setCopyStatus('error');
      setTimeout(() => setCopyStatus('idle'), 3000);
    }
  };

  return (
    <main className="app-stage">
      <div className="container-narrow">
        <article className="stage-card" aria-label="Hasil kuis gaya belajar">
          <div
            className="result-hero-banner"
            style={{
              backgroundColor: dominantProfile.softBg,
              borderColor: dominantProfile.borderColor,
            }}
          >
            <p className="result-greeting">
              Halo, <strong>{lead.name}</strong> ({lead.email})! Gaya belajarmu cenderung:
            </p>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                color: dominantProfile.accentColor,
              }}
            >
              <DominantIcon size={28} />
              <h1 className="result-style-title" style={{ marginBottom: 0 }}>
                {dominantProfile.label}
              </h1>
            </div>

            <p style={{ fontWeight: 600, marginTop: '10px', color: 'var(--text)' }}>
              {dominantProfile.tagline}
            </p>
            <p className="card-text" style={{ marginTop: '8px' }}>
              {dominantProfile.description}
            </p>

            {tiedProfile && (
              <div className="tie-notice">
                <Info size={16} color={dominantProfile.accentColor} style={{ flexShrink: 0 }} />
                <span>
                  Skor <strong>{dominantProfile.label}</strong> dan{' '}
                  <strong>{tiedProfile.label}</strong> kamu imbang; kecenderungan strategis ujianmu
                  paling mengarah ke <strong>{dominantProfile.label}</strong>.
                </span>
              </div>
            )}
          </div>

          {/* Breakdown Skor V / A / K */}
          <section className="result-section" style={{ marginTop: 0, paddingTop: 0, borderTop: 'none' }}>
            <h2 className="result-section-title">
              <BarChart3 size={19} color="var(--primary)" />
              Komposisi Gaya Belajarmu
            </h2>

            <div className="preview-bar-list" style={{ marginBottom: 0 }}>
              {ORDERED_STYLES.map((styleKey) => {
                const profile = STYLE_PROFILES[styleKey];
                const pct = result.percentages[styleKey];
                const rawScore = result.scores[styleKey];

                return (
                  <div key={styleKey} className="preview-bar-row">
                    <div className="preview-bar-label">
                      <span>
                        {profile.label}{' '}
                        <span style={{ color: 'var(--text-subtle)', fontWeight: 500 }}>
                          ({rawScore}/8 soal)
                        </span>
                      </span>
                      <span style={{ color: profile.accentColor }}>{pct}%</span>
                    </div>
                    <div className="bar-track">
                      <div
                        className="bar-fill"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: profile.accentColor,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Tips Taktis Ujian */}
          <section className="result-section">
            <h2 className="result-section-title">
              <Lightbulb size={19} color={dominantProfile.accentColor} />
              Tips Persiapan Ujian &amp; Akademik untuk Tipe {dominantProfile.label}
            </h2>

            <ol className="tips-list">
              {dominantProfile.examTips.map((tip, index) => (
                <li key={index} className="tip-item">
                  <span
                    className="tip-num"
                    style={{ backgroundColor: dominantProfile.accentColor }}
                  >
                    {index + 1}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Rekomendasi Alat Belajar */}
          <section className="result-section">
            <h2 className="result-section-title">
              <Wrench size={19} color="var(--secondary)" />
              Media &amp; Kebiasaan Belajar yang Cocok
            </h2>

            <div className="tools-grid">
              {dominantProfile.studyTools.map((tool, index) => (
                <div key={index} className="tool-chip">
                  <Check size={16} color={dominantProfile.accentColor} style={{ flexShrink: 0 }} />
                  <span>{tool}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Action Buttons */}
          <div className="result-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleCopyResult}
            >
              {copyStatus === 'copied' ? (
                <>
                  <Check size={17} />
                  Berhasil Disalin!
                </>
              ) : (
                <>
                  <Copy size={17} />
                  {copyStatus === 'error' ? 'Gagal Menyalin Otomatis' : 'Salin Ringkasan Hasil'}
                </>
              )}
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={onRetakeQuiz}
            >
              <RotateCcw size={17} />
              Ulangi Kuis
            </button>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={onGoHome}
            >
              <Home size={17} />
              Kembali ke Landing Page
            </button>
          </div>
        </article>
      </div>
    </main>
  );
}
