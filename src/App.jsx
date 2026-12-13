import { useMemo, useState } from 'react';
import { QUIZ_QUESTIONS } from './data/quizData';
import { calculateLearningStyle } from './utils/scoring';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { QuizFlow } from './components/QuizFlow';
import { LeadFormGate } from './components/LeadFormGate';
import { ResultView } from './components/ResultView';

export function App() {
  const [view, setView] = useState('landing');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [lead, setLead] = useState({ name: '', email: '', submittedAt: '' });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartQuiz = () => {
    setView('quiz');
    setCurrentIndex(0);
    setAnswers({});
    scrollToTop();
  };

  const handleGoHome = () => {
    setView('landing');
    scrollToTop();
  };

  const handleSelectAnswer = (questionId, style) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: style,
    }));
  };

  const handleNextQuestion = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      scrollToTop();
    } else {
      setView('lead-form');
      scrollToTop();
    }
  };

  const handlePrevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      scrollToTop();
    } else {
      setView('landing');
      scrollToTop();
    }
  };

  const handleSubmitLead = (leadData) => {
    setLead(leadData);
    setView('result');
    scrollToTop();
  };

  const answeredCount = Object.keys(answers).length;
  const isQuizComplete = answeredCount === QUIZ_QUESTIONS.length;

  const result = useMemo(() => {
    if (!isQuizComplete) return null;
    return calculateLearningStyle(answers);
  }, [answers, isQuizComplete]);

  // Guard state: cegah masuk ke form/result jika kuis belum lengkap
  const activeView = (() => {
    if (view === 'result' && (!isQuizComplete || !lead.name || !lead.email)) {
      return isQuizComplete ? 'lead-form' : 'quiz';
    }
    if (view === 'lead-form' && !isQuizComplete) {
      return 'quiz';
    }
    return view;
  })();

  return (
    <div>
      <Navbar
        currentView={activeView}
        onGoHome={handleGoHome}
        onStartQuiz={handleStartQuiz}
      />

      {activeView === 'landing' && (
        <LandingPage onStartQuiz={handleStartQuiz} />
      )}

      {activeView === 'quiz' && (
        <QuizFlow
          questions={QUIZ_QUESTIONS}
          currentIndex={currentIndex}
          answers={answers}
          onSelectAnswer={handleSelectAnswer}
          onNext={handleNextQuestion}
          onPrev={handlePrevQuestion}
        />
      )}

      {activeView === 'lead-form' && (
        <LeadFormGate
          initialLead={lead}
          onBackToQuiz={() => {
            setCurrentIndex(QUIZ_QUESTIONS.length - 1);
            setView('quiz');
            scrollToTop();
          }}
          onSubmitLead={handleSubmitLead}
        />
      )}

      {activeView === 'result' && result && (
        <ResultView
          lead={lead}
          result={result}
          onRetakeQuiz={handleStartQuiz}
          onGoHome={handleGoHome}
        />
      )}
    </div>
  );
}

export default App;
