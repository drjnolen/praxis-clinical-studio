import type { AgeBand } from '../types/curriculum';
import type { ReviewCard } from '../types/progress';

export type ReviewQuality = 1 | 3 | 4 | 5;

export interface CreateReviewCardParams {
  id: string;
  trackId: string;
  lessonId: string;
  prompt: string;
  answer: string;
  ageBand?: AgeBand;
}

const DEFAULT_EASE_FACTOR = 2.5;
const MIN_EASE_FACTOR = 1.3;
const MS_PER_DAY = 86_400_000;

function clampEaseFactor(value: number): number {
  const clamped = Math.max(MIN_EASE_FACTOR, value);
  return Math.round(clamped * 100) / 100;
}

function parseDateKeyToUtcMs(dateKey: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!match) {
    return null;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }
  return Date.UTC(year, month - 1, day);
}

/**
 * Returns local calendar date formatted as YYYY-MM-DD.
 */
export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Signed whole-day difference between two YYYY-MM-DD keys (toDateKey - fromDateKey).
 */
export function getDaysBetweenDateKeys(fromDateKey: string, toDateKey: string): number | null {
  const fromMs = parseDateKeyToUtcMs(fromDateKey);
  const toMs = parseDateKeyToUtcMs(toDateKey);
  if (fromMs === null || toMs === null) {
    return null;
  }
  return Math.round((toMs - fromMs) / MS_PER_DAY);
}

/**
 * Creates a new SM-2 review card ready for first active recall.
 */
export function createReviewCard(
  params: CreateReviewCardParams,
  now: Date = new Date()
): ReviewCard {
  return {
    id: params.id,
    trackId: params.trackId,
    lessonId: params.lessonId,
    prompt: params.prompt,
    answer: params.answer,
    ...(params.ageBand ? { ageBand: params.ageBand } : {}),
    easeFactor: DEFAULT_EASE_FACTOR,
    intervalDays: 0,
    repetitions: 0,
    nextReviewIso: now.toISOString(),
  };
}

/**
 * Applies the SM-2 spaced repetition algorithm to a clinical review card.
 * Quality ratings:
 * - 1: Again (lapse -> reset repetitions & 0-day immediate re-queue)
 * - 3: Hard  (slower interval growth, slight ease penalty)
 * - 4: Good  (standard SM-2 progression: 1d -> 6d -> interval * EF)
 * - 5: Easy  (accelerated interval growth, ease bonus)
 */
export function scheduleReview(
  card: ReviewCard,
  quality: ReviewQuality,
  now: Date = new Date()
): ReviewCard {
  const nowIso = now.toISOString();

  if (quality === 1) {
    const nextEaseFactor = clampEaseFactor(card.easeFactor - 0.2);
    return {
      ...card,
      easeFactor: nextEaseFactor,
      intervalDays: 0,
      repetitions: 0,
      lastReviewedIso: nowIso,
      nextReviewIso: nowIso,
    };
  }

  // Standard SM-2 ease factor delta: EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
  const qualityDiff = 5 - quality;
  const easeDelta = 0.1 - qualityDiff * (0.08 + qualityDiff * 0.02);
  const nextEaseFactor = clampEaseFactor(card.easeFactor + easeDelta);
  const nextRepetitions = card.repetitions + 1;

  let nextIntervalDays: number;

  if (quality === 3) {
    if (card.repetitions === 0) {
      nextIntervalDays = 1;
    } else if (card.repetitions === 1) {
      nextIntervalDays = 3;
    } else {
      nextIntervalDays = Math.max(card.intervalDays + 1, Math.round(card.intervalDays * 1.2));
    }
  } else if (quality === 4) {
    if (card.repetitions === 0) {
      nextIntervalDays = 1;
    } else if (card.repetitions === 1) {
      nextIntervalDays = 6;
    } else {
      nextIntervalDays = Math.max(
        card.intervalDays + 1,
        Math.round(card.intervalDays * nextEaseFactor)
      );
    }
  } else {
    // quality === 5 (Easy)
    if (card.repetitions === 0) {
      nextIntervalDays = 4;
    } else if (card.repetitions === 1) {
      nextIntervalDays = 8;
    } else {
      nextIntervalDays = Math.max(
        card.intervalDays + 2,
        Math.round(card.intervalDays * nextEaseFactor * 1.3)
      );
    }
  }

  const nextReviewDate = new Date(now.getTime() + nextIntervalDays * MS_PER_DAY);

  return {
    ...card,
    easeFactor: nextEaseFactor,
    intervalDays: nextIntervalDays,
    repetitions: nextRepetitions,
    lastReviewedIso: nowIso,
    nextReviewIso: nextReviewDate.toISOString(),
  };
}

/**
 * Returns all cards due at or before `now`, ordered most-overdue first.
 */
export function getDueCards(
  cards: Record<string, ReviewCard>,
  now: Date = new Date()
): ReviewCard[] {
  const nowMs = now.getTime();

  return Object.values(cards)
    .filter((card) => {
      const dueMs = Date.parse(card.nextReviewIso);
      return Number.isNaN(dueMs) || dueMs <= nowMs;
    })
    .sort((a, b) => {
      const aMs = Date.parse(a.nextReviewIso);
      const bMs = Date.parse(b.nextReviewIso);
      const safeA = Number.isNaN(aMs) ? 0 : aMs;
      const safeB = Number.isNaN(bMs) ? 0 : bMs;
      if (safeA !== safeB) {
        return safeA - safeB;
      }
      if (a.repetitions !== b.repetitions) {
        return a.repetitions - b.repetitions;
      }
      return a.id.localeCompare(b.id);
    });
}

/**
 * Computes the updated active streak when the clinician completes an activity on `today`.
 */
export function calculateStreak(
  lastActiveDate: string | null,
  currentStreak: number,
  today: string
): number {
  const safeCurrent = Math.max(0, Math.floor(currentStreak));

  if (!lastActiveDate) {
    return 1;
  }

  if (lastActiveDate === today) {
    return Math.max(1, safeCurrent);
  }

  const diffDays = getDaysBetweenDateKeys(lastActiveDate, today);

  if (diffDays === null) {
    return 1;
  }

  if (diffDays === 1) {
    return Math.max(1, safeCurrent) + 1;
  }

  if (diffDays < 0) {
    // Clock or timezone shift backward: preserve active streak without inflating.
    return Math.max(1, safeCurrent);
  }

  return 1;
}

/**
 * Computes the currently visible streak prior to a new activity on `today`.
 * If more than 1 calendar day has elapsed since `lastActiveDate`, the streak has expired.
 */
export function getActiveDisplayStreak(
  lastActiveDate: string | null,
  currentStreak: number,
  today: string
): number {
  if (!lastActiveDate || currentStreak <= 0) {
    return 0;
  }
  const diffDays = getDaysBetweenDateKeys(lastActiveDate, today);
  if (diffDays === null || diffDays > 1) {
    return 0;
  }
  return Math.floor(currentStreak);
}

/**
 * Formats an interval in days for concise SM-2 button labels.
 */
export function formatIntervalDays(days: number): string {
  if (days <= 0) {
    return 'Now';
  }
  if (days === 1) {
    return '1d';
  }
  if (days < 14) {
    return `${days}d`;
  }
  if (days < 60) {
    const weeks = Math.round(days / 7);
    return `${weeks}w`;
  }
  const months = Math.round(days / 30);
  return `${months}mo`;
}

/**
 * Previews the interval label a card will receive for a given quality rating.
 */
export function previewIntervalLabel(card: ReviewCard, quality: ReviewQuality): string {
  const projected = scheduleReview(card, quality);
  return formatIntervalDays(projected.intervalDays);
}
