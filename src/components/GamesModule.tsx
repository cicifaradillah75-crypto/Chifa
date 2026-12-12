import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Gamepad2,
  HelpCircle,
  Layers,
  RotateCcw,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  CAPAIAN_PEMBELAJARAN,
  GAME_CURRICULUM_META,
  HERO_IMAGE,
  IMG_BERBAGI,
  IMG_GOTONG_ROYONG,
  IMG_MUSYAWARAH,
  IMG_TOLERANSI,
} from '../data/pancasilaData';
import { GameId } from '../types/learning';
import { SilaEmblem } from './PancasilaEmblems';
import {
  playClickSound,
  playCorrectSound,
  playFanfareSound,
  playWrongSound,
} from '../utils/sound';

interface GamesModuleProps {
  gameScores: Partial<Record<GameId, number>>;
  soundEnabled: boolean;
  onSaveGameScore: (gameId: GameId, score: number) => void;
  onBackToMenu: () => void;
  onGoToQuiz: () => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ==========================================================================
   GAME 1: COCOKKAN GAMBAR & SILA
   ========================================================================== */
const MATCH_ITEMS = [
  { sila: 1, symbol: 'Bintang Emas', answer: 'Sila 1 · Berdoa & menghargai ibadah teman' },
  { sila: 2, symbol: 'Rantai Emas', answer: 'Sila 2 · Menolong teman yang terjatuh' },
  { sila: 3, symbol: 'Pohon Beringin', answer: 'Sila 3 · Gotong royong & menjaga persatuan' },
  { sila: 4, symbol: 'Kepala Banteng', answer: 'Sila 4 · Musyawarah memilih ketua kelas' },
  { sila: 5, symbol: 'Padi dan Kapas', answer: 'Sila 5 · Bersikap adil & gemar menabung' },
];

const MatchGame: React.FC<{ soundEnabled: boolean; onFinish: (score: number) => void }> = ({
  soundEnabled,
  onFinish,
}) => {
  const [rightOptions, setRightOptions] = useState(() => shuffleArray(MATCH_ITEMS));
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [matchedSilas, setMatchedSilas] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleReset = () => {
    playClickSound(soundEnabled);
    setRightOptions(shuffleArray(MATCH_ITEMS));
    setSelectedLeft(null);
    setMatchedSilas([]);
    setMistakes(0);
    setFeedback(null);
  };

  const handlePickRight = (targetSila: number) => {
    if (selectedLeft === null || matchedSilas.includes(targetSila)) return;
    if (selectedLeft === targetSila) {
      const nextMatched = [...matchedSilas, targetSila];
      setMatchedSilas(nextMatched);
      setSelectedLeft(null);
      setFeedback({ ok: true, text: `Tepat! Pasangan Sila ke-${targetSila} cocok.` });
      if (nextMatched.length === MATCH_ITEMS.length) {
        const finalScore = Math.max(60, 100 - mistakes * 8);
        playFanfareSound(soundEnabled);
        onFinish(finalScore);
      } else {
        playCorrectSound(soundEnabled);
      }
    } else {
      playWrongSound(soundEnabled);
      setMistakes((m) => m + 1);
      setFeedback({ ok: false, text: 'Belum cocok! Perhatikan kembali lambang dan contohnya.' });
      setSelectedLeft(null);
    }
  };

  const allDone = matchedSilas.length === MATCH_ITEMS.length;
  const computedScore = Math.max(60, 100 - mistakes * 8);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
        <p className="text-sm text-slate-700 font-medium">
          Langkah: Klik satu <strong>Lambang Sila</strong> di kiri, lalu klik{' '}
          <strong>Pasangan Jawabannya</strong> di kanan.
        </p>
        <div className="flex items-center gap-4 text-sm font-bold tabular-nums">
          <span className="text-emerald-700">
            Cocok: {matchedSilas.length}/{MATCH_ITEMS.length}
          </span>
          <span className="text-slate-600">Kesalahan: {mistakes}</span>
        </div>
      </div>

      {feedback && (
        <div
          className={`p-3.5 rounded-xl border text-sm font-semibold flex items-center gap-2 ${
            feedback.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-red-50 border-red-200 text-red-900'
          }`}
        >
          {feedback.ok ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <XCircle className="w-4 h-4 text-red-600 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Kiri: Lambang Gambar */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-bold text-slate-800">1. Pilih Lambang Gambar</h3>
          {MATCH_ITEMS.map((item) => {
            const isMatched = matchedSilas.includes(item.sila);
            const isSelected = selectedLeft === item.sila;
            return (
              <button
                key={item.sila}
                type="button"
                disabled={isMatched}
                onClick={() => {
                  playClickSound(soundEnabled);
                  setSelectedLeft(item.sila);
                }}
                className={`w-full p-3 rounded-xl border flex items-center gap-3.5 text-left transition-all cursor-pointer ${
                  isMatched
                    ? 'bg-emerald-50 border-emerald-300 opacity-75 cursor-default'
                    : isSelected
                      ? 'bg-blue-50 border-blue-600 ring-2 ring-blue-200'
                      : 'bg-white border-slate-200 hover:border-blue-400'
                }`}
              >
                <SilaEmblem silaNumber={item.sila} className="w-12 h-12 shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-900">{item.symbol}</p>
                  <p className="text-xs text-slate-500">
                    {isMatched ? 'Sudah dipasangkan' : 'Klik untuk memilih'}
                  </p>
                </div>
                {isMatched && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Kanan: Jawaban Sila & Contoh */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-bold text-slate-800">2. Klik Jawaban yang Sesuai</h3>
          {rightOptions.map((item) => {
            const isMatched = matchedSilas.includes(item.sila);
            return (
              <button
                key={item.sila}
                type="button"
                disabled={isMatched || selectedLeft === null}
                onClick={() => handlePickRight(item.sila)}
                className={`w-full min-h-[74px] p-4 rounded-xl border text-left transition-all flex items-center justify-between gap-3 ${
                  isMatched
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900 cursor-default'
                    : selectedLeft !== null
                      ? 'bg-white border-blue-300 hover:bg-blue-50 hover:border-blue-600 cursor-pointer'
                      : 'bg-slate-50 border-slate-200 text-slate-600 cursor-not-allowed'
                }`}
              >
                <span className="text-sm font-semibold">{item.answer}</span>
                {isMatched && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {allDone && (
        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Trophy className="w-8 h-8 text-amber-500 shrink-0" />
            <div>
              <h3 className="text-lg font-extrabold text-emerald-950">
                Hebat! Semua Lambang Cocok (Skor: {computedScore})
              </h3>
              <p className="text-sm text-emerald-800">
                Kamu berhasil mencapai TP 1 & TP 2 dengan tepat.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-emerald-900 bg-white border border-emerald-300 hover:bg-emerald-100 rounded-xl cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Main Lagi</span>
          </button>
        </div>
      )}
    </div>
  );
};

/* ==========================================================================
   GAME 2: TEBAK GAMBAR PERILAKU PANCASILA
   ========================================================================== */
const GUESS_ROUNDS = [
  {
    id: 1,
    imagePath: IMG_TOLERANSI,
    clue: 'Anak-anak berbeda agama berjalan rukun bersama menuju sekolah dan tempat ibadah masing-masing.',
    options: [
      'Sila ke-1 · Ketuhanan Yang Maha Esa',
      'Sila ke-4 · Permusyawaratan',
      'Sila ke-5 · Keadilan Sosial',
      'Sila ke-2 · Kemanusiaan',
    ],
    correctIndex: 0,
    explanation: 'Toleransi dan saling menghormati teman berbeda agama adalah inti Sila ke-1.',
  },
  {
    id: 2,
    imagePath: IMG_BERBAGI,
    clue: 'Siswa membantu teman yang bukunya jatuh berserakan dan berbagi bekal di bangku taman.',
    options: [
      'Sila ke-4 · Kerakyatan',
      'Sila ke-2 · Kemanusiaan yang Adil dan Beradab',
      'Sila ke-1 · Ketuhanan',
      'Sila ke-3 · Persatuan',
    ],
    correctIndex: 1,
    explanation: 'Menolong teman yang kesusahan dengan tulus mencerminkan Sila ke-2.',
  },
  {
    id: 3,
    imagePath: IMG_GOTONG_ROYONG,
    clue: 'Seluruh siswa bekerja sama menyiram bunga, menyapu daun, dan menanam tanaman di taman sekolah.',
    options: [
      'Sila ke-1 · Ketuhanan',
      'Sila ke-2 · Kemanusiaan',
      'Sila ke-3 · Persatuan Indonesia',
      'Sila ke-5 · Keadilan Sosial',
    ],
    correctIndex: 2,
    explanation: 'Gotong royong bersama teman menjaga kekompakan dan persatuan sesuai Sila ke-3.',
  },
  {
    id: 4,
    imagePath: IMG_MUSYAWARAH,
    clue: 'Para siswa mengangkat tangan untuk menyampaikan pendapat dan memilih ketua kelas secara damai.',
    options: [
      'Sila ke-3 · Persatuan Indonesia',
      'Sila ke-1 · Ketuhanan',
      'Sila ke-4 · Kerakyatan / Musyawarah',
      'Sila ke-2 · Kemanusiaan',
    ],
    correctIndex: 2,
    explanation: 'Mengambil keputusan kelas melalui musyawarah mufakat adalah penerapan Sila ke-4.',
  },
  {
    id: 5,
    imagePath: HERO_IMAGE,
    clue: 'Anak-anak Indonesia dari berbagai daerah berdiri bangga di bawah Sang Merah Putih.',
    options: [
      'Semangat Bhinneka Tunggal Ika & Sila ke-3',
      'Sikap individualis',
      'Menang sendiri dalam permainan',
      'Tidak mau mengenal daerah lain',
    ],
    correctIndex: 0,
    explanation: 'Cinta tanah air dan bangga bersatu dalam keberagaman sesuai Sila ke-3 & Bhinneka Tunggal Ika.',
  },
];

const GuessImageGame: React.FC<{ soundEnabled: boolean; onFinish: (score: number) => void }> = ({
  soundEnabled,
  onFinish,
}) => {
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = GUESS_ROUNDS[roundIdx];

  const handlePick = (idx: number) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(idx);
    if (idx === current.correctIndex) {
      playCorrectSound(soundEnabled);
      setCorrectCount((c) => c + 1);
    } else {
      playWrongSound(soundEnabled);
    }
  };

  const handleNext = () => {
    playClickSound(soundEnabled);
    if (roundIdx < GUESS_ROUNDS.length - 1) {
      setRoundIdx((r) => r + 1);
      setSelectedIdx(null);
    } else {
      const score = Math.round((correctCount / GUESS_ROUNDS.length) * 100);
      setFinished(true);
      playFanfareSound(soundEnabled);
      onFinish(score);
    }
  };

  const handleRestart = () => {
    playClickSound(soundEnabled);
    setRoundIdx(0);
    setSelectedIdx(null);
    setCorrectCount(0);
    setFinished(false);
  };

  if (finished) {
    const finalScore = Math.round((correctCount / GUESS_ROUNDS.length) * 100);
    return (
      <div className="p-6 rounded-2xl bg-blue-50 border border-blue-200 text-center space-y-4">
        <Trophy className="w-12 h-12 text-amber-500 mx-auto" />
        <h3 className="text-2xl font-extrabold text-slate-900">
          Tebak Gambar Selesai! Skor: {finalScore}
        </h3>
        <p className="text-base text-slate-700">
          Kamu menebak dengan benar {correctCount} dari {GUESS_ROUNDS.length} gambar perilaku Pancasila.
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Main Lagi</span>
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
        <img
          src={current.imagePath}
          alt={current.clue}
          referrerPolicy="no-referrer"
          className="w-full aspect-[4/3] object-cover"
        />
        <div className="p-4 bg-white border-t border-slate-200 text-sm text-slate-700">
          <span className="font-bold text-slate-900">Petunjuk Gambar {roundIdx + 1}/{GUESS_ROUNDS.length}: </span>
          {current.clue}
        </div>
      </div>

      <div className="lg:col-span-6 space-y-4">
        <h3 className="text-lg font-bold text-slate-900">
          Gambar di samping mencerminkan pengamalan sila yang mana?
        </h3>

        <div className="space-y-2.5">
          {current.options.map((opt, idx) => {
            const isPicked = selectedIdx === idx;
            const isCorrect = idx === current.correctIndex;
            let cls = 'bg-white border-slate-200 text-slate-800 hover:border-blue-500';
            if (selectedIdx !== null) {
              if (isCorrect) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
              else if (isPicked) cls = 'bg-red-50 border-red-400 text-red-900';
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={selectedIdx !== null}
                onClick={() => handlePick(idx)}
                className={`w-full p-4 rounded-xl border text-left text-sm sm:text-base transition-all flex items-center justify-between gap-3 cursor-pointer ${cls}`}
              >
                <span>{opt}</span>
                {selectedIdx !== null && isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                )}
                {selectedIdx !== null && isPicked && !isCorrect && (
                  <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {selectedIdx !== null && (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <p className="text-sm text-slate-800">
              <strong>Penjelasan: </strong>
              {current.explanation}
            </p>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl cursor-pointer"
            >
              <span>{roundIdx < GUESS_ROUNDS.length - 1 ? 'Gambar Berikutnya' : 'Lihat Skor Akhir'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ==========================================================================
   GAME 3: BENAR ATAU SALAH
   ========================================================================== */
const TRUE_FALSE_ITEMS = [
  {
    statement: 'Berdoa bersama dengan khusyuk sebelum memulai pelajaran di kelas.',
    isTrue: true,
    reason: 'BENAR. Berdoa sebelum belajar adalah contoh pengamalan Sila Pertama.',
  },
  {
    statement: 'Memaksa teman untuk mengikuti pendapat kita saat diskusi kelompok.',
    isTrue: false,
    reason: 'SALAH. Memaksakan kehendak bertentangan dengan semangat musyawarah Sila Keempat.',
  },
  {
    statement: 'Menolong teman yang terjatuh di lapangan tanpa membeda-bedakan suku atau agama.',
    isTrue: true,
    reason: 'BENAR. Menolong sesama tanpa membedakan mencerminkan Sila Kedua dan Ketiga.',
  },
  {
    statement: 'Menyerobot antrean di kantin karena ingin cepat kembali ke kelas.',
    isTrue: false,
    reason: 'SALAH. Menyerobot antrean melanggar hak teman dan tidak sesuai Sila Kelima.',
  },
  {
    statement: 'Ikut melaksanakan piket kelas sesuai jadwal yang disepakati bersama.',
    isTrue: true,
    reason: 'BENAR. Piket bersama melatih gotong royong dan tanggung jawab (Sila Ketiga).',
  },
  {
    statement: 'Mengejek logat bicara teman baru yang berasal dari luar pulau.',
    isTrue: false,
    reason: 'SALAH. Mengejek teman merusak persatuan Indonesia dan menyakiti perasaan orang lain.',
  },
  {
    statement: 'Menyisihkan sebagian uang saku untuk ditabung dan tidak bersikap boros.',
    isTrue: true,
    reason: 'BENAR. Hidup hemat dan gemar menabung sesuai dengan Sila Kelima.',
  },
  {
    statement: 'Mengobrol keras saat teman yang berbeda agama sedang berdoa sebelum makan.',
    isTrue: false,
    reason: 'SALAH. Kita harus menjaga ketenangan dan menghormati teman yang beribadah (Sila Kesatu).',
  },
];

const TrueFalseGame: React.FC<{ soundEnabled: boolean; onFinish: (score: number) => void }> = ({
  soundEnabled,
  onFinish,
}) => {
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);

  const item = TRUE_FALSE_ITEMS[idx];

  const handleAnswer = (choice: boolean) => {
    if (answer !== null) return;
    setAnswer(choice);
    if (choice === item.isTrue) {
      playCorrectSound(soundEnabled);
      setCorrectCount((c) => c + 1);
    } else {
      playWrongSound(soundEnabled);
    }
  };

  const handleNext = () => {
    playClickSound(soundEnabled);
    if (idx < TRUE_FALSE_ITEMS.length - 1) {
      setIdx((i) => i + 1);
      setAnswer(null);
    } else {
      const score = Math.round((correctCount / TRUE_FALSE_ITEMS.length) * 100);
      setDone(true);
      playFanfareSound(soundEnabled);
      onFinish(score);
    }
  };

  const handleReset = () => {
    playClickSound(soundEnabled);
    setIdx(0);
    setAnswer(null);
    setCorrectCount(0);
    setDone(false);
  };

  if (done) {
    const score = Math.round((correctCount / TRUE_FALSE_ITEMS.length) * 100);
    return (
      <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
        <Trophy className="w-12 h-12 text-amber-500 mx-auto" />
        <h3 className="text-2xl font-extrabold text-slate-900">
          Misi Detektif Sikap Selesai! Skor: {score}
        </h3>
        <p className="text-base text-slate-700">
          Kamu menjawab tepat {correctCount} dari {TRUE_FALSE_ITEMS.length} pernyataan.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Main Lagi</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-600 tabular-nums">
        <span>Pernyataan {idx + 1} dari {TRUE_FALSE_ITEMS.length}</span>
        <span className="text-emerald-700">Benar: {correctCount}</span>
      </div>

      <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center">
        <p className="text-xs font-bold text-blue-700 mb-2">Apakah sikap ini sesuai Pancasila?</p>
        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
          “{item.statement}”
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          type="button"
          disabled={answer !== null}
          onClick={() => handleAnswer(true)}
          className={`p-5 rounded-2xl border-2 font-bold text-base flex items-center justify-center gap-3 transition-all cursor-pointer ${
            answer !== null && item.isTrue
              ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
              : answer === true && !item.isTrue
                ? 'bg-red-50 border-red-400 text-red-900'
                : 'bg-white border-emerald-200 text-emerald-800 hover:bg-emerald-50 hover:border-emerald-500'
          }`}
        >
          <ThumbsUp className="w-6 h-6" />
          <span>BENAR (Sesuai Pancasila)</span>
        </button>

        <button
          type="button"
          disabled={answer !== null}
          onClick={() => handleAnswer(false)}
          className={`p-5 rounded-2xl border-2 font-bold text-base flex items-center justify-center gap-3 transition-all cursor-pointer ${
            answer !== null && !item.isTrue
              ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
              : answer === false && item.isTrue
                ? 'bg-red-50 border-red-400 text-red-900'
                : 'bg-white border-red-200 text-red-800 hover:bg-red-50 hover:border-red-500'
          }`}
        >
          <ThumbsDown className="w-6 h-6" />
          <span>SALAH (Tidak Sesuai)</span>
        </button>
      </div>

      {answer !== null && (
        <div
          className={`p-4 rounded-xl border space-y-3 ${
            answer === item.isTrue
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
              : 'bg-amber-50 border-amber-200 text-amber-950'
          }`}
        >
          <p className="text-sm font-semibold">
            {answer === item.isTrue ? 'Hebat! Jawabanmu tepat. ' : 'Yuk perhatikan penjelasannya: '}
            {item.reason}
          </p>
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl cursor-pointer"
          >
            <span>{idx < TRUE_FALSE_ITEMS.length - 1 ? 'Pernyataan Berikutnya' : 'Lihat Hasil'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

/* ==========================================================================
   GAME 4: SUSUN KATA NILAI PANCASILA
   ========================================================================== */
const WORD_PUZZLES = [
  {
    word: 'TOLERANSI',
    hint: 'Sikap saling menghormati antarumat beragama dan perbedaan di sekitar kita.',
  },
  {
    word: 'PERSATUAN',
    hint: 'Inti Sila Ketiga yang dilambangkan dengan Pohon Beringin.',
  },
  {
    word: 'MUSYAWARAH',
    hint: 'Berdiskusi bersama untuk mencapai mufakat sesuai Sila Keempat.',
  },
  {
    word: 'KEADILAN',
    hint: 'Memberikan hak secara seimbang dan tidak pilih kasih sesuai Sila Kelima.',
  },
  {
    word: 'GOTONGROYONG',
    hint: 'Bekerja bersama-sama membersihkan lingkungan agar pekerjaan terasa ringan (gabung 2 kata).',
  },
];

const WordScrambleGame: React.FC<{ soundEnabled: boolean; onFinish: (score: number) => void }> = ({
  soundEnabled,
  onFinish,
}) => {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const currentPuzzle = WORD_PUZZLES[puzzleIdx];

  const [pool, setPool] = useState<{ id: number; char: string; used: boolean }[]>(() =>
    shuffleArray(currentPuzzle.word.split('').map((char, i) => ({ id: i, char, used: false })))
  );
  const [pickedIds, setPickedIds] = useState<number[]>([]);
  const [solvedCount, setSolvedCount] = useState(0);
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [gameDone, setGameDone] = useState(false);

  const loadPuzzle = (nextIdx: number) => {
    const target = WORD_PUZZLES[nextIdx];
    setPuzzleIdx(nextIdx);
    setPool(shuffleArray(target.word.split('').map((char, i) => ({ id: i, char, used: false }))));
    setPickedIds([]);
    setStatusMsg(null);
  };

  const builtWord = useMemo(() => {
    return pickedIds
      .map((id) => pool.find((item) => item.id === id)?.char ?? '')
      .join('');
  }, [pickedIds, pool]);

  const handlePickTile = (id: number) => {
    playClickSound(soundEnabled);
    setPool((prev) => prev.map((t) => (t.id === id ? { ...t, used: true } : t)));
    setPickedIds((prev) => [...prev, id]);
    setStatusMsg(null);
  };

  const handleRemoveLast = (posIndex: number) => {
    playClickSound(soundEnabled);
    const idToRemove = pickedIds[posIndex];
    setPickedIds((prev) => prev.filter((_, i) => i !== posIndex));
    setPool((prev) => prev.map((t) => (t.id === idToRemove ? { ...t, used: false } : t)));
    setStatusMsg(null);
  };

  const handleClear = () => {
    playClickSound(soundEnabled);
    setPickedIds([]);
    setPool((prev) => prev.map((t) => ({ ...t, used: false })));
    setStatusMsg(null);
  };

  const handleCheckWord = () => {
    if (builtWord === currentPuzzle.word) {
      const nextSolved = solvedCount + 1;
      setSolvedCount(nextSolved);
      if (puzzleIdx < WORD_PUZZLES.length - 1) {
        playCorrectSound(soundEnabled);
        setStatusMsg({ ok: true, text: `Tepat sekali! Kata "${currentPuzzle.word}" berhasil tersusun.` });
      } else {
        playFanfareSound(soundEnabled);
        setGameDone(true);
        onFinish(100);
      }
    } else {
      playWrongSound(soundEnabled);
      setStatusMsg({ ok: false, text: 'Susunan huruf belum tepat. Coba periksa lagi atau gunakan tombol hapus.' });
    }
  };

  const handleRestartAll = () => {
    playClickSound(soundEnabled);
    setSolvedCount(0);
    setGameDone(false);
    loadPuzzle(0);
  };

  if (gameDone) {
    return (
      <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 text-center space-y-4">
        <Trophy className="w-12 h-12 text-amber-500 mx-auto" />
        <h3 className="text-2xl font-extrabold text-slate-900">
          Semua Kata Pancasila Tersusun! Skor: 100
        </h3>
        <p className="text-base text-slate-700">
          Kamu berhasil menyusun seluruh {WORD_PUZZLES.length} kosakata penting Pendidikan Pancasila.
        </p>
        <button
          type="button"
          onClick={handleRestartAll}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-xl cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Main Lagi</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-600 tabular-nums">
        <span>Kata {puzzleIdx + 1} dari {WORD_PUZZLES.length}</span>
        <span>{currentPuzzle.word.length} Huruf</span>
      </div>

      <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200">
        <p className="text-xs font-bold text-amber-800 mb-1">Petunjuk Arti Kata:</p>
        <p className="text-base font-semibold text-slate-900">{currentPuzzle.hint}</p>
      </div>

      {/* Kotak Susunan Huruf */}
      <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 min-h-[96px] flex flex-wrap items-center justify-center gap-2">
        {pickedIds.length === 0 ? (
          <p className="text-sm text-slate-400 font-medium">
            Klik huruf-huruf acak di bawah untuk menyusun kata di sini...
          </p>
        ) : (
          pickedIds.map((id, idx) => {
            const char = pool.find((t) => t.id === id)?.char ?? '';
            return (
              <button
                key={`${id}-${idx}`}
                type="button"
                onClick={() => handleRemoveLast(idx)}
                title="Klik untuk menghapus huruf ini"
                className="w-11 h-12 rounded-xl bg-blue-700 text-white font-display font-extrabold text-xl shadow-sm hover:bg-red-600 transition-colors cursor-pointer"
              >
                {char}
              </button>
            );
          })
        )}
      </div>

      {/* Huruf Acak */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {pool.map((tile) => (
          <button
            key={tile.id}
            type="button"
            disabled={tile.used}
            onClick={() => handlePickTile(tile.id)}
            className={`w-11 h-12 rounded-xl border-2 font-display font-extrabold text-xl transition-all ${
              tile.used
                ? 'bg-slate-100 border-slate-200 text-slate-300 cursor-default'
                : 'bg-white border-slate-300 text-slate-900 hover:border-blue-600 hover:bg-blue-50 cursor-pointer shadow-sm'
            }`}
          >
            {tile.char}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleClear}
          className="px-4 py-2.5 text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl cursor-pointer"
        >
          Kosongkan
        </button>
        <button
          type="button"
          disabled={pickedIds.length !== currentPuzzle.word.length}
          onClick={handleCheckWord}
          className="px-6 py-2.5 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 rounded-xl cursor-pointer disabled:cursor-not-allowed"
        >
          Periksa Kata
        </button>
      </div>

      {statusMsg && (
        <div
          className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            statusMsg.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
              : 'bg-red-50 border-red-200 text-red-900'
          }`}
        >
          <span className="text-sm font-semibold">{statusMsg.text}</span>
          {statusMsg.ok && puzzleIdx < WORD_PUZZLES.length - 1 && (
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                loadPuzzle(puzzleIdx + 1);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl cursor-pointer shrink-0"
            >
              <span>Kata Selanjutnya</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

/* ==========================================================================
   GAME 5: SERET & LEPAS (DRAG AND DROP) KE KOTAK SILA
   ========================================================================== */
const DRAG_CARDS = [
  { id: 'd1', text: 'Berdoa sebelum belajar & menghormati ibadah teman', sila: 1 },
  { id: 'd2', text: 'Menolong teman yang jatuh & bertutur kata sopan', sila: 2 },
  { id: 'd3', text: 'Kerja bakti membersihkan taman sekolah bersama', sila: 3 },
  { id: 'd4', text: 'Memilih ketua kelas lewat musyawarah mufakat', sila: 4 },
  { id: 'd5', text: 'Membagi kue dan tugas kelompok secara adil', sila: 5 },
];

const DragDropGame: React.FC<{ soundEnabled: boolean; onFinish: (score: number) => void }> = ({
  soundEnabled,
  onFinish,
}) => {
  const [cards, setCards] = useState(() => shuffleArray(DRAG_CARDS));
  const [placed, setPlaced] = useState<Record<number, typeof DRAG_CARDS[0]>>({});
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const remainingCards = cards.filter((c) => !Object.values(placed).some((p) => p.id === c.id));
  const allPlaced = Object.keys(placed).length === DRAG_CARDS.length;
  const finalScore = Math.max(65, 100 - mistakes * 7);

  const placeCardIntoSila = (cardId: string, targetSila: number) => {
    const card = cards.find((c) => c.id === cardId);
    if (!card || placed[targetSila]) return;

    if (card.sila === targetSila) {
      const nextPlaced = { ...placed, [targetSila]: card };
      setPlaced(nextPlaced);
      setSelectedCardId(null);
      setDraggingId(null);
      setFeedback({ ok: true, text: `Benar! Perilaku tersebut sesuai dengan Sila ke-${targetSila}.` });
      if (Object.keys(nextPlaced).length === DRAG_CARDS.length) {
        playFanfareSound(soundEnabled);
        onFinish(Math.max(65, 100 - mistakes * 7));
      } else {
        playCorrectSound(soundEnabled);
      }
    } else {
      playWrongSound(soundEnabled);
      setMistakes((m) => m + 1);
      setFeedback({
        ok: false,
        text: `Belum tepat! Coba seret ke kotak Sila yang sesuai dengan isi perilakunya.`,
      });
      setSelectedCardId(null);
      setDraggingId(null);
    }
  };

  const handleReset = () => {
    playClickSound(soundEnabled);
    setCards(shuffleArray(DRAG_CARDS));
    setPlaced({});
    setSelectedCardId(null);
    setDraggingId(null);
    setMistakes(0);
    setFeedback(null);
  };

  return (
    <div className="space-y-5">
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-700 font-medium">
          <strong>Cara Bermain:</strong> Seret kartu perilaku di atas lalu lepaskan ke kotak Sila
          yang tepat (atau klik kartu lalu klik kotak tujuan di HP/tablet).
        </p>
        <span className="text-sm font-bold text-blue-700 tabular-nums">
          Terpasang: {Object.keys(placed).length}/{DRAG_CARDS.length}
        </span>
      </div>

      {feedback && (
        <div
          className={`p-3.5 rounded-xl border text-sm font-semibold flex items-center gap-2 ${
            feedback.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-red-50 border-red-200 text-red-900'
          }`}
        >
          {feedback.ok ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <XCircle className="w-4 h-4 text-red-600 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Kartu Perilaku yang Bisa Diseret */}
      {!allPlaced && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {remainingCards.map((card) => {
            const isSelected = selectedCardId === card.id;
            return (
              <div
                key={card.id}
                draggable
                onDragStart={(e) => {
                  setDraggingId(card.id);
                  e.dataTransfer.setData('text/plain', card.id);
                }}
                onDragEnd={() => setDraggingId(null)}
                onClick={() => {
                  playClickSound(soundEnabled);
                  setSelectedCardId(isSelected ? null : card.id);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCardId(isSelected ? null : card.id);
                  }
                }}
                className={`p-4 rounded-xl border-2 text-sm font-semibold transition-all cursor-grab active:cursor-grabbing select-none ${
                  isSelected
                    ? 'bg-blue-50 border-blue-600 text-blue-950 ring-2 ring-blue-200'
                    : draggingId === card.id
                      ? 'opacity-50 border-blue-400 bg-slate-50'
                      : 'bg-white border-slate-300 text-slate-800 hover:border-blue-500 shadow-sm'
                }`}
              >
                {card.text}
              </div>
            );
          })}
        </div>
      )}

      {/* 5 Kotak Sila Tujuan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {[
          { sila: 1, label: 'Sila 1 · Ketuhanan' },
          { sila: 2, label: 'Sila 2 · Kemanusiaan' },
          { sila: 3, label: 'Sila 3 · Persatuan' },
          { sila: 4, label: 'Sila 4 · Musyawarah' },
          { sila: 5, label: 'Sila 5 · Keadilan' },
        ].map((zone) => {
          const filledCard = placed[zone.sila];
          return (
            <div
              key={zone.sila}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const droppedId = e.dataTransfer.getData('text/plain') || draggingId;
                if (droppedId) {
                  placeCardIntoSila(droppedId, zone.sila);
                }
              }}
              onClick={() => {
                if (selectedCardId && !filledCard) {
                  placeCardIntoSila(selectedCardId, zone.sila);
                }
              }}
              className={`min-h-[150px] p-4 rounded-2xl border-2 border-dashed flex flex-col items-center text-center justify-between transition-all ${
                filledCard
                  ? 'bg-emerald-50 border-solid border-emerald-400'
                  : selectedCardId || draggingId
                    ? 'bg-blue-50/60 border-blue-400 hover:bg-blue-100/60 cursor-pointer'
                    : 'bg-slate-50 border-slate-300'
              }`}
            >
              <div className="flex flex-col items-center gap-1.5">
                <SilaEmblem silaNumber={zone.sila} className="w-11 h-11" />
                <p className="text-xs font-extrabold text-slate-900">{zone.label}</p>
              </div>

              {filledCard ? (
                <div className="mt-2 p-2.5 rounded-lg bg-white border border-emerald-200 text-xs font-semibold text-emerald-950 w-full">
                  {filledCard.text}
                </div>
              ) : (
                <p className="text-xs text-slate-400 mt-2">Lepas / klik di sini</p>
              )}
            </div>
          );
        })}
      </div>

      {allPlaced && (
        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Trophy className="w-8 h-8 text-amber-500 shrink-0" />
            <div>
              <h3 className="text-lg font-extrabold text-emerald-950">
                Sempurna! Semua Perilaku Terkelompokkan (Skor: {finalScore})
              </h3>
              <p className="text-sm text-emerald-800">
                Kamu menguasai klasifikasi Sila 1 sampai Sila 5 (TP 1–TP 5).
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-emerald-900 bg-white border border-emerald-300 hover:bg-emerald-100 rounded-xl cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Main Lagi</span>
          </button>
        </div>
      )}
    </div>
  );
};

/* ==========================================================================
   GAMES MODULE WRAPPER (MENYERTAKAN CP, ATP, TP DI SETIAP PERMAINAN)
   ========================================================================== */
export const GamesModule: React.FC<GamesModuleProps> = ({
  gameScores,
  soundEnabled,
  onSaveGameScore,
  onBackToMenu,
  onGoToQuiz,
}) => {
  const [activeGameId, setActiveGameId] = useState<GameId>('match');
  const [showCurriculum, setShowCurriculum] = useState(true);

  const activeMeta = GAME_CURRICULUM_META.find((g) => g.gameId === activeGameId)!;

  return (
    <div className="space-y-6">
      {/* Header & Selector 5 Permainan Edukatif */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-blue-700">
                Bermain Sambil Belajar · {Object.keys(gameScores).length} dari 5 game tuntas
              </p>
              <h1 className="text-2xl font-extrabold text-slate-900">
                Arena Permainan Edukatif Pancasila
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowCurriculum((v) => !v)}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer self-start"
          >
            <BookMarked className="w-4 h-4 text-red-600" />
            <span>{showCurriculum ? 'Sembunyikan CP, ATP, TP' : 'Tampilkan CP, ATP, TP'}</span>
          </button>
        </div>

        {/* Tab 5 Permainan */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {GAME_CURRICULUM_META.map((g, idx) => {
            const isActive = g.gameId === activeGameId;
            const score = gameScores[g.gameId];
            return (
              <button
                key={g.gameId}
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  setActiveGameId(g.gameId);
                }}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-red-600 text-white border-red-600 shadow-sm'
                    : score !== undefined
                      ? 'bg-emerald-50/70 border-emerald-200 text-slate-900 hover:border-emerald-400'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-xs font-bold mb-1">
                  <span>Game {idx + 1}</span>
                  {score !== undefined && (
                    <span
                      className={`tabular-nums ${
                        isActive ? 'text-amber-200' : 'text-emerald-700'
                      }`}
                    >
                      Skor {score}
                    </span>
                  )}
                </div>
                <p className="text-sm font-bold leading-snug">{g.title}</p>
              </button>
            );
          })}
        </div>

        {/* Kotak Informasi CP, ATP, TP Terintegrasi di Dalam Game */}
        {showCurriculum && (
          <div className="p-4 sm:p-5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-3">
            <div className="flex items-center gap-2 text-xs font-extrabold text-amber-900">
              <Layers className="w-4 h-4 text-amber-700" />
              <span>Rujukan Kurikulum Permainan: {activeMeta.title}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
              <div className="p-3 rounded-lg bg-white border border-amber-100">
                <p className="font-bold text-red-700 mb-1">CP (Capaian Pembelajaran)</p>
                <p className="text-slate-700 leading-relaxed">
                  {activeMeta.cpSnippet} ({CAPAIAN_PEMBELAJARAN.fase})
                </p>
              </div>
              <div className="p-3 rounded-lg bg-white border border-amber-100">
                <p className="font-bold text-blue-700 mb-1">ATP ({activeMeta.atpCode})</p>
                <p className="text-slate-700 leading-relaxed">{activeMeta.atpText}</p>
              </div>
              <div className="p-3 rounded-lg bg-white border border-amber-100">
                <p className="font-bold text-emerald-700 mb-1">TP ({activeMeta.tpCode})</p>
                <p className="text-slate-700 leading-relaxed">{activeMeta.tpText}</p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Area Permainan Aktif */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-500 mb-5 pb-3 border-b border-slate-100">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>{activeMeta.subtitle}</span>
        </div>

        {activeGameId === 'match' && (
          <MatchGame
            soundEnabled={soundEnabled}
            onFinish={(score) => onSaveGameScore('match', score)}
          />
        )}
        {activeGameId === 'guess' && (
          <GuessImageGame
            soundEnabled={soundEnabled}
            onFinish={(score) => onSaveGameScore('guess', score)}
          />
        )}
        {activeGameId === 'truefalse' && (
          <TrueFalseGame
            soundEnabled={soundEnabled}
            onFinish={(score) => onSaveGameScore('truefalse', score)}
          />
        )}
        {activeGameId === 'word' && (
          <WordScrambleGame
            soundEnabled={soundEnabled}
            onFinish={(score) => onSaveGameScore('word', score)}
          />
        )}
        {activeGameId === 'dragdrop' && (
          <DragDropGame
            soundEnabled={soundEnabled}
            onFinish={(score) => onSaveGameScore('dragdrop', score)}
          />
        )}
      </section>

      {/* Navigasi Bawah */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToMenu}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Menu</span>
        </button>

        <button
          type="button"
          onClick={onGoToQuiz}
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors cursor-pointer"
        >
          <HelpCircle className="w-4 h-4" />
          <span>Lanjut: Kuis Interaktif (12 Soal)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
