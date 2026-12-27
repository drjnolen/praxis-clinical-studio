import type { JSX } from 'react';
import { useEffect, useMemo, useRef } from 'react';
import {
  Activity,
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseMedical,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Flame,
  GitBranch,
  Layers,
  Leaf,
  Play,
  Scale,
  Sparkles,
  Target,
  Users,
  Zap,
} from 'lucide-react';
import type {
  AgeBand,
  CaseSimulation,
  ClinicalTrack,
  Lesson,
} from '../types/curriculum';
import type { CaseProgress, LessonProgress } from '../types/progress';

export interface PathViewProps {
  tracks: ClinicalTrack[];
  selectedTrackId: string;
  onSelectTrack: (trackId: string) => void;
  ageLens: AgeBand | 'all';
  onChangeAgeLens: (lens: AgeBand | 'all') => void;
  completedLessons: Record<string, LessonProgress>;
  completedCases: Record<string, CaseProgress>;
  onStartLesson: (lesson: Lesson, track: ClinicalTrack) => void;
  onStartCase: (caseSim: CaseSimulation, track: ClinicalTrack) => void;
}

interface AgeLensOption {
  value: AgeBand | 'all';
  label: string;
  shortLabel: string;
}

const AGE_LENS_OPTIONS: readonly AgeLensOption[] = [
  { value: 'all', label: 'All Ages', shortLabel: 'All' },
  { value: 'child', label: 'Child 6–11', shortLabel: 'Child 6–11' },
  { value: 'adolescent', label: 'Teen 12–17', shortLabel: 'Teen 12–17' },
  { value: 'young_adult', label: 'Young Adult 18–26', shortLabel: 'YA 18–26' },
];

const AGE_BAND_SHORT_LABELS: Record<AgeBand, string> = {
  child: 'Child 6–11',
  adolescent: 'Teen 12–17',
  young_adult: 'YA 18–26',
};

function TrackIcon({
  iconName,
  size = 18,
  strokeWidth = 2.1,
}: {
  iconName: string;
  size?: number;
  strokeWidth?: number;
}): JSX.Element {
  switch (iconName) {
    case 'Flame':
      return <Flame size={size} strokeWidth={strokeWidth} aria-hidden />;
    case 'Scale':
      return <Scale size={size} strokeWidth={strokeWidth} aria-hidden />;
    case 'Activity':
      return <Activity size={size} strokeWidth={strokeWidth} aria-hidden />;
    case 'Layers':
      return <Layers size={size} strokeWidth={strokeWidth} aria-hidden />;
    case 'Users':
      return <Users size={size} strokeWidth={strokeWidth} aria-hidden />;
    case 'Leaf':
      return <Leaf size={size} strokeWidth={strokeWidth} aria-hidden />;
    case 'Sparkles':
      return <Sparkles size={size} strokeWidth={strokeWidth} aria-hidden />;
    case 'Compass':
    default:
      return <Compass size={size} strokeWidth={strokeWidth} aria-hidden />;
  }
}

function UnitStageIcon({
  unitNumber,
  size = 25,
  strokeWidth = 2.1,
}: {
  unitNumber: Lesson['unitNumber'];
  size?: number;
  strokeWidth?: number;
}): JSX.Element {
  switch (unitNumber) {
    case 1:
      return <BookOpen size={size} strokeWidth={strokeWidth} aria-hidden />;
    case 2:
      return <Target size={size} strokeWidth={strokeWidth} aria-hidden />;
    case 3:
      return <GitBranch size={size} strokeWidth={strokeWidth} aria-hidden />;
    case 4:
      return <Award size={size} strokeWidth={strokeWidth} aria-hidden />;
  }
}

const WINDING_OFFSETS: readonly ('center' | 'left' | 'right' | 'center')[] = [
  'center',
  'left',
  'right',
  'center',
];

function countAgeLensExercises(lesson: Lesson, lens: AgeBand | 'all'): number {
  if (lens === 'all') {
    return lesson.exercises.length;
  }
  return lesson.exercises.reduce((count, ex) => {
    if (ex.type === 'concept') {
      return count + 1; // Concept cards provide all 3 developmental adaptations
    }
    return ex.ageBand === lens ? count + 1 : count;
  }, 0);
}

export function PathView({
  tracks,
  selectedTrackId,
  onSelectTrack,
  ageLens,
  onChangeAgeLens,
  completedLessons,
  completedCases,
  onStartLesson,
  onStartCase,
}: PathViewProps): JSX.Element {
  const activeTrack = useMemo(() => {
    return tracks.find((t) => t.id === selectedTrackId) ?? tracks[0];
  }, [tracks, selectedTrackId]);

  const activePillRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (activePillRef.current) {
      activePillRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [selectedTrackId]);

  const totalUnitsAcrossTracks = useMemo(
    () => tracks.reduce((sum, t) => sum + t.lessons.length, 0),
    [tracks]
  );

  const completedUnitsAcrossTracks = useMemo(
    () =>
      tracks.reduce(
        (sum, t) =>
          sum + t.lessons.filter((l) => Boolean(completedLessons[l.id])).length,
        0
      ),
    [tracks, completedLessons]
  );

  if (!activeTrack) {
    return (
      <div className="empty-state">
        <Compass size={28} aria-hidden />
        <p className="h4">No clinical tracks available</p>
      </div>
    );
  }

  const orderedLessons = [...activeTrack.lessons].sort(
    (a, b) => a.unitNumber - b.unitNumber
  );

  const completedInActiveTrack = orderedLessons.filter((l) =>
    Boolean(completedLessons[l.id])
  ).length;
  const activeCase = activeTrack.caseSimulation;
  const activeCaseProgress = completedCases[activeCase.id];

  // Recommended next unit is the first incomplete unit (still never locks any other unit)
  const recommendedLessonId =
    orderedLessons.find((l) => !completedLessons[l.id])?.id ?? null;

  // Progress counts 4 units + 1 capstone case for track mastery bar
  const totalTrackMilestones = orderedLessons.length + 1;
  const doneTrackMilestones =
    completedInActiveTrack + (activeCaseProgress ? 1 : 0);
  const trackPercent = Math.round(
    (doneTrackMilestones / Math.max(totalTrackMilestones, 1)) * 100
  );

  const isCapstoneLensMatch =
    ageLens !== 'all' && activeCase.ageBand === ageLens;

  return (
    <div className="stack-md">
      {/* Developmental Lens Bar */}
      <section aria-label="Developmental lens">
        <div className="section-heading">
          <span className="eyebrow">Developmental Lens</span>
          <span className="subtle-text mono">
            {ageLens === 'all'
              ? 'All bands active'
              : `Highlighting ${AGE_BAND_SHORT_LABELS[ageLens]}`}
          </span>
        </div>
        <div
          className="age-lens-bar"
          role="group"
          aria-label="Filter developmental emphasis"
        >
          {AGE_LENS_OPTIONS.map((opt) => {
            const isActive = ageLens === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                className={`age-chip${isActive ? ' is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => onChangeAgeLens(opt.value)}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Horizontal Scrollable Track Selector Strip */}
      <section aria-label="Clinical mastery tracks">
        <div className="section-heading">
          <span className="eyebrow">Clinical Tracks · {tracks.length} Domains</span>
          <span className="subtle-text mono">
            {completedUnitsAcrossTracks}/{totalUnitsAcrossTracks} units
          </span>
        </div>
        <div className="track-selector-strip" role="tablist" aria-label="Select clinical track">
          {tracks.map((track) => {
            const isSelected = track.id === activeTrack.id;
            const doneCount = track.lessons.filter((l) =>
              Boolean(completedLessons[l.id])
            ).length;
            const totalCount = track.lessons.length;
            const pct = Math.round((doneCount / Math.max(totalCount, 1)) * 100);
            const allDone = doneCount === totalCount && Boolean(completedCases[track.caseSimulation.id]);

            return (
              <button
                key={track.id}
                ref={isSelected ? activePillRef : null}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-accent={track.accent}
                className={`track-pill-card${isSelected ? ' is-active' : ''}`}
                onClick={() => onSelectTrack(track.id)}
              >
                <div className="row-between" style={{ width: '100%' }}>
                  <span className="track-pill-icon" aria-hidden>
                    <TrackIcon iconName={track.iconName} size={18} strokeWidth={2.1} />
                  </span>
                  {allDone ? (
                    <span
                      className="badge badge-success"
                      style={{ padding: '2px 7px', fontSize: '0.66rem' }}
                    >
                      <Check size={11} strokeWidth={2.8} aria-hidden />
                      Mastered
                    </span>
                  ) : (
                    <span className="mono" style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
                      {doneCount}/{totalCount}
                    </span>
                  )}
                </div>

                <div className="stack-xs" style={{ width: '100%' }}>
                  <span className="track-pill-title">{track.shortTitle}</span>
                  <div className="track-pill-progress" aria-hidden>
                    <div
                      className="track-pill-progress-fill"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Track Scoped Context (Banner + Trail + Capstone) */}
      <section
        data-accent={activeTrack.accent}
        className="stack-md anim-fade-up"
        key={activeTrack.id}
        aria-label={`${activeTrack.title} curriculum path`}
      >
        {/* Selected Track Editorial Banner */}
        <header className="track-banner">
          <div className="row-between" style={{ alignItems: 'flex-start' }}>
            <div className="row" style={{ gap: '8px' }}>
              <span
                style={{
                  display: 'grid',
                  placeItems: 'center',
                  width: 30,
                  height: 30,
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'color-mix(in srgb, currentColor 14%, transparent)',
                  flexShrink: 0,
                }}
                aria-hidden
              >
                <TrackIcon iconName={activeTrack.iconName} size={17} strokeWidth={2.1} />
              </span>
              <span className="eyebrow">{activeTrack.category}</span>
            </div>

            <span
              className="mono"
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                padding: '3px 9px',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'color-mix(in srgb, currentColor 15%, transparent)',
                whiteSpace: 'nowrap',
              }}
            >
              {completedInActiveTrack}/{orderedLessons.length} Units
            </span>
          </div>

          <h2 style={{ marginTop: 10 }}>{activeTrack.title}</h2>
          <p className="track-banner-desc" style={{ fontWeight: 600 }}>
            {activeTrack.subtitle}
          </p>

          <div
            style={{
              marginTop: 12,
              padding: '10px 12px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'color-mix(in srgb, currentColor 11%, transparent)',
              border: '1px solid color-mix(in srgb, currentColor 18%, transparent)',
            }}
          >
            <div
              className="eyebrow"
              style={{ fontSize: '0.64rem', opacity: 0.88, marginBottom: 4 }}
            >
              Mastery Outcome
            </div>
            <p
              style={{
                fontSize: 'var(--text-xs)',
                lineHeight: 'var(--leading-normal)',
                opacity: 0.94,
              }}
            >
              {activeTrack.expertOutcome}
            </p>
          </div>

          {/* Track Completion Bar */}
          <div style={{ marginTop: 14 }} className="stack-xs">
            <div
              className="row-between"
              style={{ fontSize: '0.72rem', fontWeight: 600, opacity: 0.9 }}
            >
              <span>Track Mastery (Units + Capstone)</span>
              <span className="mono">{trackPercent}%</span>
            </div>
            <div
              style={{
                width: '100%',
                height: 7,
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'color-mix(in srgb, currentColor 22%, transparent)',
                overflow: 'hidden',
              }}
              role="progressbar"
              aria-valuenow={trackPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${activeTrack.shortTitle} track completion`}
            >
              <div
                style={{
                  width: `${trackPercent}%`,
                  height: '100%',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'currentColor',
                  transition: 'width var(--dur-slow) var(--ease-out)',
                }}
              />
            </div>
          </div>
        </header>

        {/* Winding Clinical Path Trail */}
        <div className="path-trail" aria-label="Progressive mastery units">
          {orderedLessons.map((lesson, idx) => {
            const progress = completedLessons[lesson.id];
            const isDone = Boolean(progress);
            const isCurrent = lesson.id === recommendedLessonId;
            const isUpcoming = !isDone && !isCurrent;
            const offset = WINDING_OFFSETS[idx % WINDING_OFFSETS.length];
            const lensDrills = countAgeLensExercises(lesson, ageLens);
            const isLensFocused =
              ageLens !== 'all' &&
              (lesson.ageBands.includes(ageLens) || lensDrills > 0);

            const prevLesson = idx > 0 ? orderedLessons[idx - 1] : null;
            const isPrevDone = prevLesson
              ? Boolean(completedLessons[prevLesson.id])
              : false;

            return (
              <div
                key={lesson.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  width: '100%',
                }}
              >
                {idx > 0 && (
                  <div
                    className={`unit-connector${isPrevDone ? ' is-done' : ''}`}
                    aria-hidden
                  />
                )}

                <div
                  data-offset={offset}
                  className={`unit-node${isDone ? ' is-done' : ''}${
                    isCurrent ? ' is-current' : ''
                  }`}
                >
                  {isCurrent && (
                    <span className="unit-node-start-pill">
                      {completedInActiveTrack === 0 ? 'Start Here' : 'Up Next'}
                    </span>
                  )}

                  <button
                    type="button"
                    className={`unit-node-btn${isDone ? ' is-done' : ''}${
                      isCurrent ? ' is-current' : ''
                    }`}
                    style={
                      isUpcoming
                        ? {
                            backgroundColor: 'var(--bg-surface)',
                            color: 'var(--track-accent)',
                            border: '2px solid var(--track-accent)',
                            boxShadow: '0 6px 0 var(--border-strong), var(--shadow-xs)',
                          }
                        : undefined
                    }
                    onClick={() => onStartLesson(lesson, activeTrack)}
                    aria-label={`Unit ${lesson.unitNumber}: ${lesson.title}. ${
                      isDone
                        ? `Completed, best accuracy ${progress.bestAccuracyPercent} percent. Replay unit.`
                        : isCurrent
                          ? 'Recommended next unit. Start unit.'
                          : 'Available now. Start unit.'
                    }`}
                  >
                    {isDone ? (
                      <Check size={30} strokeWidth={2.8} aria-hidden />
                    ) : isCurrent ? (
                      <Play
                        size={26}
                        strokeWidth={2.4}
                        fill="currentColor"
                        style={{ marginLeft: 3 }}
                        aria-hidden
                      />
                    ) : (
                      <UnitStageIcon unitNumber={lesson.unitNumber} size={25} strokeWidth={2.1} />
                    )}
                  </button>

                  {/* Clickable editorial caption block for effortless mobile tapping */}
                  <button
                    type="button"
                    className="unit-node-caption"
                    onClick={() => onStartLesson(lesson, activeTrack)}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: isLensFocused
                        ? 'var(--bg-surface)'
                        : 'transparent',
                      border: isLensFocused
                        ? '1px solid color-mix(in srgb, var(--track-accent) 36%, var(--border-hairline))'
                        : '1px solid transparent',
                      boxShadow: isLensFocused ? 'var(--shadow-xs)' : 'none',
                      width: '100%',
                    }}
                  >
                    <div className="row-wrap" style={{ justifyContent: 'center', gap: 6 }}>
                      <span className="badge" style={{ fontSize: '0.67rem' }}>
                        Unit {lesson.unitNumber} · {lesson.masteryLevel}
                      </span>
                      {isDone && (
                        <span
                          className="badge badge-success mono"
                          style={{ fontSize: '0.67rem' }}
                        >
                          {progress.bestAccuracyPercent}% best
                        </span>
                      )}
                    </div>

                    <span className="unit-node-title" style={{ marginTop: 4 }}>
                      {lesson.title}
                    </span>

                    <span
                      className="subtle-text"
                      style={{
                        lineHeight: 1.4,
                        maxWidth: '250px',
                      }}
                    >
                      {lesson.subtitle}
                    </span>

                    <div
                      className="unit-node-meta row-wrap"
                      style={{ justifyContent: 'center', gap: 8, marginTop: 4 }}
                    >
                      <span className="row" style={{ gap: 3 }}>
                        <Clock size={11} aria-hidden />
                        {lesson.estimatedMinutes} min
                      </span>
                      <span aria-hidden>·</span>
                      <span className="row" style={{ gap: 3 }}>
                        <Zap size={11} aria-hidden />+{lesson.xpReward} XP
                      </span>
                      <span aria-hidden>·</span>
                      <span>{lesson.exercises.length} drills</span>
                    </div>

                    <div
                      className="row-wrap"
                      style={{ justifyContent: 'center', gap: 5, marginTop: 5 }}
                    >
                      {lesson.ageBands.map((band) => {
                        const isMatchedBand = ageLens === band;
                        return (
                          <span
                            key={band}
                            className="tag"
                            style={
                              isMatchedBand
                                ? {
                                    backgroundColor: 'var(--track-accent-soft)',
                                    borderColor: 'var(--track-accent)',
                                    color: 'var(--track-accent-ink)',
                                    fontWeight: 700,
                                  }
                                : { fontSize: '0.66rem', padding: '2px 7px' }
                            }
                          >
                            {AGE_BAND_SHORT_LABELS[band]}
                          </span>
                        );
                      })}
                      {ageLens !== 'all' && lensDrills > 0 && (
                        <span
                          className="mono"
                          style={{
                            fontSize: '0.66rem',
                            fontWeight: 700,
                            color: 'var(--track-accent-ink)',
                          }}
                        >
                          {lensDrills} targeted
                        </span>
                      )}
                    </div>
                  </button>
                </div>
              </div>
            );
          })}

          {/* Connector into Capstone Case */}
          <div
            className={`unit-connector${
              completedInActiveTrack === orderedLessons.length ? ' is-done' : ''
            }`}
            aria-hidden
          />

          {/* Track Capstone Case Simulation Card */}
          <article
            className={`case-capstone-card${activeCaseProgress ? ' is-done' : ''}`}
            aria-label={`Capstone case simulation: ${activeCase.title}`}
          >
            <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
              <div className="row" style={{ gap: 6 }}>
                <BriefcaseMedical
                  size={15}
                  style={{ color: 'var(--track-accent)' }}
                  aria-hidden
                />
                <span
                  className="eyebrow"
                  style={{ color: 'var(--track-accent-ink)' }}
                >
                  Capstone Case Synthesis
                </span>
              </div>
              <div className="row" style={{ gap: 6 }}>
                <span
                  className={`badge ${
                    activeCase.difficulty === 'Master Clinician'
                      ? 'badge-warning'
                      : 'badge-neutral'
                  }`}
                >
                  {activeCase.difficulty}
                </span>
                {activeCaseProgress && (
                  <span className="badge badge-success">
                    <CheckCircle2 size={12} aria-hidden />
                    Completed
                  </span>
                )}
              </div>
            </div>

            <div className="stack-xs">
              <h3 className="serif" style={{ fontSize: '1.15rem', lineHeight: 1.28 }}>
                {activeCase.title}
              </h3>
              <p
                style={{
                  fontSize: 'var(--text-sm)',
                  fontWeight: 600,
                  color: 'var(--ink-primary)',
                  lineHeight: 1.45,
                }}
              >
                {activeCase.clientProfile}
              </p>
              <p className="subtle-text" style={{ lineHeight: 1.45 }}>
                {activeCase.setting}
              </p>
            </div>

            <div className="row-wrap" style={{ gap: 6 }}>
              <span
                className="tag"
                style={
                  isCapstoneLensMatch
                    ? {
                        backgroundColor: 'var(--track-accent-soft)',
                        borderColor: 'var(--track-accent)',
                        color: 'var(--track-accent-ink)',
                        fontWeight: 700,
                      }
                    : undefined
                }
              >
                {AGE_BAND_SHORT_LABELS[activeCase.ageBand]}
              </span>
              <span className="tag mono">
                {activeCase.stages.length} longitudinal stages
              </span>
              <span className="tag mono">+{activeCase.xpReward} XP</span>
            </div>

            {activeCaseProgress && (
              <div
                className="card-subtle row-between"
                style={{
                  padding: '9px 12px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: 'var(--text-xs)',
                }}
              >
                <span style={{ fontWeight: 700, color: 'var(--success-ink)' }}>
                  Prior Mastery
                </span>
                <span className="mono" style={{ fontWeight: 700, color: 'var(--ink-primary)' }}>
                  {activeCaseProgress.optimalChoices}/{activeCaseProgress.totalStages} Optimal · Alliance{' '}
                  {activeCaseProgress.finalAllianceScore}/10
                </span>
              </div>
            )}

            <button
              type="button"
              className="btn btn-primary btn-block"
              onClick={() => onStartCase(activeCase, activeTrack)}
            >
              <span>
                {activeCaseProgress
                  ? 'Replay Case Simulation'
                  : 'Enter Case Simulation'}
              </span>
              <ArrowRight size={17} strokeWidth={2.3} aria-hidden />
            </button>
          </article>
        </div>
      </section>
    </div>
  );
}
