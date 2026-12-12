import React from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Gamepad2,
  HelpCircle,
  PlaySquare,
  Target,
  UserCheck,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AppView, ClassIdentity, StudentProgress } from '../types/learning';
import { MATERIAL_STAGES } from '../data/pancasilaData';

interface MainMenuProps {
  identity: ClassIdentity;
  progress: StudentProgress;
  overallPercent: number;
  onNavigate: (view: AppView) => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  identity,
  progress,
  overallPercent,
  onNavigate,
}) => {
  const completedGamesCount = Object.keys(progress.gameScores).length;

  const menuCards: {
    view: AppView;
    number: string;
    title: string;
    description: string;
    statusText: string;
    isDone: boolean;
    icon: React.ReactNode;
    accentBg: string;
    accentText: string;
    borderHover: string;
  }[] = [
    {
      view: 'guide',
      number: '01',
      title: 'Petunjuk Penggunaan',
      description: 'Cara mudah belajar, bermain, dan menggunakan tombol navigasi.',
      statusText: 'Panduan Siswa & Guru',
      isDone: false,
      icon: <Compass className="w-6 h-6" />,
      accentBg: 'bg-blue-50',
      accentText: 'text-blue-700',
      borderHover: 'hover:border-blue-400',
    },
    {
      view: 'objectives',
      number: '02',
      title: 'Tujuan Pembelajaran',
      description: 'Lihat Capaian (CP), Alur (ATP), dan Tujuan Pembelajaran (TP).',
      statusText: 'Kurikulum Merdeka Fase B',
      isDone: false,
      icon: <Target className="w-6 h-6" />,
      accentBg: 'bg-red-50',
      accentText: 'text-red-700',
      borderHover: 'hover:border-red-400',
    },
    {
      view: 'materials',
      number: '03',
      title: 'Materi Pembelajaran',
      description: 'Pelajari 5 sila bertahap dengan ilustrasi, cerita, dan aktivitas.',
      statusText: `${progress.completedMaterials.length} dari ${MATERIAL_STAGES.length} tahap selesai`,
      isDone: progress.completedMaterials.length === MATERIAL_STAGES.length,
      icon: <BookOpen className="w-6 h-6" />,
      accentBg: 'bg-emerald-50',
      accentText: 'text-emerald-700',
      borderHover: 'hover:border-emerald-400',
    },
    {
      view: 'video',
      number: '04',
      title: 'Video Pembelajaran',
      description: 'Tonton video cerita Pancasila atau sisipkan tautan video guru.',
      statusText: progress.videoWatched ? 'Sudah ditonton' : 'Siap diputar di kelas',
      isDone: progress.videoWatched,
      icon: <PlaySquare className="w-6 h-6" />,
      accentBg: 'bg-amber-50',
      accentText: 'text-amber-700',
      borderHover: 'hover:border-amber-400',
    },
    {
      view: 'games',
      number: '05',
      title: 'Permainan Edukatif',
      description: '5 game seru lengkap dengan info CP, ATP, & TP di setiap tantangan.',
      statusText: `${completedGamesCount} dari 5 game dimainkan`,
      isDone: completedGamesCount === 5,
      icon: <Gamepad2 className="w-6 h-6" />,
      accentBg: 'bg-blue-50',
      accentText: 'text-blue-700',
      borderHover: 'hover:border-blue-400',
    },
    {
      view: 'quiz',
      number: '06',
      title: 'Kuis Interaktif',
      description: '12 soal pilihan ganda dengan pembahasan langsung & skor otomatis.',
      statusText:
        progress.quizScore !== null
          ? `Skor terakhir: ${progress.quizScore}`
          : '12 soal · 1 soal per halaman',
      isDone: progress.quizScore !== null,
      icon: <HelpCircle className="w-6 h-6" />,
      accentBg: 'bg-red-50',
      accentText: 'text-red-700',
      borderHover: 'hover:border-red-400',
    },
    {
      view: 'evaluation',
      number: '07',
      title: 'Evaluasi & Sertifikat',
      description: 'Refleksi sikap harian, rekap nilai, dan cetak sertifikat penghargaan.',
      statusText: progress.selfReflectionDone ? 'Refleksi selesai · Siap cetak' : 'Penilaian diri & sertifikat',
      isDone: progress.selfReflectionDone && progress.quizScore !== null,
      icon: <Award className="w-6 h-6" />,
      accentBg: 'bg-amber-50',
      accentText: 'text-amber-700',
      borderHover: 'hover:border-amber-400',
    },
    {
      view: 'profile',
      number: '08',
      title: 'Profil Pengembang',
      description: `Mengenal pengembang media: ${identity.developerName}.`,
      statusText: 'Identitas Pengembang & Info Media',
      isDone: false,
      icon: <UserCheck className="w-6 h-6" />,
      accentBg: 'bg-emerald-50',
      accentText: 'text-emerald-700',
      borderHover: 'hover:border-emerald-400',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Banner Sambutan & Progress Belajar */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-blue-700">
              {identity.subject} · {progress.studentClass} · {identity.semester}
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Selamat datang, {progress.studentName}!
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Pilih menu di bawah ini untuk memulai petualangan belajarmu tentang{' '}
              <span className="font-semibold text-slate-800">{identity.topic}</span>.
            </p>
          </div>

          <div className="w-full lg:w-80 bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 shrink-0">
            <div className="flex items-center justify-between text-sm font-semibold text-slate-800 mb-2">
              <span>Perkembangan Belajarmu</span>
              <span className="tabular-nums text-emerald-700">{overallPercent}%</span>
            </div>
            <div
              className="w-full h-3 bg-slate-200 rounded-full overflow-hidden mb-2.5"
              role="progressbar"
              aria-valuenow={overallPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Perkembangan belajar siswa"
            >
              <div
                className="h-full bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 transition-all duration-500"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
            <p className="text-xs text-slate-600">
              Selesaikan materi, permainan, dan kuis untuk membuka Sertifikat Penghargaan.
            </p>
          </div>
        </div>
      </section>

      {/* Grid 8 Kartu Menu Utama */}
      <section aria-label="Menu Utama Pembelajaran">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {menuCards.map((card, idx) => (
            <motion.button
              key={card.view}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.03 }}
              onClick={() => onNavigate(card.view)}
              className={`group text-left bg-white border border-slate-200 ${card.borderHover} rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl ${card.accentBg} ${card.accentText} flex items-center justify-center shrink-0`}
                  >
                    {card.icon}
                  </div>
                  <span className="text-xs font-bold text-slate-400 tabular-nums">
                    {card.number}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-slate-900 mb-1.5 group-hover:text-blue-700 transition-colors">
                  {card.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{card.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs font-semibold">
                <span className={card.isDone ? 'text-emerald-700 flex items-center gap-1' : 'text-slate-600'}>
                  {card.isDone && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                  <span className="truncate">{card.statusText}</span>
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-700 group-hover:translate-x-0.5 transition-all shrink-0" />
              </div>
            </motion.button>
          ))}
        </div>
      </section>
    </div>
  );
};
