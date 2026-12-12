import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Download,
  Printer,
  Sparkles,
} from 'lucide-react';
import {
  getAchievementCategory,
  MATERIAL_STAGES,
  SELF_REFLECTION_ITEMS,
} from '../data/pancasilaData';
import { ClassIdentity, StudentProgress } from '../types/learning';
import { SilaEmblem } from './PancasilaEmblems';
import { playCorrectSound, playFanfareSound } from '../utils/sound';

interface EvaluationPageProps {
  identity: ClassIdentity;
  progress: StudentProgress;
  soundEnabled: boolean;
  onSaveReflection: (answers: Record<string, boolean>) => void;
  onBackToMenu: () => void;
  onGoToQuiz: () => void;
}

export const EvaluationAndCertificate: React.FC<EvaluationPageProps> = ({
  identity,
  progress,
  soundEnabled,
  onSaveReflection,
  onBackToMenu,
  onGoToQuiz,
}) => {
  const [reflection, setReflection] = useState<Record<string, boolean>>(
    progress.reflectionAnswers || {}
  );
  const [savedNotice, setSavedNotice] = useState(false);

  const gameScoreList = Object.values(progress.gameScores).filter(
    (v): v is number => typeof v === 'number'
  );
  const avgGameScore =
    gameScoreList.length > 0
      ? Math.round(gameScoreList.reduce((a, b) => a + b, 0) / gameScoreList.length)
      : 0;

  const finalDisplayScore = progress.quizScore ?? avgGameScore;
  const category = getAchievementCategory(finalDisplayScore);

  const todayFormatted = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  const handleToggleItem = (id: string) => {
    const next = { ...reflection, [id]: !reflection[id] };
    setReflection(next);
    if (next[id]) {
      playCorrectSound(soundEnabled);
    }
  };

  const handleSubmitReflection = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveReflection(reflection);
    setSavedNotice(true);
    playFanfareSound(soundEnabled);
    setTimeout(() => setSavedNotice(false), 3500);
  };

  const handleDownloadCertificatePng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 1120;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background putih bersih
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Bingkai luar berwarna Nusantara
    ctx.strokeStyle = '#DC2626';
    ctx.lineWidth = 18;
    ctx.strokeRect(32, 32, canvas.width - 64, canvas.height - 64);

    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 6;
    ctx.strokeRect(58, 58, canvas.width - 116, canvas.height - 116);

    // Pita atas 5 warna
    const stripeColors = ['#DC2626', '#E2E8F0', '#1D4ED8', '#F59E0B', '#059669'];
    const stripeW = (canvas.width - 140) / 5;
    stripeColors.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(70 + i * stripeW, 74, stripeW, 12);
    });

    // Judul Sertifikat
    ctx.fillStyle = '#1D4ED8';
    ctx.textAlign = 'center';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('MEDIA PEMBELAJARAN INTERAKTIF · PENDIDIKAN PANCASILA SD/MI', 800, 165);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 72px sans-serif';
    ctx.fillText('SERTIFIKAT PENGHARGAAN', 800, 255);

    ctx.fillStyle = '#475569';
    ctx.font = '28px sans-serif';
    ctx.fillText('Diberikan dengan bangga kepada:', 800, 340);

    // Nama Siswa
    ctx.fillStyle = '#DC2626';
    ctx.font = 'bold 64px sans-serif';
    ctx.fillText(progress.studentName, 800, 435);

    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(420, 460);
    ctx.lineTo(1180, 460);
    ctx.stroke();

    ctx.fillStyle = '#334155';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(
      `${progress.studentClass} · ${identity.schoolName}`,
      800,
      510
    );

    ctx.fillStyle = '#1E293B';
    ctx.font = '26px sans-serif';
    ctx.fillText(
      `Telah menyelesaikan pembelajaran interaktif "${identity.topic}"`,
      800,
      585
    );
    ctx.fillText(
      `dengan predikat pencapaian:`,
      800,
      628
    );

    // Kotak Predikat
    ctx.fillStyle = '#FEF3C7';
    ctx.fillRect(460, 660, 680, 96);
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 3;
    ctx.strokeRect(460, 660, 680, 96);

    ctx.fillStyle = '#92400E';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(`${category.title} (Nilai: ${finalDisplayScore})`, 800, 720);

    // Footer tanda tangan
    ctx.fillStyle = '#475569';
    ctx.font = '24px sans-serif';
    ctx.fillText(`Diterbitkan pada ${todayFormatted}`, 400, 880);

    ctx.fillText('Pengembang Media & Pendidik,', 1180, 865);
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 32px sans-serif';
    ctx.fillText(identity.developerName, 1180, 965);
    ctx.fillStyle = '#64748B';
    ctx.font = '22px sans-serif';
    ctx.fillText('Pendidikan Pancasila SD/MI', 1180, 1002);

    const link = document.createElement('a');
    const safeName = progress.studentName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    link.download = `Sertifikat_Pancasila_${safeName || 'siswa'}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="space-y-8">
      {/* Bagian 1: Rekap Evaluasi & Nilai */}
      <section className="no-print bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-emerald-700 mb-1">
              Evaluasi Akhir & Apresiasi Belajar
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Evaluasi Belajar & Sertifikat Penghargaan
            </h1>
          </div>
          {progress.quizScore === null && (
            <button
              type="button"
              onClick={onGoToQuiz}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl cursor-pointer self-start"
            >
              <span>Kerjakan Kuis Dulu untuk Nilai Resmi</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs font-semibold text-slate-500 mb-1">Materi Bertahap</p>
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums">
              {progress.completedMaterials.length} / {MATERIAL_STAGES.length}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs font-semibold text-slate-500 mb-1">Permainan Edukatif</p>
            <p className="text-2xl font-extrabold text-blue-700 tabular-nums">
              {gameScoreList.length} / 5 <span className="text-sm font-semibold text-slate-500">(Rata2: {avgGameScore})</span>
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs font-semibold text-slate-500 mb-1">Skor Kuis Interaktif</p>
            <p className="text-2xl font-extrabold text-emerald-700 tabular-nums">
              {progress.quizScore !== null ? `${progress.quizScore}` : 'Belum'}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
            <p className="text-xs font-semibold text-amber-800 mb-1">Predikat Saat Ini</p>
            <p className="text-base font-extrabold text-amber-950 leading-snug">
              {category.title}
            </p>
          </div>
        </div>

        {/* Refleksi Sikap Diri */}
        <form onSubmit={handleSubmitReflection} className="pt-4 border-t border-slate-200 space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Lembar Evaluasi Sikap Harian Siswa
            </h2>
            <p className="text-sm text-slate-600">
              Centang perilaku baik yang sudah kamu lakukan minggu ini dengan jujur:
            </p>
          </div>

          <div className="space-y-2.5">
            {SELF_REFLECTION_ITEMS.map((item) => {
              const checked = !!reflection[item.id];
              return (
                <label
                  key={item.id}
                  className={`flex items-start gap-3.5 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                    checked
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleToggleItem(item.id)}
                    className="mt-1 w-4 h-4 accent-emerald-600 cursor-pointer"
                  />
                  <div className="text-sm">
                    <span className="font-bold text-slate-900 mr-1.5">{item.sila} ·</span>
                    <span>{item.statement}</span>
                  </div>
                </label>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Simpan Evaluasi Sikap</span>
            </button>
            {savedNotice && (
              <span className="text-sm font-semibold text-emerald-700">
                Evaluasi sikap berhasil disimpan! Sertifikat siap diunduh.
              </span>
            )}
          </div>
        </form>
      </section>

      {/* Bagian 2: Sertifikat Penghargaan */}
      <section className="space-y-4">
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Award className="w-5 h-5 text-amber-600" />
            <span>Pratinjau Sertifikat Penghargaan</span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadCertificatePng}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl cursor-pointer shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Unduh Sertifikat (PNG)</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak</span>
            </button>
          </div>
        </div>

        {/* Kartu Sertifikat */}
        <div className="print-only-full bg-white border-8 border-double border-red-600 rounded-2xl p-6 sm:p-10 shadow-md relative overflow-hidden">
          <div className="grid grid-cols-5 h-2 rounded-full overflow-hidden mb-6" aria-hidden="true">
            <div className="bg-red-600" />
            <div className="bg-slate-200" />
            <div className="bg-blue-700" />
            <div className="bg-amber-400" />
            <div className="bg-emerald-600" />
          </div>

          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="flex items-center justify-center gap-3">
              <SilaEmblem silaNumber={0} className="w-14 h-14" />
            </div>
            <p className="text-xs sm:text-sm font-bold tracking-wider text-blue-700 uppercase">
              {identity.subject} · {identity.level}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              SERTIFIKAT PENGHARGAAN
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Diberikan dengan penuh rasa bangga kepada:
            </p>

            <div className="py-2 border-b-2 border-slate-300 max-w-md mx-auto">
              <p className="text-2xl sm:text-4xl font-extrabold text-red-700 font-display">
                {progress.studentName}
              </p>
            </div>
            <p className="text-sm font-semibold text-slate-700">
              {progress.studentClass} · {identity.schoolName}
            </p>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed pt-2">
              Telah aktif mempelajari materi bertahap, bermain edukatif, dan menyelesaikan evaluasi
              topik <strong className="text-slate-900">“{identity.topic}”</strong> dengan predikat:
            </p>

            <div className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-amber-50 border-2 border-amber-400 text-amber-950 font-extrabold text-base sm:text-lg">
              <Sparkles className="w-5 h-5 text-amber-600 shrink-0" />
              <span>
                {category.title} · Nilai {finalDisplayScore}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 text-sm text-slate-700">
              <div>
                <p className="text-slate-500">Tanggal Pencapaian</p>
                <p className="font-bold text-slate-900 mt-1">{todayFormatted}</p>
              </div>
              <div>
                <p className="text-slate-500">Pengembang Media Pembelajaran</p>
                <p className="font-bold text-slate-900 text-base mt-3 font-display">
                  {identity.developerName}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="no-print flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToMenu}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Menu Utama</span>
        </button>
      </div>
    </div>
  );
};
