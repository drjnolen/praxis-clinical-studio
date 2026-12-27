import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Layers,
  RotateCcw,
  X,
} from 'lucide-react';
import type { AgeBand, Exercise, Lesson, TrackAccent } from '../types/curriculum';
import type { BookmarkedPearl } from '../types/progress';
import type { CompleteLessonResult } from '../state/useAppStore';
import { ExerciseCard } from './ExerciseCards';

export interface LessonPlayerProps {
  lesson: Lesson;
  trackTitle?: string;
  trackAccent?: TrackAccent;
  ageLens: AgeBand | 'all';
  bookmarks: Record<string, BookmarkedPearl>;
  onToggleBookmark: (pearl: Omit<BookmarkedPearl, 'savedAtIso'>) => void;
  onCompleteLesson: (
    lesson: Lesson,
    accuracyPercent: number
  ) => CompleteLessonResult | void;
  onClose: () => void;
}

interface ExerciseOutcome {
  exerciseId: string;
  isCorrect: boolean;
  isGraded: boolean;
}

interface CompletionSummary {
  accuracyPercent: number;
  correctCount: number;
  gradedCount: number;
  xpEarned: number;
  newCardsAdded: number;
}

function buildExerciseBookmarkPayload(
  lesson: Lesson,
  exercise: Exercise
): Omit<BookmarkedPearl, 'savedAtIso'> {
  const id = `${lesson.id}::${exercise.id}`;

  switch (exercise.type) {
    case 'concept':
      return {
        id,
        trackId: lesson.trackId,
        title: exercise.title,
        text: exercise.clinicalPearl,
      };
    case 'dialogue':
      return {
        id,
        trackId: lesson.trackId,
        title: `${exercise.clientLabel} — Dialogue Pearl`,
        text: exercise.takeaway,
      };
    case 'differential':
      return {
        id,
        trackId: lesson.trackId,
        title: exercise.vignetteTitle,
        text: exercise.takeaway,
      };
    case 'sequence':
      return {
        id,
        trackId: lesson.trackId,
        title: exercise.title,
        text: exercise.reviewAnswer,
      };
    case 'match':
      return {
        id,
        trackId: lesson.trackId,
        title: exercise.title,
        text: exercise.reviewAnswer,
      };
    case 'spotter':
      return {
        id,
        trackId: lesson.trackId,
        title: exercise.title,
        text: exercise.correction,
      };
  }
}

function getFeedbackSummaryLine(exercise: Exercise): string {
  switch (exercise.type) {
    case 'concept':
      return exercise.clinicalPearl;
    case 'dialogue':
    case 'differential':
    case 'sequence':
    case 'match':
    case 'spotter':
      return exercise.reviewAnswer;
  }
}

function extractLessonPearlsPreview(
  lesson: Lesson
): Array<{ id: string; label: string; text: string }> {
  return lesson.exercises.slice(0, 4).map((ex) => {
    if (ex.type === 'concept') {
      return { id: ex.id, label: ex.title, text: ex.clinicalPearl };
    }
    return { id: ex.id, label: ex.reviewPrompt, text: ex.reviewAnswer };
  });
}

export function LessonPlayer({
  lesson,
  trackTitle,
  trackAccent = 'sage',
  ageLens,
  bookmarks,
  onToggleBookmark,
  onCompleteLesson,
  onClose,
}: LessonPlayerProps) {
  const [runId, setRunId] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [outcomes, setOutcomes] = useState<ExerciseOutcome[]>([]);
  const [currentFeedback, setCurrentFeedback] = useState<{ isCorrect: boolean } | null>(null);
  const [completionSummary, setCompletionSummary] = useState<CompletionSummary | null>(null);

  const stageRef = useRef<HTMLElement | null>(null);
  const feedbackRef = useRef<HTMLElement | null>(null);

  const totalExercises = lesson.exercises.length;
  const currentExercise = lesson.exercises[currentIndex];
  const isLastExercise = currentIndex >= totalExercises - 1;

  const progressPercent = completionSummary
    ? 100
    : totalExercises > 0
      ? Math.round(((currentIndex + 1) / totalExercises) * 100)
      : 0;

  const currentBookmarkPayload = useMemo(() => {
    if (!currentExercise) {
      return null;
    }
    return buildExerciseBookmarkPayload(lesson, currentExercise);
  }, [lesson, currentExercise]);

  const isCurrentBookmarked = currentBookmarkPayload
    ? Boolean(bookmarks[currentBookmarkPayload.id])
    : false;

  const pearlPreviews = useMemo(() => extractLessonPearlsPreview(lesson), [lesson]);

  useEffect(() => {
    if (currentFeedback && stageRef.current) {
      stageRef.current.scrollTo({
        top: stageRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
    if (currentFeedback && feedbackRef.current) {
      feedbackRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [currentFeedback]);

  const finalizeLesson = (finalOutcomes: ExerciseOutcome[]) => {
    const graded = finalOutcomes.filter((item) => item.isGraded);
    const correctCount = graded.filter((item) => item.isCorrect).length;
    const accuracyPercent =
      graded.length > 0 ? Math.round((correctCount / graded.length) * 100) : 100;

    const result = onCompleteLesson(lesson, accuracyPercent);

    setCompletionSummary({
      accuracyPercent,
      correctCount,
      gradedCount: graded.length,
      xpEarned: result ? result.xpEarned : lesson.xpReward,
      newCardsAdded: result ? result.newCardsAdded : totalExercises,
    });
    setCurrentFeedback(null);
  };

  const advanceToNext = (nextOutcomes: ExerciseOutcome[]) => {
    if (isLastExercise) {
      finalizeLesson(nextOutcomes);
      return;
    }
    setCurrentFeedback(null);
    setCurrentIndex((prev) => prev + 1);
    if (stageRef.current) {
      stageRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleExerciseSubmit = (isCorrect: boolean) => {
    if (!currentExercise) {
      return;
    }

    const isGraded = currentExercise.type !== 'concept';
    const nextOutcomes: ExerciseOutcome[] = [
      ...outcomes.filter((item) => item.exerciseId !== currentExercise.id),
      {
        exerciseId: currentExercise.id,
        isCorrect,
        isGraded,
      },
    ];
    setOutcomes(nextOutcomes);

    if (!isGraded) {
      advanceToNext(nextOutcomes);
      return;
    }

    setCurrentFeedback({ isCorrect });
  };

  const handleContinueClick = () => {
    advanceToNext(outcomes);
  };

  const handlePracticeAgain = () => {
    setRunId((prev) => prev + 1);
    setCurrentIndex(0);
    setOutcomes([]);
    setCurrentFeedback(null);
    setCompletionSummary(null);
    if (stageRef.current) {
      stageRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBookmarkCurrent = () => {
    if (!currentBookmarkPayload) {
      return;
    }
    onToggleBookmark(currentBookmarkPayload);
  };

  if (totalExercises === 0) {
    return (
      <div className="lesson-shell" data-accent={trackAccent}>
        <header className="lesson-topbar">
          <button type="button" className="icon-btn" aria-label="Close lesson" onClick={onClose}>
            <X size={20} />
          </button>
          <span className="eyebrow">{lesson.title}</span>
        </header>
        <main className="exercise-stage">
          <div className="empty-state">
            <p>This clinical unit does not have exercises yet.</p>
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Return to Path
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="lesson-shell" data-accent={trackAccent}>
      <header className="lesson-topbar">
        <button
          type="button"
          className="icon-btn"
          aria-label="Exit lesson"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div
          className="lesson-progress-track"
          role="progressbar"
          aria-label="Lesson progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercent}
        >
          <div className="lesson-progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>

        <span className="lesson-counter" aria-live="polite">
          {completionSummary
            ? `${totalExercises}/${totalExercises}`
            : `${currentIndex + 1}/${totalExercises}`}
        </span>

        {!completionSummary ? (
          <button
            type="button"
            className={`lesson-bookmark-btn${isCurrentBookmarked ? ' is-bookmarked' : ''}`}
            aria-label={isCurrentBookmarked ? 'Remove pearl bookmark' : 'Bookmark clinical pearl'}
            aria-pressed={isCurrentBookmarked}
            onClick={handleBookmarkCurrent}
          >
            {isCurrentBookmarked ? <BookmarkCheck size={19} /> : <Bookmark size={19} />}
          </button>
        ) : null}
      </header>

      {completionSummary ? (
        <main className="completion-screen" ref={stageRef}>
          <div className="completion-ring" aria-label={`Accuracy ${completionSummary.accuracyPercent}%`}>
            <div className="stack-xs">
              <span className="completion-ring-value">{completionSummary.accuracyPercent}%</span>
              <span className="completion-ring-label">Accuracy</span>
            </div>
          </div>

          <section className="stack-xs">
            <span className="eyebrow">
              {trackTitle ? `${trackTitle} · ` : ''}Unit {lesson.unitNumber} Complete
            </span>
            <h1 className="h1">{lesson.title}</h1>
            <p className="muted">
              {completionSummary.accuracyPercent >= 90
                ? 'Exceptional clinical precision. These heuristics are now primed for long-term retention.'
                : completionSummary.accuracyPercent >= 70
                  ? 'Strong clinical reasoning. Active-recall cards are scheduled to consolidate nuance.'
                  : 'Good deliberate practice. Missed clinical nuances are prioritized in your spaced-repetition deck.'}
            </p>
          </section>

          <section className="completion-stats" aria-label="Lesson completion metrics">
            <div className="completion-stat">
              <span className="completion-stat-value">
                {completionSummary.gradedCount > 0
                  ? `${completionSummary.correctCount}/${completionSummary.gradedCount}`
                  : '100%'}
              </span>
              <span className="completion-stat-label">Items Mastered</span>
            </div>

            <div className="completion-stat">
              <span className="completion-stat-value">+{completionSummary.xpEarned}</span>
              <span className="completion-stat-label">XP Earned</span>
            </div>

            <div className="completion-stat">
              <span className="completion-stat-value">
                {completionSummary.newCardsAdded > 0
                  ? `+${completionSummary.newCardsAdded}`
                  : 'Synced'}
              </span>
              <span className="completion-stat-label">
                {completionSummary.newCardsAdded === 1 ? 'SR Pearl' : 'SR Pearls'}
              </span>
            </div>
          </section>

          <section className="card stack-sm" style={{ width: '100%', textAlign: 'left' }} aria-label="Spaced repetition pearls">
            <div className="row-between">
              <span className="eyebrow row">
                <Layers size={13} aria-hidden="true" />
                <span>Harvested to Review Deck</span>
              </span>
              <span className="subtle-text mono">{lesson.masteryLevel}</span>
            </div>

            <ul className="stack-sm">
              {pearlPreviews.map((pearl) => (
                <li key={pearl.id} className="card-subtle stack-xs">
                  <span className="option-label">{pearl.label}</span>
                  <span className="option-sublabel">{pearl.text}</span>
                </li>
              ))}
            </ul>
          </section>

          <footer className="stack-sm" style={{ width: '100%' }}>
            <button type="button" className="btn btn-primary btn-block" onClick={onClose}>
              <span>Return to Path</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-block"
              onClick={handlePracticeAgain}
            >
              <RotateCcw size={16} aria-hidden="true" />
              <span>Practice Again</span>
            </button>
          </footer>
        </main>
      ) : (
        <>
          <main className="exercise-stage" ref={stageRef}>
            <div className="row-between">
              <span className="eyebrow">
                {trackTitle ? `${trackTitle} · ` : ''}Unit {lesson.unitNumber}
              </span>
              <span className="subtle-text mono">{lesson.masteryLevel}</span>
            </div>

            <div key={`${runId}-${currentExercise.id}`}>
              <ExerciseCard
                exercise={currentExercise}
                ageLens={ageLens}
                isBookmarked={isCurrentBookmarked}
                onToggleBookmark={handleBookmarkCurrent}
                onSubmitResult={handleExerciseSubmit}
              />
            </div>
          </main>

          {currentFeedback ? (
            <aside
              ref={feedbackRef}
              className={`feedback-sheet ${
                currentFeedback.isCorrect ? 'is-correct' : 'is-wrong'
              }`}
              role="status"
              aria-live="polite"
            >
              <div className="feedback-header">
                {currentFeedback.isCorrect ? (
                  <CheckCircle2 size={21} aria-hidden="true" />
                ) : (
                  <AlertTriangle size={21} aria-hidden="true" />
                )}
                <span>
                  {currentFeedback.isCorrect
                    ? 'Clinical Precision'
                    : 'Integrate the Nuance'}
                </span>
              </div>

              <p className="feedback-body">{getFeedbackSummaryLine(currentExercise)}</p>

              <button
                type="button"
                className="btn btn-primary btn-block"
                onClick={handleContinueClick}
              >
                <span>{isLastExercise ? 'Complete Lesson' : 'Continue'}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </aside>
          ) : null}
        </>
      )}
    </div>
  );
}
