export type AppView =
  | 'opening'
  | 'menu'
  | 'guide'
  | 'objectives'
  | 'materials'
  | 'video'
  | 'games'
  | 'quiz'
  | 'evaluation'
  | 'profile';

export type GameId = 'match' | 'guess' | 'truefalse' | 'word' | 'dragdrop';

export interface ClassIdentity {
  subject: string;
  level: string;
  grade: string;
  semester: string;
  topic: string;
  schoolName: string;
  developerName: string;
}

export interface LearningObjective {
  id: string;
  code: string;
  silaNumber?: number;
  title: string;
  description: string;
  atpRef: string;
  linkedModule: string;
}

export interface MaterialStage {
  id: string;
  stepNumber: number;
  silaNumber: number; // 0 for introduction, 1-5 for Sila 1-5
  title: string;
  subtitle: string;
  silaText: string;
  symbolName: string;
  accentColor: 'red' | 'blue' | 'amber' | 'emerald' | 'slate';
  imagePath: string;
  imageAlt: string;
  explanation: string;
  meaningOfSymbol: string;
  dailyExamples: {
    environment: 'Di Rumah' | 'Di Sekolah' | 'Di Masyarakat';
    example: string;
  }[];
  story: {
    title: string;
    paragraphs: string[];
    moral: string;
  };
  miniActivity: {
    question: string;
    options: string[];
    correctIndex: number;
    feedback: string;
  };
}

export interface GameCurriculumMeta {
  gameId: GameId;
  title: string;
  subtitle: string;
  cpSnippet: string;
  atpCode: string;
  atpText: string;
  tpCode: string;
  tpText: string;
  accentColor: 'red' | 'blue' | 'amber' | 'emerald';
}

export interface QuizQuestion {
  id: number;
  silaRef: number;
  tpCode: string;
  question: string;
  imagePath?: string;
  imageAlt?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StudentProgress {
  studentName: string;
  studentClass: string;
  completedMaterials: string[];
  videoWatched: boolean;
  gameScores: Partial<Record<GameId, number>>;
  quizScore: number | null;
  quizCorrectCount: number;
  quizTotalCount: number;
  selfReflectionDone: boolean;
  reflectionAnswers: Record<string, boolean>;
}
