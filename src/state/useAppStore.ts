import { useCallback, useEffect, useState } from 'react';
import type { AgeBand, CaseSimulation, Exercise, Lesson } from '../types/curriculum';
import type {
  AppProgressState,
  BookmarkedPearl,
  CaseProgress,
  LessonProgress,
  ReviewCard,
} from '../types/progress';
import {
  calculateStreak,
  createReviewCard,
  getActiveDisplayStreak,
  getLocalDateKey,
  scheduleReview,
  type ReviewQuality,
} from '../engine/spacedRepetition';

export const STORAGE_KEY = 'praxis_clinical_state_v1';
const STATE_VERSION = 1;
const DEFAULT_DAILY_XP_GOAL = 60;
const REVIEW_XP_REWARD = 5;

export interface CompleteLessonResult {
  xpEarned: number;
  newCardsAdded: number;
}

export interface CompleteCaseResult {
  xpEarned: number;
}

export interface ImportProgressResult {
  ok: boolean;
  error?: string;
}

export interface AppStore {
  state: AppProgressState;
  completeLesson: (lesson: Lesson, accuracyPercent: number) => CompleteLessonResult;
  completeCase: (
    caseSim: CaseSimulation,
    optimalChoices: number,
    finalAllianceScore: number
  ) => CompleteCaseResult;
  rateReviewCard: (cardId: string, quality: ReviewQuality) => void;
  toggleBookmark: (pearl: Omit<BookmarkedPearl, 'savedAtIso'>) => void;
  setAgeLens: (lens: AgeBand | 'all') => void;
  toggleTheme: () => void;
  setDailyXpGoal: (goal: number) => void;
  exportProgressJson: () => string;
  importProgressJson: (json: string) => ImportProgressResult;
  resetProgress: () => void;
}

function createDefaultState(today: string = getLocalDateKey()): AppProgressState {
  return {
    version: STATE_VERSION,
    xp: 0,
    streakDays: 0,
    lastActiveDate: null,
    dailyXpGoal: DEFAULT_DAILY_XP_GOAL,
    todayXp: 0,
    todayDate: today,
    ageLens: 'all',
    theme: 'light',
    completedLessons: {},
    completedCases: {},
    reviewCards: {},
    bookmarks: {},
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isAgeBand(value: unknown): value is AgeBand {
  return value === 'child' || value === 'adolescent' || value === 'young_adult';
}

function isAgeLens(value: unknown): value is AgeBand | 'all' {
  return value === 'all' || isAgeBand(value);
}

function isTheme(value: unknown): value is 'light' | 'dark' {
  return value === 'light' || value === 'dark';
}

function sanitizeCompletedLessons(raw: unknown): Record<string, LessonProgress> {
  if (!isRecord(raw)) {
    return {};
  }
  const result: Record<string, LessonProgress> = {};
  for (const [key, entry] of Object.entries(raw)) {
    if (!isRecord(entry)) {
      continue;
    }
    if (
      typeof entry.lessonId === 'string' &&
      typeof entry.completedAtIso === 'string' &&
      typeof entry.accuracyPercent === 'number' &&
      typeof entry.attempts === 'number' &&
      typeof entry.bestAccuracyPercent === 'number'
    ) {
      result[key] = {
        lessonId: entry.lessonId,
        completedAtIso: entry.completedAtIso,
        accuracyPercent: Math.max(0, Math.min(100, Math.round(entry.accuracyPercent))),
        attempts: Math.max(1, Math.round(entry.attempts)),
        bestAccuracyPercent: Math.max(0, Math.min(100, Math.round(entry.bestAccuracyPercent))),
      };
    }
  }
  return result;
}

function sanitizeCompletedCases(raw: unknown): Record<string, CaseProgress> {
  if (!isRecord(raw)) {
    return {};
  }
  const result: Record<string, CaseProgress> = {};
  for (const [key, entry] of Object.entries(raw)) {
    if (!isRecord(entry)) {
      continue;
    }
    if (
      typeof entry.caseId === 'string' &&
      typeof entry.completedAtIso === 'string' &&
      typeof entry.optimalChoices === 'number' &&
      typeof entry.totalStages === 'number' &&
      typeof entry.finalAllianceScore === 'number'
    ) {
      result[key] = {
        caseId: entry.caseId,
        completedAtIso: entry.completedAtIso,
        optimalChoices: Math.max(0, Math.round(entry.optimalChoices)),
        totalStages: Math.max(1, Math.round(entry.totalStages)),
        finalAllianceScore: Math.round(entry.finalAllianceScore),
      };
    }
  }
  return result;
}

function sanitizeReviewCards(raw: unknown): Record<string, ReviewCard> {
  if (!isRecord(raw)) {
    return {};
  }
  const result: Record<string, ReviewCard> = {};
  for (const [key, entry] of Object.entries(raw)) {
    if (!isRecord(entry)) {
      continue;
    }
    if (
      typeof entry.id === 'string' &&
      typeof entry.trackId === 'string' &&
      typeof entry.lessonId === 'string' &&
      typeof entry.prompt === 'string' &&
      typeof entry.answer === 'string' &&
      typeof entry.easeFactor === 'number' &&
      typeof entry.intervalDays === 'number' &&
      typeof entry.repetitions === 'number' &&
      typeof entry.nextReviewIso === 'string'
    ) {
      result[key] = {
        id: entry.id,
        trackId: entry.trackId,
        lessonId: entry.lessonId,
        prompt: entry.prompt,
        answer: entry.answer,
        ...(isAgeBand(entry.ageBand) ? { ageBand: entry.ageBand } : {}),
        easeFactor: Math.max(1.3, entry.easeFactor),
        intervalDays: Math.max(0, Math.round(entry.intervalDays)),
        repetitions: Math.max(0, Math.round(entry.repetitions)),
        nextReviewIso: entry.nextReviewIso,
        ...(typeof entry.lastReviewedIso === 'string'
          ? { lastReviewedIso: entry.lastReviewedIso }
          : {}),
      };
    }
  }
  return result;
}

function sanitizeBookmarks(raw: unknown): Record<string, BookmarkedPearl> {
  if (!isRecord(raw)) {
    return {};
  }
  const result: Record<string, BookmarkedPearl> = {};
  for (const [key, entry] of Object.entries(raw)) {
    if (!isRecord(entry)) {
      continue;
    }
    if (
      typeof entry.id === 'string' &&
      typeof entry.trackId === 'string' &&
      typeof entry.title === 'string' &&
      typeof entry.text === 'string' &&
      typeof entry.savedAtIso === 'string'
    ) {
      result[key] = {
        id: entry.id,
        trackId: entry.trackId,
        title: entry.title,
        text: entry.text,
        savedAtIso: entry.savedAtIso,
      };
    }
  }
  return result;
}

function parseAndNormalizeState(raw: unknown): AppProgressState | null {
  if (!isRecord(raw)) {
    return null;
  }

  const today = getLocalDateKey();
  const base = createDefaultState(today);

  const xp = typeof raw.xp === 'number' && Number.isFinite(raw.xp) ? Math.max(0, Math.round(raw.xp)) : base.xp;
  const lastActiveDate =
    typeof raw.lastActiveDate === 'string' || raw.lastActiveDate === null
      ? raw.lastActiveDate
      : base.lastActiveDate;
  const rawStreak =
    typeof raw.streakDays === 'number' && Number.isFinite(raw.streakDays)
      ? Math.max(0, Math.round(raw.streakDays))
      : base.streakDays;
  const streakDays = getActiveDisplayStreak(lastActiveDate, rawStreak, today);

  const dailyXpGoal =
    typeof raw.dailyXpGoal === 'number' && Number.isFinite(raw.dailyXpGoal)
      ? Math.max(10, Math.min(500, Math.round(raw.dailyXpGoal)))
      : base.dailyXpGoal;

  const savedTodayDate = typeof raw.todayDate === 'string' ? raw.todayDate : today;
  const rawTodayXp =
    typeof raw.todayXp === 'number' && Number.isFinite(raw.todayXp)
      ? Math.max(0, Math.round(raw.todayXp))
      : 0;
  const todayXp = savedTodayDate === today ? rawTodayXp : 0;

  return {
    version: STATE_VERSION,
    xp,
    streakDays,
    lastActiveDate,
    dailyXpGoal,
    todayXp,
    todayDate: today,
    ageLens: isAgeLens(raw.ageLens) ? raw.ageLens : base.ageLens,
    theme: isTheme(raw.theme) ? raw.theme : base.theme,
    completedLessons: sanitizeCompletedLessons(raw.completedLessons),
    completedCases: sanitizeCompletedCases(raw.completedCases),
    reviewCards: sanitizeReviewCards(raw.reviewCards),
    bookmarks: sanitizeBookmarks(raw.bookmarks),
  };
}

function loadStateFromStorage(): AppProgressState {
  if (typeof window === 'undefined') {
    return createDefaultState();
  }
  try {
    const serialized = window.localStorage.getItem(STORAGE_KEY);
    if (!serialized) {
      return createDefaultState();
    }
    const parsed: unknown = JSON.parse(serialized);
    return parseAndNormalizeState(parsed) ?? createDefaultState();
  } catch {
    return createDefaultState();
  }
}

function persistStateToStorage(state: AppProgressState): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-browsing errors gracefully.
  }
}

function applyThemeAttribute(theme: 'light' | 'dark'): void {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme);
  }
}

function extractExerciseReviewCard(
  lesson: Lesson,
  exercise: Exercise,
  now: Date
): ReviewCard | null {
  const cardId = `${lesson.id}::${exercise.id}`;

  if (exercise.type === 'concept') {
    if (!exercise.clinicalPearl.trim()) {
      return null;
    }
    return createReviewCard(
      {
        id: cardId,
        trackId: lesson.trackId,
        lessonId: lesson.id,
        prompt: `${exercise.eyebrow}: ${exercise.title} — What is the core clinical pearl?`,
        answer: exercise.clinicalPearl,
        ageBand: lesson.ageBands.length === 1 ? lesson.ageBands[0] : undefined,
      },
      now
    );
  }

  if (!exercise.reviewPrompt.trim() || !exercise.reviewAnswer.trim()) {
    return null;
  }

  return createReviewCard(
    {
      id: cardId,
      trackId: lesson.trackId,
      lessonId: lesson.id,
      prompt: exercise.reviewPrompt,
      answer: exercise.reviewAnswer,
      ageBand: exercise.ageBand,
    },
    now
  );
}

/**
 * Harvests clinical pearls and active-recall review prompts from a lesson into the
 * SM-2 deck without overwriting existing review cards or their scheduling history.
 */
export function harvestLessonReviewCards(
  lesson: Lesson,
  existingCards: Record<string, ReviewCard>,
  now: Date = new Date()
): { nextCards: Record<string, ReviewCard>; addedCount: number } {
  const nextCards: Record<string, ReviewCard> = { ...existingCards };
  let addedCount = 0;

  for (const exercise of lesson.exercises) {
    const cardId = `${lesson.id}::${exercise.id}`;
    if (nextCards[cardId]) {
      continue;
    }
    const card = extractExerciseReviewCard(lesson, exercise, now);
    if (card) {
      nextCards[cardId] = card;
      addedCount += 1;
    }
  }

  return { nextCards, addedCount };
}

export function useAppStore(): AppStore {
  const [state, setState] = useState<AppProgressState>(() => loadStateFromStorage());

  useEffect(() => {
    persistStateToStorage(state);
  }, [state]);

  useEffect(() => {
    applyThemeAttribute(state.theme);
  }, [state.theme]);

  const completeLesson = useCallback(
    (lesson: Lesson, accuracyPercent: number): CompleteLessonResult => {
      const clampedAccuracy = Math.max(0, Math.min(100, Math.round(accuracyPercent)));
      const now = new Date();
      const nowIso = now.toISOString();
      const today = getLocalDateKey(now);

      const alreadyCompleted = Boolean(state.completedLessons[lesson.id]);
      const baseXp = alreadyCompleted
        ? Math.max(15, Math.round(lesson.xpReward * 0.5))
        : lesson.xpReward;
      const perfectionBonus = !alreadyCompleted && clampedAccuracy === 100 ? 10 : 0;
      const xpEarned = baseXp + perfectionBonus;

      const { addedCount: previewAddedCount } = harvestLessonReviewCards(
        lesson,
        state.reviewCards,
        now
      );

      setState((prev) => {
        const existingLesson = prev.completedLessons[lesson.id];
        const earned = existingLesson
          ? Math.max(15, Math.round(lesson.xpReward * 0.5))
          : lesson.xpReward + (clampedAccuracy === 100 ? 10 : 0);

        const baseTodayXp = prev.todayDate === today ? prev.todayXp : 0;
        const nextStreak = calculateStreak(prev.lastActiveDate, prev.streakDays, today);
        const { nextCards } = harvestLessonReviewCards(lesson, prev.reviewCards, now);

        const updatedLessonProgress: LessonProgress = {
          lessonId: lesson.id,
          completedAtIso: nowIso,
          accuracyPercent: clampedAccuracy,
          attempts: (existingLesson?.attempts ?? 0) + 1,
          bestAccuracyPercent: Math.max(
            existingLesson?.bestAccuracyPercent ?? 0,
            clampedAccuracy
          ),
        };

        return {
          ...prev,
          xp: prev.xp + earned,
          todayXp: baseTodayXp + earned,
          todayDate: today,
          streakDays: nextStreak,
          lastActiveDate: today,
          completedLessons: {
            ...prev.completedLessons,
            [lesson.id]: updatedLessonProgress,
          },
          reviewCards: nextCards,
        };
      });

      return { xpEarned, newCardsAdded: previewAddedCount };
    },
    [state.completedLessons, state.reviewCards]
  );

  const completeCase = useCallback(
    (
      caseSim: CaseSimulation,
      optimalChoices: number,
      finalAllianceScore: number
    ): CompleteCaseResult => {
      const now = new Date();
      const nowIso = now.toISOString();
      const today = getLocalDateKey(now);
      const alreadyCompleted = Boolean(state.completedCases[caseSim.id]);
      const xpEarned = alreadyCompleted
        ? Math.max(25, Math.round(caseSim.xpReward * 0.5))
        : caseSim.xpReward;

      setState((prev) => {
        const existingCase = prev.completedCases[caseSim.id];
        const earned = existingCase
          ? Math.max(25, Math.round(caseSim.xpReward * 0.5))
          : caseSim.xpReward;
        const baseTodayXp = prev.todayDate === today ? prev.todayXp : 0;
        const nextStreak = calculateStreak(prev.lastActiveDate, prev.streakDays, today);

        const updatedCaseProgress: CaseProgress = {
          caseId: caseSim.id,
          completedAtIso: nowIso,
          optimalChoices: Math.max(0, Math.round(optimalChoices)),
          totalStages: caseSim.stages.length,
          finalAllianceScore: Math.round(finalAllianceScore),
        };

        return {
          ...prev,
          xp: prev.xp + earned,
          todayXp: baseTodayXp + earned,
          todayDate: today,
          streakDays: nextStreak,
          lastActiveDate: today,
          completedCases: {
            ...prev.completedCases,
            [caseSim.id]: updatedCaseProgress,
          },
        };
      });

      return { xpEarned };
    },
    [state.completedCases]
  );

  const rateReviewCard = useCallback((cardId: string, quality: ReviewQuality): void => {
    const now = new Date();
    const today = getLocalDateKey(now);

    setState((prev) => {
      const card = prev.reviewCards[cardId];
      if (!card) {
        return prev;
      }

      const updatedCard = scheduleReview(card, quality, now);
      const baseTodayXp = prev.todayDate === today ? prev.todayXp : 0;
      const nextStreak = calculateStreak(prev.lastActiveDate, prev.streakDays, today);

      return {
        ...prev,
        xp: prev.xp + REVIEW_XP_REWARD,
        todayXp: baseTodayXp + REVIEW_XP_REWARD,
        todayDate: today,
        streakDays: nextStreak,
        lastActiveDate: today,
        reviewCards: {
          ...prev.reviewCards,
          [cardId]: updatedCard,
        },
      };
    });
  }, []);

  const toggleBookmark = useCallback((pearl: Omit<BookmarkedPearl, 'savedAtIso'>): void => {
    setState((prev) => {
      const nextBookmarks = { ...prev.bookmarks };
      if (nextBookmarks[pearl.id]) {
        delete nextBookmarks[pearl.id];
      } else {
        nextBookmarks[pearl.id] = {
          ...pearl,
          savedAtIso: new Date().toISOString(),
        };
      }
      return {
        ...prev,
        bookmarks: nextBookmarks,
      };
    });
  }, []);

  const setAgeLens = useCallback((lens: AgeBand | 'all'): void => {
    setState((prev) => {
      if (prev.ageLens === lens) {
        return prev;
      }
      return {
        ...prev,
        ageLens: lens,
      };
    });
  }, []);

  const toggleTheme = useCallback((): void => {
    setState((prev) => {
      const nextTheme: 'light' | 'dark' = prev.theme === 'light' ? 'dark' : 'light';
      applyThemeAttribute(nextTheme);
      return {
        ...prev,
        theme: nextTheme,
      };
    });
  }, []);

  const setDailyXpGoal = useCallback((goal: number): void => {
    const clampedGoal = Math.max(10, Math.min(500, Math.round(goal)));
    setState((prev) => ({
      ...prev,
      dailyXpGoal: clampedGoal,
    }));
  }, []);

  const exportProgressJson = useCallback((): string => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importProgressJson = useCallback((json: string): ImportProgressResult => {
    if (!json.trim()) {
      return { ok: false, error: 'Backup JSON is empty.' };
    }
    try {
      const parsed: unknown = JSON.parse(json);
      if (!isRecord(parsed)) {
        return { ok: false, error: 'Backup file must contain a JSON object.' };
      }
      if (
        typeof parsed.xp !== 'number' &&
        !isRecord(parsed.completedLessons) &&
        !isRecord(parsed.reviewCards)
      ) {
        return {
          ok: false,
          error: 'JSON does not appear to be a valid Praxis progress backup.',
        };
      }
      const normalized = parseAndNormalizeState(parsed);
      if (!normalized) {
        return { ok: false, error: 'Unable to parse Praxis clinical progress data.' };
      }
      applyThemeAttribute(normalized.theme);
      setState(normalized);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Invalid JSON syntax. Please check your backup file.' };
    }
  }, []);

  const resetProgress = useCallback((): void => {
    const fresh = createDefaultState();
    applyThemeAttribute(fresh.theme);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors.
      }
    }
    setState(fresh);
  }, []);

  return {
    state,
    completeLesson,
    completeCase,
    rateReviewCard,
    toggleBookmark,
    setAgeLens,
    toggleTheme,
    setDailyXpGoal,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  };
}
