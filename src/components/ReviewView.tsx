import { useMemo, useRef, useState, type ChangeEvent, type JSX } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Eye,
  Layers,
  Moon,
  RotateCcw,
  Smartphone,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react';
import type { AgeBand, ClinicalTrack } from '../types/curriculum';
import type { AppProgressState, ReviewCard } from '../types/progress';
import type { ImportProgressResult } from '../state/useAppStore';
import {
  formatIntervalDays,
  getActiveDisplayStreak,
  getLocalDateKey,
  previewIntervalLabel,
  type ReviewQuality,
} from '../engine/spacedRepetition';

export interface ReviewViewProps {
  tracks: ClinicalTrack[];
  state: AppProgressState;
  dueCards: ReviewCard[];
  onRateCard: (cardId: string, quality: ReviewQuality) => void;
  onRemoveBookmark: (id: string) => void;
  onSetDailyGoal: (goal: number) => void;
  onToggleTheme: () => void;
  onExportJson: () => string;
  onImportJson: (json: string) => ImportProgressResult;
  onResetProgress: () => void;
  canInstallPwa: boolean;
  onInstallPwa: () => void;
}

const DAILY_GOAL_OPTIONS: readonly number[] = [30, 60, 100];

const RATING_OPTIONS: ReadonlyArray<{
  quality: ReviewQuality;
  label: string;
  className: string;
}> = [
  { quality: 1, label: 'Again', className: 'is-again' },
  { quality: 3, label: 'Hard', className: 'is-hard' },
  { quality: 4, label: 'Good', className: 'is-good' },
  { quality: 5, label: 'Easy', className: 'is-easy' },
];

function formatAgeBandLabel(ageBand: AgeBand): string {
  switch (ageBand) {
    case 'child':
      return 'Child 6–11';
    case 'adolescent':
      return 'Adolescent 12–17';
    case 'young_adult':
      return 'Young Adult 18–26';
  }
}

function formatNextDueDate(isoString: string): string {
  const parsed = Date.parse(isoString);
  if (Number.isNaN(parsed)) {
    return 'Soon';
  }
  const diffHours = Math.max(0, Math.round((parsed - Date.now()) / 3_600_000));
  if (diffHours < 1) {
    return 'Due now';
  }
  if (diffHours < 24) {
    return `In ${diffHours}h`;
  }
  const diffDays = Math.round(diffHours / 24);
  return `In ${formatIntervalDays(diffDays)}`;
}

export function ReviewView({
  tracks,
  state,
  dueCards,
  onRateCard,
  onRemoveBookmark,
  onSetDailyGoal,
  onToggleTheme,
  onExportJson,
  onImportJson,
  onResetProgress,
  canInstallPwa,
  onInstallPwa,
}: ReviewViewProps): JSX.Element {
  const [revealedCardKey, setRevealedCardKey] = useState<string | null>(null);
  const [isBrowsingDeck, setIsBrowsingDeck] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [dataNotice, setDataNotice] = useState<{
    tone: 'success' | 'error';
    message: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const trackMap = useMemo(() => {
    const map = new Map<string, ClinicalTrack>();
    for (const track of tracks) {
      map.set(track.id, track);
    }
    return map;
  }, [tracks]);

  const allCards = useMemo(() => {
    return Object.values(state.reviewCards).sort((a, b) => {
      const aTime = Date.parse(a.nextReviewIso);
      const bTime = Date.parse(b.nextReviewIso);
      return (Number.isNaN(aTime) ? 0 : aTime) - (Number.isNaN(bTime) ? 0 : bTime);
    });
  }, [state.reviewCards]);

  const totalCards = allCards.length;
  const activeCard = dueCards[0] ?? null;
  const activeCardKey = activeCard
    ? `${activeCard.id}::${activeCard.lastReviewedIso ?? 'new'}::${activeCard.repetitions}`
    : null;
  const isAnswerRevealed = activeCardKey !== null && revealedCardKey === activeCardKey;

  const nextScheduledCard = allCards[0] ?? null;

  const totalLessons = useMemo(
    () => tracks.reduce((sum, track) => sum + track.lessons.length, 0),
    [tracks]
  );
  const completedLessonCount = useMemo(
    () =>
      tracks.reduce(
        (sum, track) =>
          sum + track.lessons.filter((lesson) => Boolean(state.completedLessons[lesson.id])).length,
        0
      ),
    [tracks, state.completedLessons]
  );

  const totalCases = tracks.length;
  const completedCaseCount = useMemo(
    () => tracks.filter((track) => Boolean(state.completedCases[track.caseSimulation.id])).length,
    [tracks, state.completedCases]
  );

  const displayStreak = getActiveDisplayStreak(
    state.lastActiveDate,
    state.streakDays,
    getLocalDateKey()
  );

  const sortedBookmarks = useMemo(() => {
    return Object.values(state.bookmarks).sort((a, b) =>
      b.savedAtIso.localeCompare(a.savedAtIso)
    );
  }, [state.bookmarks]);

  const handleRate = (cardId: string, quality: ReviewQuality): void => {
    setRevealedCardKey(null);
    onRateCard(cardId, quality);
  };

  const handleExportBackup = (): void => {
    const json = onExportJson();
    const dateKey = getLocalDateKey();
    try {
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `praxis-clinical-backup-${dateKey}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
      setDataNotice({
        tone: 'success',
        message: `Backup exported as praxis-clinical-backup-${dateKey}.json.`,
      });
    } catch {
      setDataNotice({
        tone: 'error',
        message: 'Could not trigger file download in this browser context.',
      });
    }
  };

  const handleImportFileChange = async (
    event: ChangeEvent<HTMLInputElement>
  ): Promise<void> => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) {
      return;
    }
    try {
      const rawText = await file.text();
      const result = onImportJson(rawText);
      if (result.ok) {
        setConfirmingReset(false);
        setDataNotice({
          tone: 'success',
          message: 'Clinical progress backup restored cleanly.',
        });
      } else {
        setDataNotice({
          tone: 'error',
          message: result.error ?? 'Unable to import backup file.',
        });
      }
    } catch {
      setDataNotice({
        tone: 'error',
        message: 'Unable to read the selected JSON file.',
      });
    }
  };

  const handleConfirmReset = (): void => {
    onResetProgress();
    setConfirmingReset(false);
    setRevealedCardKey(null);
    setIsBrowsingDeck(false);
    setDataNotice({
      tone: 'success',
      message: 'Local progress reset to a fresh slate.',
    });
  };

  const activeTrack = activeCard ? trackMap.get(activeCard.trackId) : undefined;

  return (
    <div className="stack-lg anim-fade-up">
      <section className="stack-xs">
        <span className="eyebrow">Active Recall &amp; Clinical Mastery</span>
        <h1 className="h1">Review &amp; Profile</h1>
        <p className="muted">
          Consolidate clinical heuristics with SM-2 spaced repetition, inspect competency
          across all 8 domains, and manage your offline phone setup.
        </p>
      </section>

      {/* =====================================================================
          1. SPACED-REPETITION MASTERY DECK
         ===================================================================== */}
      <section className="stack-sm" aria-label="Spaced-repetition mastery deck">
        <div className="section-heading">
          <div className="row" style={{ gap: 7 }}>
            <Layers size={18} aria-hidden="true" style={{ color: 'var(--brand-primary)' }} />
            <h2 className="h3">Spaced-Repetition Deck</h2>
          </div>
          <div className="row" style={{ gap: 6 }}>
            <span className={`badge${dueCards.length > 0 ? ' badge-warning' : ' badge-success'}`}>
              {dueCards.length} Due
            </span>
            <span className="badge badge-neutral mono">{totalCards} Total</span>
          </div>
        </div>

        {totalCards === 0 ? (
          <div className="empty-state">
            <Layers size={30} aria-hidden="true" style={{ color: 'var(--brand-primary)' }} />
            <div className="stack-xs">
              <h3 className="h4">Your SM-2 Clinical Deck Is Ready</h3>
              <p className="muted" style={{ fontSize: 'var(--text-sm)' }}>
                Completing any lesson automatically harvests its clinical pearls and
                active-recall prompts into your spaced-repetition queue so nuanced
                mechanisms stick between sessions.
              </p>
            </div>
          </div>
        ) : activeCard ? (
          <article
            key={activeCardKey}
            className="review-flashcard"
            data-accent={activeTrack?.accent ?? 'sage'}
          >
            <div className="stack-sm">
              <div className="row-between">
                <div className="row-wrap" style={{ gap: 6 }}>
                  <span className="badge">{activeTrack?.shortTitle ?? activeCard.trackId}</span>
                  {activeCard.ageBand ? (
                    <span className="tag">{formatAgeBandLabel(activeCard.ageBand)}</span>
                  ) : null}
                </div>
                <span className="subtle-text mono">
                  1 of {dueCards.length} due
                </span>
              </div>

              <div className="stack-xs" style={{ paddingTop: 4 }}>
                <span className="eyebrow">Active Recall Prompt</span>
                <p className="exercise-prompt">{activeCard.prompt}</p>
              </div>
            </div>

            {!isAnswerRevealed ? (
              <button
                type="button"
                className="btn btn-primary btn-block"
                onClick={() => setRevealedCardKey(activeCardKey)}
              >
                <Eye size={18} aria-hidden="true" />
                <span>Reveal Clinical Pearl</span>
              </button>
            ) : (
              <div className="review-flashcard-answer">
                <span className="eyebrow" style={{ color: 'var(--track-accent-ink)' }}>
                  Clinical Pearl
                </span>
                <p style={{ fontSize: 'var(--text-base)', lineHeight: 'var(--leading-relaxed)' }}>
                  {activeCard.answer}
                </p>

                <div className="stack-xs" style={{ marginTop: 8 }}>
                  <span className="subtle-text">
                    Rate your recall precision (+5 XP per review):
                  </span>
                  <div className="rating-row" role="group" aria-label="SM-2 recall rating">
                    {RATING_OPTIONS.map(({ quality, label, className }) => (
                      <button
                        key={quality}
                        type="button"
                        className={`rating-btn ${className}`}
                        onClick={() => handleRate(activeCard.id, quality)}
                      >
                        <span>{label}</span>
                        <span className="rating-btn-interval">
                          {previewIntervalLabel(activeCard, quality)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </article>
        ) : (
          <div className="card stack-md">
            <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
              <CheckCircle2
                size={26}
                aria-hidden="true"
                style={{ color: 'var(--success)', flexShrink: 0, marginTop: 2 }}
              />
              <div className="stack-xs">
                <span className="eyebrow" style={{ color: 'var(--success-ink)' }}>
                  All Caught Up
                </span>
                <h3 className="h4">Spaced-Repetition Queue Cleared</h3>
                <p className="muted" style={{ fontSize: 'var(--text-sm)' }}>
                  All {totalCards} harvested clinical {totalCards === 1 ? 'pearl is' : 'pearls are'}{' '}
                  scheduled cleanly in memory.
                  {nextScheduledCard
                    ? ` Next review scheduled ${formatNextDueDate(nextScheduledCard.nextReviewIso).toLowerCase()}.`
                    : ''}
                </p>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              aria-expanded={isBrowsingDeck}
              onClick={() => setIsBrowsingDeck((prev) => !prev)}
            >
              {isBrowsingDeck ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              <span>
                {isBrowsingDeck
                  ? 'Hide Harvested Deck'
                  : `Browse All ${totalCards} Harvested Pearls`}
              </span>
            </button>

            {isBrowsingDeck ? (
              <ul className="stack-sm anim-fade-up">
                {allCards.map((card) => {
                  const cardTrack = trackMap.get(card.trackId);
                  return (
                    <li
                      key={card.id}
                      className="card-subtle stack-xs"
                      data-accent={cardTrack?.accent ?? 'sage'}
                    >
                      <div className="row-between">
                        <span className="badge">{cardTrack?.shortTitle ?? card.trackId}</span>
                        <span className="subtle-text mono">
                          {formatNextDueDate(card.nextReviewIso)}
                        </span>
                      </div>
                      <p className="option-label" style={{ fontSize: 'var(--text-sm)' }}>
                        {card.prompt}
                      </p>
                      <p className="muted" style={{ fontSize: 'var(--text-xs)' }}>
                        {card.answer}
                      </p>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
        )}
      </section>

      {/* =====================================================================
          2. DOMAIN COMPETENCY BREAKDOWN
         ===================================================================== */}
      <section className="stack-sm" aria-label="Domain competency breakdown">
        <div className="section-heading">
          <h2 className="h3">Competency Breakdown</h2>
          <span className="subtle-text mono">{tracks.length} Clinical Tracks</span>
        </div>

        <div className="stat-grid">
          <div className="stat-card">
            <span className="stat-value">{state.xp.toLocaleString()}</span>
            <span className="stat-label">Total Clinical XP</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{displayStreak}d</span>
            <span className="stat-label">Active Streak</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">
              {completedLessonCount}/{totalLessons}
            </span>
            <span className="stat-label">Lessons Mastered</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">
              {completedCaseCount}/{totalCases}
            </span>
            <span className="stat-label">Cases Completed</span>
          </div>
        </div>

        <div className="card stack-sm">
          <span className="eyebrow">Mastery Across All 8 Tracks</span>
          <div className="stack-sm">
            {tracks.map((track) => {
              const doneUnits = track.lessons.filter((lesson) =>
                Boolean(state.completedLessons[lesson.id])
              ).length;
              const caseDone = Boolean(state.completedCases[track.caseSimulation.id]);
              const totalMilestones = track.lessons.length + 1;
              const doneMilestones = doneUnits + (caseDone ? 1 : 0);
              const pct = Math.round((doneMilestones / Math.max(1, totalMilestones)) * 100);

              return (
                <div key={track.id} className="stack-xs" data-accent={track.accent}>
                  <div className="row-between">
                    <span
                      style={{
                        fontSize: 'var(--text-sm)',
                        fontWeight: 700,
                        color: 'var(--ink-primary)',
                      }}
                    >
                      {track.shortTitle}
                    </span>
                    <span className="subtle-text mono">
                      {doneUnits}/{track.lessons.length} units
                      {caseDone ? ' · Case ✓' : ''}
                    </span>
                  </div>
                  <div
                    className="track-pill-progress"
                    role="progressbar"
                    aria-label={`${track.shortTitle} mastery`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={pct}
                  >
                    <div
                      className="track-pill-progress-fill"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. BOOKMARKED PEARLS
         ===================================================================== */}
      <section className="stack-sm" aria-label="Bookmarked clinical pearls">
        <div className="section-heading">
          <div className="row" style={{ gap: 7 }}>
            <Bookmark size={17} aria-hidden="true" style={{ color: 'var(--accent-ochre)' }} />
            <h2 className="h3">Bookmarked Pearls</h2>
          </div>
          <span className="subtle-text mono">{sortedBookmarks.length} Saved</span>
        </div>

        {sortedBookmarks.length === 0 ? (
          <div className="card-subtle">
            <p className="muted" style={{ fontSize: 'var(--text-sm)' }}>
              No pinned pearls yet. Tap the bookmark icon during any lesson exercise to
              keep high-yield phrasing and differential heuristics one tap away.
            </p>
          </div>
        ) : (
          <ul className="stack-sm">
            {sortedBookmarks.map((pearl) => {
              const pearlTrack = trackMap.get(pearl.trackId);
              return (
                <li
                  key={pearl.id}
                  className="card stack-xs"
                  data-accent={pearlTrack?.accent ?? 'sage'}
                >
                  <div className="row-between">
                    <span className="badge">{pearlTrack?.shortTitle ?? pearl.trackId}</span>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={`Remove bookmark: ${pearl.title}`}
                      onClick={() => onRemoveBookmark(pearl.id)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                  <h3 className="h4" style={{ fontSize: 'var(--text-base)' }}>
                    {pearl.title}
                  </h3>
                  <p className="muted" style={{ fontSize: 'var(--text-sm)' }}>
                    {pearl.text}
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* =====================================================================
          4. STANDALONE PHONE APP (PWA) & DATA CONTROLS
         ===================================================================== */}
      <section className="stack-sm" aria-label="Standalone phone app and settings">
        <h2 className="h3">Standalone Phone App &amp; Data</h2>

        <div className="install-banner" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <div className="row-between">
            <div className="row" style={{ gap: 10 }}>
              <Smartphone size={22} aria-hidden="true" style={{ flexShrink: 0 }} />
              <div className="stack-xs" style={{ gap: 2 }}>
                <strong style={{ fontSize: 'var(--text-base)' }}>
                  Run Praxis Offline on Your Phone
                </strong>
                <span style={{ fontSize: 'var(--text-xs)', opacity: 0.9 }}>
                  Full-screen native feel with offline caching &amp; local-first privacy.
                </span>
              </div>
            </div>
            {canInstallPwa ? (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={onInstallPwa}
              >
                Install App
              </button>
            ) : null}
          </div>

          <div
            className="stack-xs"
            style={{
              paddingTop: 8,
              borderTop: '1px solid color-mix(in srgb, var(--brand-primary) 20%, transparent)',
              fontSize: 'var(--text-xs)',
              lineHeight: 'var(--leading-snug)',
            }}
          >
            <p>
              <strong>iOS Safari:</strong> Tap <strong>Share</strong> &rarr;{' '}
              <strong>Add to Home Screen</strong>.
            </p>
            <p>
              <strong>Android Chrome:</strong> Tap <strong>Menu (&#8942;)</strong> &rarr;{' '}
              <strong>Install app</strong>.
            </p>
          </div>
        </div>

        <div className="card stack-md">
          <div className="stack-xs">
            <div className="row-between">
              <span className="eyebrow">Daily Clinical Goal</span>
              <span className="subtle-text mono">{state.dailyXpGoal} XP / day</span>
            </div>
            <div className="segmented-tabs" role="group" aria-label="Daily XP goal">
              {DAILY_GOAL_OPTIONS.map((goal) => (
                <button
                  key={goal}
                  type="button"
                  className={`segmented-tab${state.dailyXpGoal === goal ? ' is-active' : ''}`}
                  aria-pressed={state.dailyXpGoal === goal}
                  onClick={() => onSetDailyGoal(goal)}
                >
                  {goal} XP
                </button>
              ))}
            </div>
          </div>

          <hr className="divider" style={{ margin: 0 }} />

          <div className="row-between">
            <div className="stack-xs" style={{ gap: 2 }}>
              <span className="eyebrow">Reading Surface</span>
              <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>
                {state.theme === 'dark' ? 'Espresso Dark Mode' : 'Warm Alabaster Light'}
              </span>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onToggleTheme}
            >
              {state.theme === 'dark' ? (
                <>
                  <Sun size={16} aria-hidden="true" />
                  <span>Warm Light</span>
                </>
              ) : (
                <>
                  <Moon size={16} aria-hidden="true" />
                  <span>Espresso Dark</span>
                </>
              )}
            </button>
          </div>

          <hr className="divider" style={{ margin: 0 }} />

          <div className="stack-sm">
            <div className="stack-xs" style={{ gap: 2 }}>
              <span className="eyebrow">Local-First Progress Backup</span>
              <p className="subtle-text">
                All mastery stats and SM-2 schedules stay on your device. Export a JSON
                snapshot anytime to move between phone and desktop.
              </p>
            </div>

            <div className="row-wrap">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ flex: '1 1 140px' }}
                onClick={handleExportBackup}
              >
                <Download size={16} aria-hidden="true" />
                <span>Export JSON</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ flex: '1 1 140px' }}
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={16} aria-hidden="true" />
                <span>Import JSON</span>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                className="sr-only"
                aria-label="Import Praxis progress JSON file"
                onChange={(event) => void handleImportFileChange(event)}
              />
            </div>

            {dataNotice ? (
              <div
                role="status"
                aria-live="polite"
                className={dataNotice.tone === 'error' ? 'red-flag-box' : 'card-subtle'}
                style={
                  dataNotice.tone === 'success'
                    ? {
                        padding: '10px 12px',
                        borderColor: 'var(--success-border)',
                        backgroundColor: 'var(--success-bg)',
                        color: 'var(--success-ink)',
                        fontSize: 'var(--text-xs)',
                        fontWeight: 600,
                      }
                    : { padding: '10px 12px', fontSize: 'var(--text-xs)' }
                }
              >
                {dataNotice.message}
              </div>
            ) : null}
          </div>

          <hr className="divider" style={{ margin: 0 }} />

          <div className="stack-xs">
            <span className="eyebrow">Reset Local Progress</span>
            {!confirmingReset ? (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ alignSelf: 'flex-start', color: 'var(--danger-ink)' }}
                onClick={() => setConfirmingReset(true)}
              >
                <RotateCcw size={15} aria-hidden="true" />
                <span>Reset All Progress</span>
              </button>
            ) : (
              <div className="red-flag-box stack-sm">
                <p style={{ fontSize: 'var(--text-xs)', lineHeight: 'var(--leading-snug)' }}>
                  Erase all XP, completed units, case logs, bookmarks, and spaced-repetition
                  history on this device? Export a JSON backup first if you want a copy.
                </p>
                <div className="row-wrap">
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={handleConfirmReset}
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setConfirmingReset(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
