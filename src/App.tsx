/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { Volume2, VolumeX, UserRound } from 'lucide-react';
import { DEFAULT_IDENTITY, MATERIAL_STAGES } from './data/pancasilaData';
import { AppView, ClassIdentity, GameId, StudentProgress } from './types/learning';
import { OpeningPage } from './components/OpeningPage';
import { MainMenu } from './components/MainMenu';
import { GuidePage, ObjectivesPage } from './components/GuideAndObjectives';
import { MaterialsModule } from './components/MaterialsModule';
import { VideoModule } from './components/VideoModule';
import { GamesModule } from './components/GamesModule';
import { QuizModule } from './components/QuizModule';
import { EvaluationAndCertificate } from './components/EvaluationAndCertificate';
import { ProfilePage } from './components/ProfilePage';
import { playClickSound, stopIndonesianSpeech } from './utils/sound';

const STORAGE_PROGRESS_KEY = 'petualangan_pancasila_progress_v1';
const STORAGE_IDENTITY_KEY = 'petualangan_pancasila_identity_v1';

const INITIAL_PROGRESS: StudentProgress = {
  studentName: '',
  studentClass: DEFAULT_IDENTITY.grade,
  completedMaterials: [],
  videoWatched: false,
  gameScores: {},
  quizScore: null,
  quizCorrectCount: 0,
  quizTotalCount: 12,
  selfReflectionDone: false,
  reflectionAnswers: {},
};

export default function App() {
  const [identity, setIdentity] = useState<ClassIdentity>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_IDENTITY_KEY);
      return saved ? { ...DEFAULT_IDENTITY, ...JSON.parse(saved) } : DEFAULT_IDENTITY;
    } catch {
      return DEFAULT_IDENTITY;
    }
  });

  const [progress, setProgress] = useState<StudentProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PROGRESS_KEY);
      return saved ? { ...INITIAL_PROGRESS, ...JSON.parse(saved) } : INITIAL_PROGRESS;
    } catch {
      return INITIAL_PROGRESS;
    }
  });

  const [view, setView] = useState<AppView>('opening');
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_IDENTITY_KEY, JSON.stringify(identity));
    } catch {
      // ignore storage errors
    }
  }, [identity]);

  const overallPercent = useMemo(() => {
    // 6 materials (35%), 1 video (10%), 5 games (30%), 1 quiz (15%), 1 reflection (10%)
    const materialRatio = progress.completedMaterials.length / MATERIAL_STAGES.length;
    const videoRatio = progress.videoWatched ? 1 : 0;
    const gamesRatio = Object.keys(progress.gameScores).length / 5;
    const quizRatio = progress.quizScore !== null ? 1 : 0;
    const reflectionRatio = progress.selfReflectionDone ? 1 : 0;

    return Math.round(
      materialRatio * 35 +
        videoRatio * 10 +
        gamesRatio * 30 +
        quizRatio * 15 +
        reflectionRatio * 10
    );
  }, [progress]);

  const navigateTo = (nextView: AppView) => {
    playClickSound(soundEnabled);
    stopIndonesianSpeech();
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartLearning = (studentName: string, studentClass: string) => {
    playClickSound(soundEnabled);
    setProgress((prev) => ({
      ...prev,
      studentName,
      studentClass,
    }));
    setView('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteMaterial = (stageId: string) => {
    setProgress((prev) => {
      if (prev.completedMaterials.includes(stageId)) return prev;
      return {
        ...prev,
        completedMaterials: [...prev.completedMaterials, stageId],
      };
    });
  };

  const handleMarkVideoWatched = () => {
    setProgress((prev) => (prev.videoWatched ? prev : { ...prev, videoWatched: true }));
  };

  const handleSaveGameScore = (gameId: GameId, score: number) => {
    setProgress((prev) => ({
      ...prev,
      gameScores: {
        ...prev.gameScores,
        [gameId]: Math.max(prev.gameScores[gameId] ?? 0, score),
      },
    }));
  };

  const handleCompleteQuiz = (score: number, correctCount: number, totalCount: number) => {
    setProgress((prev) => ({
      ...prev,
      quizScore: score,
      quizCorrectCount: correctCount,
      quizTotalCount: totalCount,
    }));
  };

  const handleSaveReflection = (answers: Record<string, boolean>) => {
    setProgress((prev) => ({
      ...prev,
      selfReflectionDone: true,
      reflectionAnswers: answers,
    }));
  };

  const handleSwitchStudent = () => {
    playClickSound(soundEnabled);
    stopIndonesianSpeech();
    setView('opening');
  };

  if (view === 'opening') {
    return (
      <OpeningPage
        identity={identity}
        initialName={progress.studentName}
        initialClass={progress.studentClass}
        onStart={handleStartLearning}
      />
    );
  }

  const navItems: { view: AppView; label: string }[] = [
    { view: 'menu', label: 'Menu' },
    { view: 'materials', label: 'Materi' },
    { view: 'games', label: 'Permainan' },
    { view: 'quiz', label: 'Kuis' },
    { view: 'evaluation', label: 'Evaluasi' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* Top Bar 3-Zona Bersih */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="grid grid-cols-5 h-1 w-full" aria-hidden="true">
          <div className="bg-red-600" />
          <div className="bg-white" />
          <div className="bg-blue-700" />
          <div className="bg-amber-400" />
          <div className="bg-emerald-600" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-8">
          {/* Zona 1: Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('menu')}
            className="text-base sm:text-lg font-extrabold text-slate-900 font-display whitespace-nowrap shrink-0 cursor-pointer hover:text-red-600 transition-colors"
          >
            Petualangan Pancasila
          </button>

          {/* Zona 2: 5 Tautan Navigasi Satu Baris */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            {navItems.map((item) => {
              const active = view === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => navigateTo(item.view)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-red-600 border-red-600'
                      : 'border-transparent hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zona 3: 1 Tombol Aksi Utama (Suara Efek) */}
          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4 text-emerald-700" />
                <span>Suara Aktif</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-slate-500" />
                <span>Suara Mati</span>
              </>
            )}
          </button>
        </div>

        {/* Navigasi Mobile Ringkas */}
        <nav
          aria-label="Navigasi seluler"
          className="md:hidden flex items-center justify-around border-t border-slate-100 px-2 py-1.5 text-xs font-semibold text-slate-600"
        >
          {navItems.map((item) => {
            const active = view === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => navigateTo(item.view)}
                className={`px-2 py-1 rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-red-600 bg-red-50' : 'text-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Konten Utama */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Bilah Info Siswa & Progress Perkembangan Belajar */}
        {view !== 'menu' && (
          <div className="no-print bg-white border border-slate-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700">
              <UserRound className="w-4 h-4 text-blue-700 shrink-0" />
              <span className="font-bold text-slate-900">{progress.studentName}</span>
              <span aria-hidden="true">·</span>
              <span>{progress.studentClass}</span>
              <button
                type="button"
                onClick={handleSwitchStudent}
                className="text-xs font-semibold text-blue-700 hover:underline ml-1 cursor-pointer"
              >
                Ganti Nama
              </button>
            </div>

            <div className="flex items-center gap-3 flex-1 max-w-xs min-w-[180px]">
              <span className="text-xs font-semibold text-slate-600 whitespace-nowrap">
                Progres
              </span>
              <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-600 transition-all duration-300"
                  style={{ width: `${overallPercent}%` }}
                />
              </div>
              <span className="text-xs font-bold text-emerald-700 tabular-nums">
                {overallPercent}%
              </span>
            </div>
          </div>
        )}

        {view === 'menu' && (
          <MainMenu
            identity={identity}
            progress={progress}
            overallPercent={overallPercent}
            onNavigate={navigateTo}
          />
        )}

        {view === 'guide' && (
          <GuidePage
            onBack={() => navigateTo('menu')}
            onNext={() => navigateTo('objectives')}
          />
        )}

        {view === 'objectives' && (
          <ObjectivesPage
            identity={identity}
            onUpdateIdentity={setIdentity}
            onBack={() => navigateTo('guide')}
            onNext={() => navigateTo('materials')}
            onNavigate={navigateTo}
          />
        )}

        {view === 'materials' && (
          <MaterialsModule
            completedIds={progress.completedMaterials}
            soundEnabled={soundEnabled}
            onCompleteStage={handleCompleteMaterial}
            onBackToMenu={() => navigateTo('menu')}
            onGoToVideo={() => navigateTo('video')}
          />
        )}

        {view === 'video' && (
          <VideoModule
            videoWatched={progress.videoWatched}
            onMarkWatched={handleMarkVideoWatched}
            onBack={() => navigateTo('materials')}
            onNext={() => navigateTo('games')}
          />
        )}

        {view === 'games' && (
          <GamesModule
            gameScores={progress.gameScores}
            soundEnabled={soundEnabled}
            onSaveGameScore={handleSaveGameScore}
            onBackToMenu={() => navigateTo('menu')}
            onGoToQuiz={() => navigateTo('quiz')}
          />
        )}

        {view === 'quiz' && (
          <QuizModule
            studentName={progress.studentName}
            soundEnabled={soundEnabled}
            onCompleteQuiz={handleCompleteQuiz}
            onBackToMenu={() => navigateTo('menu')}
            onGoToEvaluation={() => navigateTo('evaluation')}
          />
        )}

        {view === 'evaluation' && (
          <EvaluationAndCertificate
            identity={identity}
            progress={progress}
            soundEnabled={soundEnabled}
            onSaveReflection={handleSaveReflection}
            onBackToMenu={() => navigateTo('menu')}
            onGoToQuiz={() => navigateTo('quiz')}
          />
        )}

        {view === 'profile' && (
          <ProfilePage
            identity={identity}
            onBackToMenu={() => navigateTo('menu')}
          />
        )}
      </main>

      <footer className="no-print border-t border-slate-200 bg-white py-4 px-6 text-center text-xs sm:text-sm text-slate-500">
        <span>
          {identity.subject} · {identity.level} · Dikembangkan oleh{' '}
          <strong className="text-slate-700">{identity.developerName}</strong>
        </span>
      </footer>
    </div>
  );
}
