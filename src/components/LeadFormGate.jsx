import { useState } from 'react';
import { ArrowLeft, ArrowRight, LockKeyhole, Sparkles } from 'lucide-react';
import { validateLeadForm } from '../utils/scoring';

export function LeadFormGate({ initialLead, onBackToQuiz, onSubmitLead }) {
  const [name, setName] = useState(initialLead?.name || '');
  const [email, setEmail] = useState(initialLead?.email || '');
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();
    const validation = validateLeadForm({ name, email });

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    onSubmitLead({
      name: validation.cleaned.name,
      email: validation.cleaned.email,
      submittedAt: new Date().toISOString(),
    });
  };

  return (
    <main className="app-stage">
      <div className="container-narrow">
        <section className="stage-card" aria-label="Formulir sebelum melihat hasil">
          <span className="context-tag">
            <Sparkles size={14} />
            8 dari 8 pertanyaan selesai!
          </span>

          <h1 className="quiz-question" style={{ marginBottom: '10px' }}>
            Masukkan Nama &amp; Email untuk Membuka Hasilmu
          </h1>
          <p className="card-text">
            Kami akan menyusun profil gaya belajar dominan (Visual, Auditori, atau Kinestetik),
            rincian skor, serta tips belajar khusus ujian untukmu.
          </p>

          <form className="form-stack" onSubmit={handleSubmit} noValidate>
            <div className="field-group">
              <label className="field-label" htmlFor="lead-name">
                Nama Panggilan / Lengkap
              </label>
              <input
                id="lead-name"
                type="text"
                className={`field-input ${errors.name ? 'has-error' : ''}`}
                placeholder="Contoh: Raka Pratama"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                }}
                autoComplete="name"
                required
              />
              {errors.name && (
                <span className="field-error" role="alert">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="lead-email">
                Email Aktif
              </label>
              <input
                id="lead-email"
                type="email"
                className={`field-input ${errors.email ? 'has-error' : ''}`}
                placeholder="Contoh: raka@kampus.ac.id"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                }}
                autoComplete="email"
                required
              />
              {errors.email && (
                <span className="field-error" role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="privacy-note">
              <LockKeyhole size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>
                <strong>Catatan simulasi:</strong> Isian nama &amp; email bersifat dummy untuk
                personalisasi halaman hasil. Data tidak dikirim ke server atau disimpan ke basis
                data.
              </span>
            </div>

            <div className="stage-footer-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onBackToQuiz}
              >
                <ArrowLeft size={17} />
                Ubah Jawaban
              </button>

              <button type="submit" className="btn btn-primary">
                Buka Hasil Saya
                <ArrowRight size={17} />
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
