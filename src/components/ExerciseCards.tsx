import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Link2,
  ListOrdered,
  MessageSquareQuote,
  RotateCcw,
  SearchCheck,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  X,
  XCircle,
} from 'lucide-react';
import type {
  AgeBand,
  ChoiceOption,
  ConceptExercise,
  DialogueExercise,
  DifferentialExercise,
  Exercise,
  MatchExercise,
  SequenceExercise,
  SpotterExercise,
} from '../types/curriculum';

export interface ExerciseCardProps {
  exercise: Exercise;
  ageLens: AgeBand | 'all';
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onSubmitResult: (isCorrect: boolean) => void;
}

const AGE_BAND_META: ReadonlyArray<{ id: AgeBand; label: string; shortLabel: string; range: string }> = [
  { id: 'child', label: 'Child (6–11)', shortLabel: 'Child', range: '6–11' },
  { id: 'adolescent', label: 'Adolescent (12–17)', shortLabel: 'Adolescent', range: '12–17' },
  { id: 'young_adult', label: 'Young Adult (18–26)', shortLabel: 'Young Adult', range: '18–26' },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

function formatAgeBandLabel(band: AgeBand): string {
  const found = AGE_BAND_META.find((item) => item.id === band);
  return found ? found.label : band;
}

function hashSeed(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function deterministicShuffle<T>(
  items: readonly T[],
  seed: string,
  ensureDeranged: boolean = false
): T[] {
  const result = [...items];
  let state = hashSeed(seed) || 1;

  for (let i = result.length - 1; i > 0; i -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    const temp = result[i];
    result[i] = result[j];
    result[j] = temp;
  }

  if (ensureDeranged && result.length > 1) {
    const allInOriginalSpot = result.every((item, idx) => item === items[idx]);
    if (allInOriginalSpot) {
      const first = result.shift();
      if (first !== undefined) {
        result.push(first);
      }
    }
  }

  return result;
}

/* ==========================================================================
   1. ConceptCard — Editorial Clinical Deep-Dive + Developmental Lens
   ========================================================================== */

interface ConceptCardProps {
  exercise: ConceptExercise;
  ageLens: AgeBand | 'all';
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onSubmitResult: (isCorrect: boolean) => void;
}

export function ConceptCard({
  exercise,
  ageLens,
  isBookmarked,
  onToggleBookmark,
  onSubmitResult,
}: ConceptCardProps) {
  const defaultBand: AgeBand = ageLens === 'all' ? 'adolescent' : ageLens;
  const [activeBand, setActiveBand] = useState<AgeBand>(defaultBand);
  const [acknowledged, setAcknowledged] = useState(false);

  const handleContinue = () => {
    if (acknowledged) {
      return;
    }
    setAcknowledged(true);
    onSubmitResult(true);
  };

  return (
    <article className="concept-card">
      <header className="stack-xs">
        <div className="row-between">
          <span className="badge">
            <BookOpen size={13} aria-hidden="true" />
            <span>{exercise.eyebrow}</span>
          </span>
          <span className="badge badge-neutral">Core Concept</span>
        </div>
        <h2 className="h2">{exercise.title}</h2>
      </header>

      <p className="lead">{exercise.coreMechanism}</p>

      <section className="stack-sm" aria-label="Key clinical mechanisms">
        <span className="eyebrow">Clinical Mechanics</span>
        <ul className="concept-bullets">
          {exercise.clinicalBullets.map((bullet, idx) => (
            <li key={idx}>{bullet}</li>
          ))}
        </ul>
      </section>

      <section className="stack-sm" aria-label="Developmental adaptations">
        <div className="row-between">
          <span className="eyebrow">Developmental Adaptation</span>
          <span className="subtle-text mono">
            Ages {AGE_BAND_META.find((b) => b.id === activeBand)?.range}
          </span>
        </div>

        <div className="dev-tabs" role="tablist" aria-label="Developmental age bands">
          {AGE_BAND_META.map((band) => {
            const isSelected = activeBand === band.id;
            return (
              <button
                key={band.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`dev-tab-btn${isSelected ? ' is-active' : ''}`}
                onClick={() => setActiveBand(band.id)}
              >
                {band.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="dev-tab-panel" role="tabpanel">
          <p>{exercise.developmental[activeBand]}</p>
        </div>
      </section>

      <aside className="pearl-callout" aria-label="Clinical pearl">
        <div className="row-between">
          <span className="eyebrow row">
            <Lightbulb size={14} aria-hidden="true" />
            <span>Clinical Pearl</span>
          </span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            aria-pressed={isBookmarked}
            onClick={onToggleBookmark}
          >
            {isBookmarked ? (
              <>
                <BookmarkCheck size={15} aria-hidden="true" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <Bookmark size={15} aria-hidden="true" />
                <span>Save</span>
              </>
            )}
          </button>
        </div>
        <p>{exercise.clinicalPearl}</p>
      </aside>

      <p className="citation-line">{exercise.evidenceCitation}</p>

      <button
        type="button"
        className="btn btn-primary btn-block"
        onClick={handleContinue}
        disabled={acknowledged}
      >
        <span>Continue to Practice</span>
        <ArrowRight size={18} aria-hidden="true" />
      </button>
    </article>
  );
}

/* ==========================================================================
   Shared Choice List (DialogueCard & DifferentialCard)
   ========================================================================== */

interface ChoiceListSectionProps {
  options: ChoiceOption[];
  selectedId: string | null;
  checked: boolean;
  onSelect: (id: string) => void;
}

function ChoiceListSection({
  options,
  selectedId,
  checked,
  onSelect,
}: ChoiceListSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleRationale = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="option-list" role="radiogroup" aria-label="Clinical response choices">
      {options.map((option, idx) => {
        const isSelected = selectedId === option.id;
        const isCorrectOption = option.isCorrect;
        const isChosenWrong = checked && isSelected && !isCorrectOption;
        const isHighlightedCorrect = checked && isCorrectOption;
        const autoExpanded = checked && (isSelected || isCorrectOption);
        const isExpanded = autoExpanded || Boolean(expandedIds[option.id]);

        const cardClasses = [
          'option-card',
          isSelected && !checked ? 'is-selected' : '',
          isHighlightedCorrect ? 'is-correct' : '',
          isChosenWrong ? 'is-wrong' : '',
        ]
          .filter(Boolean)
          .join(' ');

        const handleCardClick = () => {
          if (!checked) {
            onSelect(option.id);
          } else if (!autoExpanded) {
            toggleRationale(option.id);
          }
        };

        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-expanded={checked ? isExpanded : undefined}
            className={cardClasses}
            onClick={handleCardClick}
          >
            <span className="option-key" aria-hidden="true">
              {isHighlightedCorrect ? (
                <Check size={14} />
              ) : isChosenWrong ? (
                <X size={14} />
              ) : (
                OPTION_LETTERS[idx] ?? idx + 1
              )}
            </span>

            <span className="option-body">
              <span className="option-label">{option.label}</span>
              {option.sublabel ? (
                <span className="option-sublabel">{option.sublabel}</span>
              ) : null}

              {checked && !autoExpanded ? (
                <span className="subtle-text row">
                  <span>{isExpanded ? 'Hide rationale' : 'Tap to inspect rationale'}</span>
                  {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                </span>
              ) : null}

              {checked && isExpanded ? (
                <span className="option-rationale">
                  <strong>
                    {isCorrectOption
                      ? 'Optimal move: '
                      : isSelected
                        ? 'Why this falls short: '
                        : 'Clinical note: '}
                  </strong>
                  {option.rationale}
                </span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ==========================================================================
   2. DialogueCard — In-Session Verbatim Clinical Response
   ========================================================================== */

interface DialogueCardProps {
  exercise: DialogueExercise;
  onSubmitResult: (isCorrect: boolean) => void;
}

export function DialogueCard({ exercise, onSubmitResult }: DialogueCardProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const handleCheck = () => {
    if (!selectedId || checked) {
      return;
    }
    const chosen = exercise.options.find((opt) => opt.id === selectedId);
    const isCorrect = Boolean(chosen?.isCorrect);
    setChecked(true);
    onSubmitResult(isCorrect);
  };

  return (
    <article className="stack-md">
      <header className="stack-xs">
        <div className="row-between">
          <span className="badge">
            <MessageSquareQuote size={13} aria-hidden="true" />
            <span>In-Session Dialogue</span>
          </span>
          <span className="badge badge-neutral">{formatAgeBandLabel(exercise.ageBand)}</span>
        </div>
        <h2 className="h3">{exercise.clientLabel}</h2>
        <p className="muted">{exercise.sessionContext}</p>
      </header>

      <blockquote className="client-quote-card">
        <p>“{exercise.clientQuote}”</p>
      </blockquote>

      <p className="exercise-prompt">{exercise.prompt}</p>

      <ChoiceListSection
        options={exercise.options}
        selectedId={selectedId}
        checked={checked}
        onSelect={setSelectedId}
      />

      {checked ? (
        <aside className="pearl-callout" aria-label="Clinical takeaway">
          <span className="eyebrow row">
            <Sparkles size={14} aria-hidden="true" />
            <span>Clinical Takeaway</span>
          </span>
          <p>{exercise.takeaway}</p>
        </aside>
      ) : (
        <button
          type="button"
          className="btn btn-primary btn-block"
          disabled={!selectedId}
          onClick={handleCheck}
        >
          <span>Check Response</span>
        </button>
      )}
    </article>
  );
}

/* ==========================================================================
   3. DifferentialCard — Diagnostic & Formulation Vignette
   ========================================================================== */

interface DifferentialCardProps {
  exercise: DifferentialExercise;
  onSubmitResult: (isCorrect: boolean) => void;
}

export function DifferentialCard({ exercise, onSubmitResult }: DifferentialCardProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const handleCheck = () => {
    if (!selectedId || checked) {
      return;
    }
    const chosen = exercise.options.find((opt) => opt.id === selectedId);
    const isCorrect = Boolean(chosen?.isCorrect);
    setChecked(true);
    onSubmitResult(isCorrect);
  };

  return (
    <article className="stack-md">
      <header className="stack-xs">
        <div className="row-between">
          <span className="badge">
            <Stethoscope size={13} aria-hidden="true" />
            <span>Clinical Differential</span>
          </span>
          <span className="badge badge-neutral">{formatAgeBandLabel(exercise.ageBand)}</span>
        </div>
        <h2 className="h2">{exercise.vignetteTitle}</h2>
      </header>

      <section className="vignette-card">
        <p>{exercise.presentation}</p>
        {exercise.keySignals.length > 0 ? (
          <div className="row-wrap" aria-label="Key clinical signals">
            {exercise.keySignals.map((signal, idx) => (
              <span key={idx} className="tag">
                {signal}
              </span>
            ))}
          </div>
        ) : null}
      </section>

      <p className="exercise-prompt">{exercise.prompt}</p>

      <ChoiceListSection
        options={exercise.options}
        selectedId={selectedId}
        checked={checked}
        onSelect={setSelectedId}
      />

      {checked ? (
        <aside className="pearl-callout" aria-label="Differential takeaway">
          <span className="eyebrow row">
            <Sparkles size={14} aria-hidden="true" />
            <span>Differential Synthesis</span>
          </span>
          <p>{exercise.takeaway}</p>
        </aside>
      ) : (
        <button
          type="button"
          className="btn btn-primary btn-block"
          disabled={!selectedId}
          onClick={handleCheck}
        >
          <span>Confirm Differential</span>
        </button>
      )}
    </article>
  );
}

/* ==========================================================================
   4. SequenceCard — Tap-to-Order Clinical Protocol Builder
   ========================================================================== */

interface SequenceCardProps {
  exercise: SequenceExercise;
  onSubmitResult: (isCorrect: boolean) => void;
}

export function SequenceCard({ exercise, onSubmitResult }: SequenceCardProps) {
  const shuffledPool = useMemo(
    () => deterministicShuffle(exercise.orderedSteps, `${exercise.id}::seq`, true),
    [exercise.id, exercise.orderedSteps]
  );

  const stepById = useMemo(() => {
    const map = new Map<string, { id: string; text: string; hint?: string }>();
    for (const step of exercise.orderedSteps) {
      map.set(step.id, step);
    }
    return map;
  }, [exercise.orderedSteps]);

  const [placedIds, setPlacedIds] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);

  const totalSteps = exercise.orderedSteps.length;
  const remainingSteps = shuffledPool.filter((step) => !placedIds.includes(step.id));
  const isAllPlaced = placedIds.length === totalSteps;

  const isExactSequence =
    checked && placedIds.every((id, idx) => exercise.orderedSteps[idx]?.id === id);

  const handleAddStep = (stepId: string) => {
    if (checked || placedIds.includes(stepId)) {
      return;
    }
    setPlacedIds((prev) => [...prev, stepId]);
  };

  const handleRemoveStep = (stepId: string) => {
    if (checked) {
      return;
    }
    setPlacedIds((prev) => prev.filter((id) => id !== stepId));
  };

  const handleMoveStep = (index: number, direction: -1 | 1) => {
    if (checked) {
      return;
    }
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= placedIds.length) {
      return;
    }
    setPlacedIds((prev) => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[targetIndex];
      next[targetIndex] = temp;
      return next;
    });
  };

  const handleClearAll = () => {
    if (checked) {
      return;
    }
    setPlacedIds([]);
  };

  const handleCheck = () => {
    if (!isAllPlaced || checked) {
      return;
    }
    const isCorrect = placedIds.every((id, idx) => exercise.orderedSteps[idx]?.id === id);
    setChecked(true);
    onSubmitResult(isCorrect);
  };

  return (
    <article className="stack-md">
      <header className="stack-xs">
        <div className="row-between">
          <span className="badge">
            <ListOrdered size={13} aria-hidden="true" />
            <span>Clinical Sequencing</span>
          </span>
          <span className="badge badge-neutral">{formatAgeBandLabel(exercise.ageBand)}</span>
        </div>
        <h2 className="h2">{exercise.title}</h2>
        <p className="muted">{exercise.scenario}</p>
      </header>

      <p className="exercise-prompt">{exercise.instruction}</p>

      <section className="stack-sm" aria-label="Your clinical sequence">
        <div className="row-between">
          <span className="eyebrow">
            Your Sequence ({placedIds.length}/{totalSteps})
          </span>
          {!checked && placedIds.length > 0 ? (
            <button type="button" className="btn btn-ghost btn-sm" onClick={handleClearAll}>
              <RotateCcw size={13} aria-hidden="true" />
              <span>Reset</span>
            </button>
          ) : null}
        </div>

        <ol className="sequence-list">
          {exercise.orderedSteps.map((_, slotIdx) => {
            const placedId = placedIds[slotIdx];
            const step = placedId ? stepById.get(placedId) : undefined;
            const isSlotCorrect =
              checked && placedId !== undefined && exercise.orderedSteps[slotIdx]?.id === placedId;
            const isSlotWrong = checked && placedId !== undefined && !isSlotCorrect;

            if (!step) {
              return (
                <li key={`empty-${slotIdx}`} className="sequence-slot">
                  <span className="sequence-order-badge">{slotIdx + 1}</span>
                  <span>Tap a clinical step below</span>
                </li>
              );
            }

            const itemClass = [
              'sequence-item',
              !checked ? 'is-selected' : '',
              isSlotCorrect ? 'is-correct' : '',
              isSlotWrong ? 'is-wrong' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <li key={step.id} className={itemClass}>
                <span className="sequence-order-badge">{slotIdx + 1}</span>

                {checked ? (
                  <div className="sequence-text stack-xs">
                    <span>{step.text}</span>
                    {step.hint ? <span className="subtle-text">{step.hint}</span> : null}
                  </div>
                ) : (
                  <button
                    type="button"
                    className="sequence-text stack-xs"
                    onClick={() => handleRemoveStep(step.id)}
                    aria-label={`Remove step ${slotIdx + 1}: ${step.text}`}
                  >
                    <span>{step.text}</span>
                    {step.hint ? <span className="subtle-text">{step.hint}</span> : null}
                  </button>
                )}

                {!checked ? (
                  <div className="sequence-controls">
                    <button
                      type="button"
                      className="sequence-move-btn"
                      aria-label={`Move step ${slotIdx + 1} up`}
                      disabled={slotIdx === 0}
                      onClick={() => handleMoveStep(slotIdx, -1)}
                    >
                      <ArrowUp size={15} />
                    </button>
                    <button
                      type="button"
                      className="sequence-move-btn"
                      aria-label={`Move step ${slotIdx + 1} down`}
                      disabled={slotIdx === placedIds.length - 1}
                      onClick={() => handleMoveStep(slotIdx, 1)}
                    >
                      <ArrowDown size={15} />
                    </button>
                  </div>
                ) : (
                  <span aria-hidden="true">
                    {isSlotCorrect ? (
                      <CheckCircle2 size={18} color="var(--success)" />
                    ) : (
                      <XCircle size={18} color="var(--danger)" />
                    )}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {!checked && remainingSteps.length > 0 ? (
        <section className="stack-sm" aria-label="Available steps to place">
          <span className="eyebrow">Step Pool — Tap in Clinical Order</span>
          <div className="sequence-list">
            {remainingSteps.map((step) => (
              <button
                key={step.id}
                type="button"
                className="sequence-item"
                onClick={() => handleAddStep(step.id)}
              >
                <span className="sequence-text stack-xs">
                  <span>{step.text}</span>
                  {step.hint ? <span className="subtle-text">{step.hint}</span> : null}
                </span>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {checked && !isExactSequence ? (
        <section className="card stack-sm" aria-label="Authoritative clinical sequence">
          <span className="eyebrow">Authoritative Clinical Order</span>
          <ol className="sequence-list">
            {exercise.orderedSteps.map((step, idx) => (
              <li key={step.id} className="sequence-item is-correct">
                <span className="sequence-order-badge">{idx + 1}</span>
                <span className="sequence-text">{step.text}</span>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {checked ? (
        <aside className="pearl-callout" aria-label="Sequence rationale">
          <span className="eyebrow row">
            <Sparkles size={14} aria-hidden="true" />
            <span>Sequencing Rationale</span>
          </span>
          <p>{exercise.rationale}</p>
        </aside>
      ) : (
        <button
          type="button"
          className="btn btn-primary btn-block"
          disabled={!isAllPlaced}
          onClick={handleCheck}
        >
          <span>Verify Clinical Sequence</span>
        </button>
      )}
    </article>
  );
}

/* ==========================================================================
   5. MatchCard — 2-Column Tap-to-Pair Clinical Associations
   ========================================================================== */

interface MatchCardProps {
  exercise: MatchExercise;
  onSubmitResult: (isCorrect: boolean) => void;
}

export function MatchCard({ exercise, onSubmitResult }: MatchCardProps) {
  const shuffledTargets = useMemo(
    () => deterministicShuffle(exercise.pairs, `${exercise.id}::targets`, true),
    [exercise.id, exercise.pairs]
  );

  const [selectedCueId, setSelectedCueId] = useState<string | null>(null);
  const [selectedTargetId, setSelectedTargetId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [mismatchPair, setMismatchPair] = useState<{ cueId: string; targetId: string } | null>(
    null
  );
  const [mistakes, setMistakes] = useState(0);
  const [completed, setCompleted] = useState(false);

  const mismatchTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (mismatchTimerRef.current !== null) {
        window.clearTimeout(mismatchTimerRef.current);
      }
    };
  }, []);

  const evaluatePair = (cueId: string, targetId: string) => {
    if (cueId === targetId) {
      const nextMatched = [...matchedIds, cueId];
      setMatchedIds(nextMatched);
      setSelectedCueId(null);
      setSelectedTargetId(null);
      setMismatchPair(null);

      if (nextMatched.length === exercise.pairs.length && !completed) {
        setCompleted(true);
        onSubmitResult(mistakes === 0);
      }
      return;
    }

    setMistakes((prev) => prev + 1);
    setMismatchPair({ cueId, targetId });
    setSelectedCueId(null);
    setSelectedTargetId(null);

    if (mismatchTimerRef.current !== null) {
      window.clearTimeout(mismatchTimerRef.current);
    }
    mismatchTimerRef.current = window.setTimeout(() => {
      setMismatchPair(null);
      mismatchTimerRef.current = null;
    }, 520);
  };

  const handleSelectCue = (cueId: string) => {
    if (completed || matchedIds.includes(cueId)) {
      return;
    }
    if (selectedCueId === cueId) {
      setSelectedCueId(null);
      return;
    }
    if (selectedTargetId) {
      evaluatePair(cueId, selectedTargetId);
    } else {
      setSelectedCueId(cueId);
    }
  };

  const handleSelectTarget = (targetId: string) => {
    if (completed || matchedIds.includes(targetId)) {
      return;
    }
    if (selectedTargetId === targetId) {
      setSelectedTargetId(null);
      return;
    }
    if (selectedCueId) {
      evaluatePair(selectedCueId, targetId);
    } else {
      setSelectedTargetId(targetId);
    }
  };

  const getMatchOrderNumber = (id: string): number => {
    const idx = matchedIds.indexOf(id);
    return idx >= 0 ? idx + 1 : 0;
  };

  return (
    <article className="stack-md">
      <header className="stack-xs">
        <div className="row-between">
          <span className="badge">
            <Link2 size={13} aria-hidden="true" />
            <span>Clinical Matching</span>
          </span>
          <span className="badge badge-neutral">{formatAgeBandLabel(exercise.ageBand)}</span>
        </div>
        <h2 className="h2">{exercise.title}</h2>
      </header>

      <div className="row-between">
        <p className="exercise-prompt">{exercise.instruction}</p>
        <span className="badge badge-neutral mono">
          {matchedIds.length}/{exercise.pairs.length}
        </span>
      </div>

      <div className="match-grid" role="group" aria-label="Tap a cue and its matching clinical target">
        <div className="match-col">
          <span className="match-col-label">Clinical Cue</span>
          {exercise.pairs.map((pair) => {
            const isMatched = matchedIds.includes(pair.id);
            const isSelected = selectedCueId === pair.id;
            const isMismatch = mismatchPair?.cueId === pair.id;
            const pairNum = getMatchOrderNumber(pair.id);

            const chipClass = [
              'match-chip',
              isSelected ? 'is-active' : '',
              isMatched ? 'is-matched' : '',
              isMismatch ? 'is-mismatch' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <button
                key={pair.id}
                type="button"
                disabled={isMatched}
                aria-pressed={isSelected}
                className={chipClass}
                onClick={() => handleSelectCue(pair.id)}
              >
                <span className="row-between" style={{ width: '100%' }}>
                  <span>{pair.cue}</span>
                  {isMatched ? (
                    <span className="badge badge-success mono" aria-label={`Matched pair ${pairNum}`}>
                      <Check size={11} aria-hidden="true" />
                      {pairNum}
                    </span>
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>

        <div className="match-col">
          <span className="match-col-label">Target / Action</span>
          {shuffledTargets.map((pair) => {
            const isMatched = matchedIds.includes(pair.id);
            const isSelected = selectedTargetId === pair.id;
            const isMismatch = mismatchPair?.targetId === pair.id;
            const pairNum = getMatchOrderNumber(pair.id);

            const chipClass = [
              'match-chip',
              isSelected ? 'is-active' : '',
              isMatched ? 'is-matched' : '',
              isMismatch ? 'is-mismatch' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <button
                key={pair.id}
                type="button"
                disabled={isMatched}
                aria-pressed={isSelected}
                className={chipClass}
                onClick={() => handleSelectTarget(pair.id)}
              >
                <span className="row-between" style={{ width: '100%' }}>
                  <span>{pair.target}</span>
                  {isMatched ? (
                    <span className="badge badge-success mono" aria-label={`Matched pair ${pairNum}`}>
                      <Check size={11} aria-hidden="true" />
                      {pairNum}
                    </span>
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {completed ? (
        <aside className="pearl-callout" aria-label="Matching clinical rationale">
          <div className="row-between">
            <span className="eyebrow row">
              <Sparkles size={14} aria-hidden="true" />
              <span>Clinical Rationale</span>
            </span>
            <span className="subtle-text mono">
              {mistakes === 0
                ? 'First-try precision'
                : `${mistakes} slip${mistakes === 1 ? '' : 's'}`}
            </span>
          </div>
          <p>{exercise.rationale}</p>
        </aside>
      ) : (
        <p className="subtle-text">Tap one item from each column to lock a clinical pair.</p>
      )}
    </article>
  );
}

/* ==========================================================================
   6. SpotterCard — Spot the Subtle Iatrogenic Error in Transcript / Note
   ========================================================================== */

interface SpotterCardProps {
  exercise: SpotterExercise;
  onSubmitResult: (isCorrect: boolean) => void;
}

export function SpotterCard({ exercise, onSubmitResult }: SpotterCardProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const handleCheck = () => {
    if (!selectedId || checked) {
      return;
    }
    const chosen = exercise.segments.find((seg) => seg.id === selectedId);
    const isCorrect = Boolean(chosen?.isError);
    setChecked(true);
    onSubmitResult(isCorrect);
  };

  return (
    <article className="stack-md">
      <header className="stack-xs">
        <div className="row-between">
          <span className="badge">
            <SearchCheck size={13} aria-hidden="true" />
            <span>Error Spotter</span>
          </span>
          <span className="badge badge-neutral">{formatAgeBandLabel(exercise.ageBand)}</span>
        </div>
        <h2 className="h2">{exercise.title}</h2>
        <p className="muted">{exercise.context}</p>
      </header>

      <p className="exercise-prompt">{exercise.instruction}</p>

      <div className="transcript-list" role="radiogroup" aria-label="Clinical transcript segments">
        {exercise.segments.map((segment) => {
          const isSelected = selectedId === segment.id;
          const isTrap = segment.isError;
          const isCaughtTrap = checked && isTrap && isSelected;
          const isMissedTrap = checked && isTrap && !isSelected;
          const isFalseAlarm = checked && !isTrap && isSelected;

          const bubbleClass = [
            'transcript-bubble',
            isSelected && !checked ? 'is-flagged' : '',
            isCaughtTrap || isMissedTrap ? 'is-correct' : '',
            isFalseAlarm ? 'is-wrong' : '',
          ]
            .filter(Boolean)
            .join(' ');

          const showExplanation = checked && (isTrap || isSelected);

          return (
            <button
              key={segment.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={checked}
              className={bubbleClass}
              onClick={() => setSelectedId(segment.id)}
            >
              <div className="row-between" style={{ width: '100%' }}>
                <span className="speaker-tag" data-speaker={segment.speaker}>
                  {segment.speaker}
                </span>

                {checked && isTrap ? (
                  <span className="badge badge-danger">
                    <ShieldAlert size={12} aria-hidden="true" />
                    <span>Iatrogenic Trap</span>
                  </span>
                ) : null}

                {isFalseAlarm ? (
                  <span className="badge badge-neutral">
                    <XCircle size={12} aria-hidden="true" />
                    <span>Not the Trap</span>
                  </span>
                ) : null}
              </div>

              <span>{segment.text}</span>

              {showExplanation ? (
                <span className="option-rationale">{segment.explanation}</span>
              ) : null}
            </button>
          );
        })}
      </div>

      {checked ? (
        <aside className="pearl-callout" aria-label="Corrected clinical intervention">
          <span className="eyebrow row">
            <CheckCircle2 size={14} aria-hidden="true" />
            <span>Corrected Clinical Intervention</span>
          </span>
          <p>{exercise.correction}</p>
        </aside>
      ) : (
        <button
          type="button"
          className="btn btn-primary btn-block"
          disabled={!selectedId}
          onClick={handleCheck}
        >
          <span>Flag Clinical Trap</span>
        </button>
      )}
    </article>
  );
}

/* ==========================================================================
   Unified ExerciseCard Switch
   ========================================================================== */

export function ExerciseCard({
  exercise,
  ageLens,
  isBookmarked,
  onToggleBookmark,
  onSubmitResult,
}: ExerciseCardProps) {
  switch (exercise.type) {
    case 'concept':
      return (
        <ConceptCard
          exercise={exercise}
          ageLens={ageLens}
          isBookmarked={isBookmarked}
          onToggleBookmark={onToggleBookmark}
          onSubmitResult={onSubmitResult}
        />
      );
    case 'dialogue':
      return <DialogueCard exercise={exercise} onSubmitResult={onSubmitResult} />;
    case 'differential':
      return <DifferentialCard exercise={exercise} onSubmitResult={onSubmitResult} />;
    case 'sequence':
      return <SequenceCard exercise={exercise} onSubmitResult={onSubmitResult} />;
    case 'match':
      return <MatchCard exercise={exercise} onSubmitResult={onSubmitResult} />;
    case 'spotter':
      return <SpotterCard exercise={exercise} onSubmitResult={onSubmitResult} />;
  }
}
