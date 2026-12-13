import { useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

const OPTION_LETTERS = ['A', 'B', 'C'];

export function QuizFlow({
  questions,
  currentIndex,
  answers,
  onSelectAnswer,
  onNext,
  onPrev,
}) {
  const [validationError, setValidationError] = useState('');
  const question = questions[currentIndex];
  const selectedStyle = answers[question.id] || '';
  const totalQuestions = questions.length;
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);
  const isLastQuestion = currentIndex === totalQuestions - 1;

  const handleOptionClick = (style) => {
    setValidationError('');
    onSelectAnswer(question.id, style);
  };

  const handleNextClick = () => {
    if (!selectedStyle) {
      setValidationError('Pilih salah satu jawaban terlebih dahulu untuk melanjutkan.');
      return;
    }
    setValidationError('');
    onNext();
  };

  return (
    <main className="app-stage">
      <div className="container-narrow">
        <section className="stage-card" aria-label="Kuis gaya belajar BelajarPas">
          <div className="quiz-progress-meta">
            <span>
              Pertanyaan {currentIndex + 1} dari {totalQuestions}
            </span>
            <span>{progressPercent}% selesai</span>
          </div>

          <div
            className="quiz-progress-track"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="quiz-progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <span className="context-tag">
            <Sparkles size={14} />
            Skenario: {question.contextTag}
          </span>

          <h1 className="quiz-question">{question.question}</h1>

          <div className="options-list" role="radiogroup" aria-label={question.question}>
            {question.options.map((option, idx) => {
              const isSelected = selectedStyle === option.style;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`option-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleOptionClick(option.style)}
                >
                  <span className="option-letter">{OPTION_LETTERS[idx]}</span>
                  <span>{option.text}</span>
                </button>
              );
            })}
          </div>

          {validationError && (
            <p className="field-error" style={{ marginBottom: '14px' }} role="alert">
              {validationError}
            </p>
          )}

          <div className="stage-footer-actions">
            <button type="button" className="btn btn-secondary" onClick={onPrev}>
              <ArrowLeft size={17} />
              {currentIndex === 0 ? 'Ke Beranda' : 'Sebelumnya'}
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={handleNextClick}
            >
              {isLastQuestion ? 'Lanjut ke Hasil' : 'Selanjutnya'}
              <ArrowRight size={17} />
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
