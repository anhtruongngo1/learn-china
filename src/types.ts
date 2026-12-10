export type BookNumber = 1 | 2 | 3 | 4 | 5 | 6;
export type HskLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
export type HskTier = 'elementary' | 'intermediate' | 'advanced';
export type TtsRate = 0.75 | 1.0;

export interface VocabExample {
  hanzi: string;
  pinyin: string;
  meaning: string;
}

export interface VocabWord {
  id: string;
  hanzi: string;
  pinyin: string;
  pinyinPlain: string;
  hanViet: string;
  pos: string;
  book: BookNumber;
  lesson: number;
  hsk: HskLevel;
  topic: string;
  meaning: string;
  example: VocabExample;
  isCustom?: boolean;
}

export interface DialogueLine {
  speaker: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
}

export interface GrammarPoint {
  title: string;
  formula: string;
  explanation: string;
  examples: VocabExample[];
  pitfalls?: string[];
}

export interface LessonItem {
  id: string;
  book: BookNumber;
  lessonNumber: number;
  hsk: HskLevel;
  titleZh: string;
  titlePinyin: string;
  titleVi: string;
  summary: string;
  objectives: string[];
  dialogue: DialogueLine[];
  grammar: GrammarPoint[];
  linkedExerciseId?: string;
}

export type QuestionType =
  | 'multiple_choice'
  | 'fill_blank'
  | 'error_correction'
  | 'sentence_reorder';

export interface ExerciseQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  promptZh?: string;
  promptPinyin?: string;
  options?: string[];
  words?: string[]; // for sentence_reorder
  correctAnswer: string;
  acceptedAnswers?: string[];
  explanation: string;
  ttsText?: string;
}

export interface ExerciseSet {
  id: string;
  title: string;
  description: string;
  book?: BookNumber;
  hsk?: HskLevel;
  hskRangeLabel?: string; // VD: "HSK 1", "HSK 4", "HSK 7–9"
  topic: string;
  questions: ExerciseQuestion[];
  isBuiltIn?: boolean;
  createdAt: number;
  updatedAt?: number;
}

export interface PracticeRecord {
  id: string;
  exerciseId: string;
  exerciseTitle: string;
  score: number;
  total: number;
  percentage: number;
  completedAt: number;
  durationSeconds?: number;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  ttsRate: TtsRate;
  geminiApiKey: string;
  geminiModel: string;
  availableModels: string[];
}

export interface SyncableUserData {
  customExercises: ExerciseSet[];
  practiceHistory: PracticeRecord[];
  customVocab: VocabWord[];
  completedLessons: string[];
  masteredVocabIds: string[];
  completedDailyDays: number[];
  updatedAt: number;
}
