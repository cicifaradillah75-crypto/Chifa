import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Home,
  School,
  Users,
  Volume2,
  VolumeX,
  AlertCircle,
} from 'lucide-react';
import { MATERIAL_STAGES } from '../data/pancasilaData';
import { SilaEmblem } from './PancasilaEmblems';
import {
  playClickSound,
  playCorrectSound,
  playWrongSound,
  speakIndonesianText,
  stopIndonesianSpeech,
} from '../utils/sound';

interface MaterialsModuleProps {
  completedIds: string[];
  soundEnabled: boolean;
  onCompleteStage: (stageId: string) => void;
  onBackToMenu: () => void;
  onGoToVideo: () => void;
}

export const MaterialsModule: React.FC<MaterialsModuleProps> = ({
  completedIds,
  soundEnabled,
  onCompleteStage,
  onBackToMenu,
  onGoToVideo,
}) => {
  const [stageIndex, setStageIndex] = useState(0);
  const [selectedActivityIdx, setSelectedActivityIdx] = useState<number | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [imgError, setImgError] = useState(false);

  const stage = MATERIAL_STAGES[stageIndex];
  const isCompleted = completedIds.includes(stage.id);

  useEffect(() => {
    setSelectedActivityIdx(null);
    setImgError(false);
    stopIndonesianSpeech();
    setIsSpeaking(false);
    return () => {
      stopIndonesianSpeech();
    };
  }, [stageIndex]);

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopIndonesianSpeech();
      setIsSpeaking(false);
      return;
    }
    const textToRead = `${stage.story.title}. ${stage.story.paragraphs.join(' ')} Pesan moral: ${stage.story.moral}`;
    const ok = speakIndonesianText(textToRead);
    if (ok) {
      setIsSpeaking(true);
    }
  };

  const handleAnswerActivity = (idx: number) => {
    setSelectedActivityIdx(idx);
    if (idx === stage.miniActivity.correctIndex) {
      playCorrectSound(soundEnabled);
      onCompleteStage(stage.id);
    } else {
      playWrongSound(soundEnabled);
    }
  };

  const handlePrevStage = () => {
    playClickSound(soundEnabled);
    if (stageIndex > 0) {
      setStageIndex(stageIndex - 1);
    } else {
      onBackToMenu();
    }
  };

  const handleNextStage = () => {
    playClickSound(soundEnabled);
    if (!isCompleted) {
      onCompleteStage(stage.id);
    }
    if (stageIndex < MATERIAL_STAGES.length - 1) {
      setStageIndex(stageIndex + 1);
    } else {
      onGoToVideo();
    }
  };

  return (
    <div className="space-y-6">
      {/* Navigasi Tahap Materi Bertahap */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
          <div>
            <p className="text-xs font-semibold text-emerald-700">
              Materi Pembelajaran Bertahap · Tahap {stageIndex + 1} dari {MATERIAL_STAGES.length}
            </p>
            <h2 className="text-lg font-bold text-slate-900">Pilih Tahap Belajar</h2>
          </div>
          <span className="text-xs font-semibold text-slate-600 tabular-nums">
            {completedIds.length} / {MATERIAL_STAGES.length} tahap tuntas
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {MATERIAL_STAGES.map((item, idx) => {
            const active = idx === stageIndex;
            const done = completedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  setStageIndex(idx);
                }}
                className={`px-3 py-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-700 text-white border-blue-700 shadow-sm'
                    : done
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:border-emerald-400'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-xs font-bold mb-0.5">
                  <span>{item.silaNumber === 0 ? 'Pengenalan' : `Sila ke-${item.silaNumber}`}</span>
                  {done && !active && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                </div>
                <p className={`text-[11px] truncate ${active ? 'text-blue-100' : 'text-slate-500'}`}>
                  {item.symbolName}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Konten Utama Tahap Materi */}
      <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Penjelasan & Lambang */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-4">
              <SilaEmblem silaNumber={stage.silaNumber} className="w-16 h-16 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-1">
                  Lambang: {stage.symbolName} · {stage.subtitle}
                </p>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                  {stage.title}
                </h1>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <h2 className="text-sm font-bold text-slate-900">Penjelasan Sederhana</h2>
              <p className="text-base text-slate-700 leading-relaxed">{stage.explanation}</p>
              <p className="text-sm text-slate-600 leading-relaxed pt-2 border-t border-slate-200">
                <strong className="text-slate-800">Makna Lambang: </strong>
                {stage.meaningOfSymbol}
              </p>
            </div>

            {/* Contoh Kehidupan Sehari-hari */}
            <div>
              <h2 className="text-base font-bold text-slate-900 mb-3">
                Contoh dalam Kehidupan Sehari-hari
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {stage.dailyExamples.map((ex) => {
                  const envIcon =
                    ex.environment === 'Di Rumah' ? (
                      <Home className="w-4 h-4 text-red-600" />
                    ) : ex.environment === 'Di Sekolah' ? (
                      <School className="w-4 h-4 text-blue-700" />
                    ) : (
                      <Users className="w-4 h-4 text-emerald-700" />
                    );
                  return (
                    <div
                      key={ex.environment}
                      className="p-3.5 rounded-xl bg-white border border-slate-200"
                    >
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900 mb-1.5">
                        {envIcon}
                        <span>{ex.environment}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {ex.example}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Kolom Gambar Ilustrasi Relevan */}
          <div className="lg:col-span-5 bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-200 flex flex-col">
            <div className="flex-1 relative min-h-[240px]">
              {!imgError ? (
                <img
                  src={stage.imagePath}
                  alt={stage.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover lg:h-full"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-blue-50 to-amber-50">
                  <SilaEmblem silaNumber={stage.silaNumber} className="w-20 h-20 mb-3" />
                  <p className="font-bold text-slate-800">{stage.symbolName}</p>
                </div>
              )}
            </div>
            <div className="p-4 bg-white border-t border-slate-200 text-xs sm:text-sm text-slate-600">
              <strong className="text-slate-900">Ilustrasi Teladan: </strong>
              {stage.imageAlt}
            </div>
          </div>
        </div>

        {/* Cerita Pendek Mendidik + Aktivitas Siswa */}
        <div className="border-t border-slate-200 p-6 sm:p-8 bg-slate-50/70 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Cerita Pendek */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2 text-amber-700 font-bold text-sm">
                <BookOpen className="w-4 h-4" />
                <span>Cerita Pendek Mendidik</span>
              </div>
              <button
                type="button"
                onClick={handleToggleSpeech}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 transition-colors cursor-pointer"
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span>Hentikan Suara</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Dengarkan Cerita</span>
                  </>
                )}
              </button>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">{stage.story.title}</h3>
            <div className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
              {stage.story.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-900">
              <strong>Pesan Moral: </strong>
              {stage.story.moral}
            </div>
          </div>

          {/* Aktivitas Sederhana untuk Siswa */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold text-blue-700 mb-1">Aktivitas Siswa</p>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-4">
                {stage.miniActivity.question}
              </h3>

              <div className="space-y-2.5">
                {stage.miniActivity.options.map((opt, idx) => {
                  const isPicked = selectedActivityIdx === idx;
                  const isRight = idx === stage.miniActivity.correctIndex;
                  let btnStyle =
                    'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
                  if (selectedActivityIdx !== null) {
                    if (isPicked && isRight) {
                      btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                    } else if (isPicked && !isRight) {
                      btnStyle = 'bg-red-50 border-red-400 text-red-900';
                    } else if (isRight) {
                      btnStyle = 'bg-emerald-50/60 border-emerald-300 text-emerald-900';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleAnswerActivity(idx)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all cursor-pointer flex items-center justify-between gap-3 ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {selectedActivityIdx !== null && isPicked && isRight && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {selectedActivityIdx !== null && isPicked && !isRight && (
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedActivityIdx !== null && (
              <div
                className={`mt-4 p-3.5 rounded-xl border text-xs sm:text-sm ${
                  selectedActivityIdx === stage.miniActivity.correctIndex
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                {selectedActivityIdx === stage.miniActivity.correctIndex ? (
                  <p className="font-medium">{stage.miniActivity.feedback}</p>
                ) : (
                  <p className="font-medium">
                    Belum tepat, coba pilih jawaban lain yang paling mencerminkan nilai Pancasila, ya!
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </article>

      {/* Tombol Kembali dan Lanjut */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={handlePrevStage}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{stageIndex === 0 ? 'Kembali ke Menu' : 'Tahap Sebelumnya'}</span>
        </button>

        <button
          type="button"
          onClick={handleNextStage}
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors cursor-pointer"
        >
          <span>
            {stageIndex < MATERIAL_STAGES.length - 1
              ? `Lanjut ke ${MATERIAL_STAGES[stageIndex + 1].silaNumber === 0 ? 'Tahap Berikutnya' : `Sila ke-${MATERIAL_STAGES[stageIndex + 1].silaNumber}`}`
              : 'Selesai Materi · Lanjut ke Video'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
