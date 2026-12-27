import type { AgeBand } from './curriculum';

export interface ReviewCard {
  id: string; // Unique key e.g. `${lessonId}::${exerciseId}`
  trackId: string;
  lessonId: string;
  prompt: string;
  answer: string;
  ageBand?: AgeBand;
  easeFactor: number;    // SM-2 ease factor, default 2.5
  intervalDays: number;  // Days until next review
  repetitions: number;
  nextReviewIso: string; // ISO date string
  lastReviewedIso?: string;
}

export interface LessonProgress {
  lessonId: string;
  completedAtIso: string;
  accuracyPercent: number;
  attempts: number;
  bestAccuracyPercent: number;
}

export interface CaseProgress {
  caseId: string;
  completedAtIso: string;
  optimalChoices: number;
  totalStages: number;
  finalAllianceScore: number;
}

export interface BookmarkedPearl {
  id: string;
  trackId: string;
  title: string;
  text: string;
  savedAtIso: string;
}

export interface AppProgressState {
  version: number;
  xp: number;
  streakDays: number;
  lastActiveDate: string | null; // YYYY-MM-DD local date
  dailyXpGoal: number;
  todayXp: number;
  todayDate: string; // YYYY-MM-DD local date
  ageLens: AgeBand | 'all';
  theme: 'light' | 'dark';
  completedLessons: Record<string, LessonProgress>;
  completedCases: Record<string, CaseProgress>;
  reviewCards: Record<string, ReviewCard>;
  bookmarks: Record<string, BookmarkedPearl>;
}
