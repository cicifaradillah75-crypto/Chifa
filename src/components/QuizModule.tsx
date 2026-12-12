import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { getAchievementCategory, QUIZ_QUESTIONS } from '../data/pancasilaData';
import { SilaEmblem } from './PancasilaEmblems';
import {
  playClickSound,
  playCorrectSound,
  playFanfareSound,
  playWrongSound,
} from '../utils/sound';

interface QuizModuleProps {
  studentName: string;
  soundEnabled: boolean;
  onCompleteQuiz: (score: number, correctCount: number, totalCount: number) => void;
  onBackToMenu: () => void;
  onGoToEvaluation: () => void;
}

export const QuizModule: React.FC<QuizModuleProps> = ({
  studentName,
  soundEnabled,
  onCompleteQuiz,
  onBackToMenu,
  onGoToEvaluation,
}) => {
  const [questionIdx, setQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showSummary, setShowSummary] = useState(false);

  const total = QUIZ_QUESTIONS.length;
  const currentQ = QUIZ_QUESTIONS[questionIdx];
  const chosenOption = answers[currentQ.id];
  const hasAnsweredCurrent = chosenOption !== undefined;

  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);
  const currentScore = Math.round((correctCount / total) * 100);

  const handleSelectOption = (optionIdx: number) => {
    if (hasAnsweredCurrent) return;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optionIdx }));
    if (optionIdx === currentQ.correctIndex) {
      playCorrectSound(soundEnabled);
    } else {
      playWrongSound(soundEnabled);
    }
  };

  const handleNext = () => {
    playClickSound(soundEnabled);
    if (questionIdx < total - 1) {
      setQuestionIdx((i) => i + 1);
    } else {
      const finalCorrect = QUIZ_QUESTIONS.reduce(
        (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
        0
      );
      const finalScore = Math.round((finalCorrect / total) * 100);
      setShowSummary(true);
      playFanfareSound(soundEnabled);
      onCompleteQuiz(finalScore, finalCorrect, total);
    }
  };

  const handlePrev = () => {
    playClickSound(soundEnabled);
    if (questionIdx > 0) {
      setQuestionIdx((i) => i - 1);
    } else {
      onBackToMenu();
    }
  };

  const handleRestartQuiz = () => {
    playClickSound(soundEnabled);
    setAnswers({});
    setQuestionIdx(0);
    setShowSummary(false);
  };

  if (showSummary) {
    const category = getAchievementCategory(currentScore);
    return (
      <div className="space-y-6">
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center mx-auto">
            <Trophy className="w-9 h-9 text-amber-500" />
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <p className="text-sm font-semibold text-blue-700">
              Hasil Kuis Interaktif Pendidikan Pancasila
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Selamat, {studentName}!
            </h1>
            <p className="text-base text-slate-600">
              Kamu telah menyelesaikan seluruh {total} soal pilihan ganda.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs font-semibold text-slate-500 mb-1">Skor Akhir</p>
              <p className="text-3xl font-extrabold text-blue-700 tabular-nums">{currentScore}</p>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
              <p className="text-xs font-semibold text-emerald-700 mb-1">Jawaban Benar</p>
              <p className="text-3xl font-extrabold text-emerald-700 tabular-nums">
                {correctCount} / {total}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-red-50 border border-red-200">
              <p className="text-xs font-semibold text-red-700 mb-1">Perlu Dipelajari Lagi</p>
              <p className="text-3xl font-extrabold text-red-700 tabular-nums">
                {total - correctCount}
              </p>
            </div>
          </div>

          <div className={`max-w-xl mx-auto p-5 rounded-2xl border ${category.colorClass}`}>
            <p className="text-xs font-bold uppercase tracking-wide mb-1">Kategori Pencapaian</p>
            <h2 className="text-xl font-extrabold mb-1">{category.title}</h2>
            <p className="text-sm leading-relaxed">{category.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestartQuiz}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Kuis</span>
            </button>
            <button
              type="button"
              onClick={onGoToEvaluation}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl cursor-pointer"
            >
              <Award className="w-4 h-4" />
              <span>Lanjut ke Evaluasi & Sertifikat</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    );
  }

  const letters = ['A', 'B', 'C', 'D'];
  const progressPercent = Math.round(((questionIdx + 1) / total) * 100);

  return (
    <div className="space-y-6">
      {/* Header Kuis & Skor Otomatis */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-red-700">
                Kuis Interaktif · {currentQ.tpCode} · Sila ke-{currentQ.silaRef}
              </p>
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tabular-nums">
                Soal {questionIdx + 1} dari {total}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-5 text-sm font-bold tabular-nums">
            <span className="text-emerald-700">Benar: {correctCount}</span>
            <span className="text-blue-700">Skor Sementara: {currentScore}</span>
          </div>
        </div>

        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-700 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Satu Soal per Halaman */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className={currentQ.imagePath ? 'lg:col-span-7 space-y-5' : 'lg:col-span-12 space-y-5'}>
            <div className="flex items-start gap-3">
              <SilaEmblem silaNumber={currentQ.silaRef} className="w-12 h-12 shrink-0" />
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                {currentQ.question}
              </h2>
            </div>

            <div className="space-y-3">
              {currentQ.options.map((opt, idx) => {
                const isSelected = chosenOption === idx;
                const isCorrect = idx === currentQ.correctIndex;
                let style =
                  'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-500 hover:bg-blue-50/40';
                if (hasAnsweredCurrent) {
                  if (isCorrect) {
                    style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                  } else if (isSelected && !isCorrect) {
                    style = 'bg-red-50 border-red-400 text-red-900';
                  } else {
                    style = 'bg-slate-50 border-slate-200 text-slate-500 opacity-75';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasAnsweredCurrent}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between gap-3 ${
                      hasAnsweredCurrent ? 'cursor-default' : 'cursor-pointer'
                    } ${style}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-white border border-slate-300 flex items-center justify-center text-sm font-extrabold text-slate-800 shrink-0">
                        {letters[idx]}
                      </span>
                      <span className="text-sm sm:text-base">{opt}</span>
                    </div>

                    {hasAnsweredCurrent && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                    {hasAnsweredCurrent && isSelected && !isCorrect && (
                      <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {currentQ.imagePath && (
            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src={currentQ.imagePath}
                alt={currentQ.imageAlt || 'Ilustrasi soal kuis Pendidikan Pancasila'}
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          )}
        </div>

        {/* Umpan Balik Langsung & Pembahasan Singkat */}
        {hasAnsweredCurrent && (
          <div
            className={`mt-6 p-4 sm:p-5 rounded-xl border ${
              chosenOption === currentQ.correctIndex
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-red-50 border-red-200 text-red-950'
            }`}
          >
            <div className="flex items-center gap-2 font-extrabold text-sm sm:text-base mb-1">
              {chosenOption === currentQ.correctIndex ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Benar! Jawabanmu tepat.</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                  <span>Kurang tepat! Jawaban yang benar adalah {letters[currentQ.correctIndex]}.</span>
                </>
              )}
            </div>
            <p className="text-sm leading-relaxed">
              <strong>Pembahasan: </strong>
              {currentQ.explanation}
            </p>
          </div>
        )}
      </section>

      {/* Tombol Kembali & Lanjut */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={handlePrev}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{questionIdx === 0 ? 'Kembali ke Menu' : 'Soal Sebelumnya'}</span>
        </button>

        <button
          type="button"
          disabled={!hasAnsweredCurrent}
          onClick={handleNext}
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 rounded-xl transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          <span>{questionIdx < total - 1 ? 'Soal Berikutnya' : 'Selesai & Lihat Nilai'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
