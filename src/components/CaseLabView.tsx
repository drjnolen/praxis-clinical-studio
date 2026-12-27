import type { JSX } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Award,
  BriefcaseMedical,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Compass,
  Crosshair,
  FileText,
  Flame,
  GraduationCap,
  HeartHandshake,
  Layers,
  Leaf,
  MapPin,
  MessageSquareQuote,
  RotateCcw,
  Scale,
  ShieldCheck,
  Sparkles,
  User,
  Users,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import type {
  AgeBand,
  CaseDecisionOption,
  CaseSimulation,
  ClinicalTrack,
} from '../types/curriculum';
import type { CaseProgress } from '../types/progress';

export interface CaseLabViewProps {
  tracks: ClinicalTrack[];
  ageLens: AgeBand | 'all';
  onChangeAgeLens: (lens: AgeBand | 'all') => void;
  completedCases: Record<string, CaseProgress>;
  onStartCase: (caseSim: CaseSimulation, track: ClinicalTrack) => void;
}

export interface CaseSimulatorProps {
  caseSim: CaseSimulation;
  track: ClinicalTrack;
  onCompleteCase: (
    caseSim: CaseSimulation,
    optimalChoices: number,
    finalAllianceScore: number
  ) => { xpEarned: number };
  onClose: () => void;
}

interface AgeFilterOption {
  value: AgeBand | 'all';
  label: string;
}

const AGE_FILTER_OPTIONS: readonly AgeFilterOption[] = [
  { value: 'all', label: 'All Ages' },
  { value: 'child', label: 'Child 6–11' },
  { value: 'adolescent', label: 'Teen 12–17' },
  { value: 'young_adult', label: 'Young Adult 18–26' },
];

const AGE_BAND_LABELS: Record<AgeBand, string> = {
  child: 'Child 6–11',
  adolescent: 'Teen 12–17',
  young_adult: 'Young Adult 18–26',
};

const CHOICE_LETTERS = ['A', 'B', 'C', 'D'] as const;

function TrackIcon({
  iconName,
  size = 14,
  strokeWidth = 2.3,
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

function clampAlliance(value: number): number {
  return Math.max(1, Math.min(10, value));
}

function formatDelta(delta: number): string {
  if (delta > 0) {
    return `+${delta}`;
  }
  if (delta < 0) {
    return `${delta}`;
  }
  return '±0';
}

function getQualityMeta(quality: CaseDecisionOption['quality']): {
  label: string;
  badgeClass: string;
  cardClass: string;
} {
  switch (quality) {
    case 'optimal':
      return {
        label: 'Optimal Execution',
        badgeClass: 'badge badge-success',
        cardClass: 'is-optimal',
      };
    case 'partial':
      return {
        label: 'Partial — Nuance Missed',
        badgeClass: 'badge badge-warning',
        cardClass: 'is-partial',
      };
    case 'pitfall':
      return {
        label: 'Clinical Pitfall',
        badgeClass: 'badge badge-danger',
        cardClass: 'is-pitfall',
      };
  }
}

/* ==========================================================================
   1. CaseLabView — Longitudinal Case Simulation Directory
   ========================================================================== */

export function CaseLabView({
  tracks,
  ageLens,
  onChangeAgeLens,
  completedCases,
  onStartCase,
}: CaseLabViewProps): JSX.Element {
  const countsByAge = useMemo(() => {
    const counts: Record<AgeBand | 'all', number> = {
      all: tracks.length,
      child: 0,
      adolescent: 0,
      young_adult: 0,
    };
    for (const track of tracks) {
      counts[track.caseSimulation.ageBand] += 1;
    }
    return counts;
  }, [tracks]);

  const filteredTracks = useMemo(() => {
    if (ageLens === 'all') {
      return tracks;
    }
    return tracks.filter((t) => t.caseSimulation.ageBand === ageLens);
  }, [tracks, ageLens]);

  const completedEntries = useMemo(
    () =>
      tracks
        .map((t) => completedCases[t.caseSimulation.id])
        .filter((entry): entry is CaseProgress => Boolean(entry)),
    [tracks, completedCases]
  );

  const avgAlliance = useMemo(() => {
    if (completedEntries.length === 0) {
      return null;
    }
    const sum = completedEntries.reduce(
      (acc, item) => acc + item.finalAllianceScore,
      0
    );
    return (sum / completedEntries.length).toFixed(1);
  }, [completedEntries]);

  return (
    <div className="stack-md">
      {/* Editorial Intro Header */}
      <section className="card stack-sm" aria-label="Case Lab introduction">
        <div className="row-between">
          <div className="row" style={{ gap: 7 }}>
            <BriefcaseMedical
              size={16}
              style={{ color: 'var(--brand-primary)' }}
              aria-hidden
            />
            <span className="eyebrow">Longitudinal Clinical Lab</span>
          </div>
          <span className="badge mono">
            {completedEntries.length}/{tracks.length} Mastered
          </span>
        </div>

        <h1 className="h2">Branching Case Simulations</h1>
        <p
          style={{
            fontSize: 'var(--text-sm)',
            lineHeight: 'var(--leading-relaxed)',
            color: 'var(--ink-secondary)',
          }}
        >
          Navigate 4-stage longitudinal vignettes where modality precision,
          developmental framing, and live therapeutic alliance intersect under
          real clinical ambiguity.
        </p>

        <div className="stat-grid" style={{ marginTop: 4 }}>
          <div className="stat-card" style={{ padding: '11px 12px' }}>
            <span className="stat-value" style={{ fontSize: '1.2rem' }}>
              {completedEntries.length}/{tracks.length}
            </span>
            <span className="stat-label">Cases Completed</span>
          </div>
          <div className="stat-card" style={{ padding: '11px 12px' }}>
            <span className="stat-value" style={{ fontSize: '1.2rem' }}>
              {avgAlliance !== null ? `${avgAlliance}/10` : '—'}
            </span>
            <span className="stat-label">Avg Final Alliance</span>
          </div>
        </div>
      </section>

      {/* Age-Band Filter Bar */}
      <section aria-label="Filter cases by developmental band">
        <div className="section-heading">
          <span className="eyebrow">Developmental Band</span>
          <span className="subtle-text mono">
            Showing {filteredTracks.length} of {tracks.length}
          </span>
        </div>
        <div
          className="age-lens-bar"
          role="group"
          aria-label="Filter case simulations by client age"
        >
          {AGE_FILTER_OPTIONS.map((opt) => {
            const isActive = ageLens === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                className={`age-chip${isActive ? ' is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => onChangeAgeLens(opt.value)}
              >
                <span>{opt.label}</span>
                <span
                  className="mono"
                  style={{
                    fontSize: '0.7rem',
                    opacity: isActive ? 0.85 : 0.7,
                  }}
                >
                  {countsByAge[opt.value]}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Case Simulation Cards */}
      {filteredTracks.length === 0 ? (
        <div className="empty-state">
          <BriefcaseMedical size={26} aria-hidden />
          <p className="h4">No cases match this developmental band</p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onChangeAgeLens('all')}
          >
            Show All {tracks.length} Cases
          </button>
        </div>
      ) : (
        <section className="stack-md" aria-label="Available case simulations">
          {filteredTracks.map((track) => {
            const caseSim = track.caseSimulation;
            const progress = completedCases[caseSim.id];

            return (
              <article
                key={caseSim.id}
                data-accent={track.accent}
                className="case-card anim-fade-up"
              >
                {/* Top Metadata Badges */}
                <div className="row-between" style={{ flexWrap: 'wrap', gap: 6 }}>
                  <span className="badge">
                    <TrackIcon iconName={track.iconName} size={12} strokeWidth={2.3} />
                    {track.shortTitle}
                  </span>
                  <div className="row" style={{ gap: 6 }}>
                    <span
                      className={`badge ${
                        caseSim.difficulty === 'Master Clinician'
                          ? 'badge-warning'
                          : 'badge-neutral'
                      }`}
                    >
                      {caseSim.difficulty}
                    </span>
                    <span className="tag">{AGE_BAND_LABELS[caseSim.ageBand]}</span>
                  </div>
                </div>

                {/* Case Title & Client Profile */}
                <div className="stack-xs">
                  <h2
                    className="serif"
                    style={{
                      fontSize: '1.14rem',
                      fontWeight: 600,
                      lineHeight: 1.28,
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {caseSim.title}
                  </h2>

                  <div
                    className="row"
                    style={{
                      alignItems: 'flex-start',
                      gap: 7,
                      fontSize: 'var(--text-sm)',
                      fontWeight: 600,
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <User
                      size={14}
                      style={{
                        color: 'var(--track-accent)',
                        marginTop: 3,
                        flexShrink: 0,
                      }}
                      aria-hidden
                    />
                    <span>{caseSim.clientProfile}</span>
                  </div>

                  <div
                    className="row"
                    style={{
                      alignItems: 'flex-start',
                      gap: 7,
                      fontSize: 'var(--text-xs)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    <MapPin
                      size={13}
                      style={{ marginTop: 2, flexShrink: 0 }}
                      aria-hidden
                    />
                    <span>{caseSim.setting}</span>
                  </div>
                </div>

                {/* Presenting Problem Excerpt */}
                <p
                  style={{
                    fontSize: 'var(--text-sm)',
                    lineHeight: 'var(--leading-normal)',
                    color: 'var(--ink-secondary)',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {caseSim.presentingProblem}
                </p>

                {/* Modalities Integrated */}
                <div className="row-wrap" style={{ gap: 5 }}>
                  {caseSim.modalitiesIntegrated.map((modality) => (
                    <span key={modality} className="tag">
                      {modality}
                    </span>
                  ))}
                </div>

                {/* Prior Mastery Summary */}
                {progress && (
                  <div
                    className="row-between"
                    style={{
                      padding: '8px 11px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--success-bg)',
                      border: '1px solid var(--success-border)',
                      color: 'var(--success-ink)',
                      fontSize: 'var(--text-xs)',
                      fontWeight: 700,
                    }}
                  >
                    <span className="row" style={{ gap: 5 }}>
                      <CheckCircle2 size={14} aria-hidden />
                      Completed
                    </span>
                    <span className="mono">
                      {progress.optimalChoices}/{progress.totalStages} Optimal ·
                      Alliance {progress.finalAllianceScore}/10
                    </span>
                  </div>
                )}

                {/* Footer Action */}
                <div
                  className="row-between"
                  style={{
                    paddingTop: 10,
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <div
                    className="row mono"
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      color: 'var(--ink-secondary)',
                      gap: 8,
                    }}
                  >
                    <span>{caseSim.stages.length} stages</span>
                    <span aria-hidden>·</span>
                    <span className="row" style={{ gap: 3 }}>
                      <Zap size={12} aria-hidden />+{caseSim.xpReward} XP
                    </span>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onStartCase(caseSim, track)}
                  >
                    <span>{progress ? 'Replay Case' : 'Enter Case'}</span>
                    <ArrowRight size={15} strokeWidth={2.3} aria-hidden />
                  </button>
                </div>
              </article>
            );
          })}

          {ageLens !== 'all' && (
            <button
              type="button"
              className="btn btn-ghost btn-block"
              onClick={() => onChangeAgeLens('all')}
            >
              View All {tracks.length} Longitudinal Cases
            </button>
          )}
        </section>
      )}
    </div>
  );
}

/* ==========================================================================
   2. CaseSimulator — Full-Screen Focused Branching Clinical Simulation
   ========================================================================== */

type SimulatorPhase = 'intake' | 'stage' | 'synthesis';

interface StageDecisionRecord {
  stageId: string;
  stageLabel: string;
  optionId: string;
  approachTag: string;
  quality: CaseDecisionOption['quality'];
  allianceDelta: number;
  skillDelta: number;
}

export function CaseSimulator({
  caseSim,
  track,
  onCompleteCase,
  onClose,
}: CaseSimulatorProps): JSX.Element {
  const [phase, setPhase] = useState<SimulatorPhase>('intake');
  const [stageIndex, setStageIndex] = useState<number>(0);
  const [pendingOptionId, setPendingOptionId] = useState<string | null>(null);
  const [committedOption, setCommittedOption] =
    useState<CaseDecisionOption | null>(null);
  const [allianceScore, setAllianceScore] = useState<number>(5);
  const [lastAllianceDelta, setLastAllianceDelta] = useState<number | null>(
    null
  );
  const [optimalCount, setOptimalCount] = useState<number>(0);
  const [skillScore, setSkillScore] = useState<number>(0);
  const [history, setHistory] = useState<StageDecisionRecord[]>([]);
  const [earnedXp, setEarnedXp] = useState<number | null>(null);
  const [showBriefInStage, setShowBriefInStage] = useState<boolean>(false);

  const stageScrollRef = useRef<HTMLDivElement | null>(null);
  const debriefRef = useRef<HTMLDivElement | null>(null);

  const totalStages = caseSim.stages.length;
  const currentStage = caseSim.stages[stageIndex];

  const maxTotalSkill = useMemo(() => {
    return caseSim.stages.reduce((sum, stage) => {
      const stageMax = stage.options.reduce(
        (m, opt) => Math.max(m, opt.skillDelta),
        0
      );
      return sum + Math.max(stageMax, 2);
    }, 0);
  }, [caseSim.stages]);

  // Lock background scroll while full-screen modal is open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Scroll to top on phase/stage transition
  useEffect(() => {
    if (stageScrollRef.current) {
      stageScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [phase, stageIndex]);

  // Gently bring debrief into view after committing a clinical choice
  useEffect(() => {
    if (committedOption && debriefRef.current) {
      debriefRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, [committedOption]);

  const progressPercent = useMemo(() => {
    if (phase === 'intake') {
      return 8;
    }
    if (phase === 'synthesis') {
      return 100;
    }
    const completedWeight = stageIndex + (committedOption ? 1 : 0.35);
    return Math.min(100, Math.round((completedWeight / Math.max(totalStages, 1)) * 100));
  }, [phase, stageIndex, committedOption, totalStages]);

  const precisionPercent = useMemo(() => {
    if (history.length === 0) {
      return 0;
    }
    const maxSoFar = history.length * 2;
    return Math.min(100, Math.round((skillScore / Math.max(maxSoFar, 1)) * 100));
  }, [history.length, skillScore]);

  const allianceFillColor =
    allianceScore >= 7
      ? 'var(--success)'
      : allianceScore <= 3
        ? 'var(--danger)'
        : 'var(--track-accent)';

  function handleBeginSimulation(): void {
    setPhase('stage');
    setStageIndex(0);
    setPendingOptionId(null);
    setCommittedOption(null);
    setShowBriefInStage(false);
  }

  function handleCommitChoice(): void {
    if (!currentStage || !pendingOptionId || committedOption) {
      return;
    }
    const chosen = currentStage.options.find(
      (opt) => opt.id === pendingOptionId
    );
    if (!chosen) {
      return;
    }

    const nextAlliance = clampAlliance(allianceScore + chosen.allianceDelta);
    const nextOptimal = optimalCount + (chosen.quality === 'optimal' ? 1 : 0);
    const nextSkill = skillScore + chosen.skillDelta;

    setAllianceScore(nextAlliance);
    setLastAllianceDelta(chosen.allianceDelta);
    setOptimalCount(nextOptimal);
    setSkillScore(nextSkill);
    setCommittedOption(chosen);
    setHistory((prev) => [
      ...prev,
      {
        stageId: currentStage.id,
        stageLabel: currentStage.stageLabel,
        optionId: chosen.id,
        approachTag: chosen.approachTag,
        quality: chosen.quality,
        allianceDelta: chosen.allianceDelta,
        skillDelta: chosen.skillDelta,
      },
    ]);
  }

  function handleAdvanceStage(): void {
    if (stageIndex + 1 < totalStages) {
      setStageIndex((prev) => prev + 1);
      setPendingOptionId(null);
      setCommittedOption(null);
      setLastAllianceDelta(null);
      setShowBriefInStage(false);
      return;
    }

    const result = onCompleteCase(caseSim, optimalCount, allianceScore);
    setEarnedXp(result.xpEarned);
    setPhase('synthesis');
  }

  function handleReplay(): void {
    setPhase('intake');
    setStageIndex(0);
    setPendingOptionId(null);
    setCommittedOption(null);
    setAllianceScore(5);
    setLastAllianceDelta(null);
    setOptimalCount(0);
    setSkillScore(0);
    setHistory([]);
    setEarnedXp(null);
    setShowBriefInStage(false);
  }

  const counterLabel =
    phase === 'intake'
      ? 'Case Intake'
      : phase === 'synthesis'
        ? 'Debrief'
        : `Stage ${stageIndex + 1} of ${totalStages}`;

  const synthesisHeadline =
    optimalCount === totalStages
      ? 'Master Clinician Execution'
      : optimalCount >= Math.ceil(totalStages / 2)
        ? 'Strong Clinical Synthesis'
        : 'Supervisory Case Debrief';

  return (
    <div
      className="lesson-shell"
      data-accent={track.accent}
      role="dialog"
      aria-modal="true"
      aria-label={`Case Simulation: ${caseSim.title}`}
    >
      {/* Top Progress Header */}
      <header className="lesson-topbar">
        <button
          type="button"
          className="icon-btn"
          onClick={onClose}
          aria-label="Exit case simulation"
        >
          <X size={21} strokeWidth={2.2} aria-hidden />
        </button>

        <div
          className="lesson-progress-track"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Simulation progress"
        >
          <div
            className="lesson-progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <span className="lesson-counter">{counterLabel}</span>
      </header>

      {/* ====================================================================
          PHASE 0: OPENING CASE INTAKE BRIEF
         ==================================================================== */}
      {phase === 'intake' && (
        <>
          <div className="exercise-stage" ref={stageScrollRef}>
            <div className="concept-card">
              <div className="row-between" style={{ flexWrap: 'wrap', gap: 6 }}>
                <span className="badge">
                  <TrackIcon iconName={track.iconName} size={12} strokeWidth={2.3} />
                  {track.shortTitle}
                </span>
                <div className="row" style={{ gap: 6 }}>
                  <span
                    className={`badge ${
                      caseSim.difficulty === 'Master Clinician'
                        ? 'badge-warning'
                        : 'badge-neutral'
                    }`}
                  >
                    {caseSim.difficulty}
                  </span>
                  <span className="tag">{AGE_BAND_LABELS[caseSim.ageBand]}</span>
                </div>
              </div>

              <div className="stack-xs">
                <span className="eyebrow">Opening Case Intake</span>
                <h1 className="h2">{caseSim.title}</h1>
              </div>

              <div className="case-data-box">
                <div
                  className="row"
                  style={{ alignItems: 'flex-start', gap: 8 }}
                >
                  <User
                    size={15}
                    style={{
                      color: 'var(--track-accent)',
                      marginTop: 2,
                      flexShrink: 0,
                    }}
                    aria-hidden
                  />
                  <div>
                    <div
                      className="eyebrow"
                      style={{ fontSize: '0.64rem', marginBottom: 2 }}
                    >
                      Client Profile
                    </div>
                    <p
                      style={{
                        fontSize: 'var(--text-sm)',
                        fontWeight: 600,
                        color: 'var(--ink-primary)',
                      }}
                    >
                      {caseSim.clientProfile}
                    </p>
                  </div>
                </div>

                <hr className="divider" style={{ margin: '6px 0' }} />

                <div
                  className="row"
                  style={{ alignItems: 'flex-start', gap: 8 }}
                >
                  <MapPin
                    size={15}
                    style={{
                      color: 'var(--track-accent)',
                      marginTop: 2,
                      flexShrink: 0,
                    }}
                    aria-hidden
                  />
                  <div>
                    <div
                      className="eyebrow"
                      style={{ fontSize: '0.64rem', marginBottom: 2 }}
                    >
                      Clinical Setting
                    </div>
                    <p
                      style={{
                        fontSize: 'var(--text-sm)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {caseSim.setting}
                    </p>
                  </div>
                </div>
              </div>

              <div className="stack-xs">
                <span className="eyebrow">Presenting Problem</span>
                <p
                  style={{
                    fontSize: 'var(--text-base)',
                    lineHeight: 'var(--leading-relaxed)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  {caseSim.presentingProblem}
                </p>
              </div>

              <div className="stack-xs">
                <span className="eyebrow">Modalities Integrated</span>
                <div className="row-wrap" style={{ gap: 6 }}>
                  {caseSim.modalitiesIntegrated.map((mod) => (
                    <span key={mod} className="tag">
                      {mod}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className="card-subtle row-between"
                style={{
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 'var(--text-xs)',
                }}
              >
                <span className="muted" style={{ fontWeight: 600 }}>
                  {totalStages} clinical turns · Starting Alliance 5/10
                </span>
                <span
                  className="mono"
                  style={{ fontWeight: 700, color: 'var(--track-accent-ink)' }}
                >
                  +{caseSim.xpReward} XP
                </span>
              </div>
            </div>
          </div>

          <footer className="lesson-footer">
            <button
              type="button"
              className="btn btn-primary btn-lg btn-block"
              onClick={handleBeginSimulation}
            >
              <span>Enter Stage 1</span>
              <ArrowRight size={18} strokeWidth={2.3} aria-hidden />
            </button>
          </footer>
        </>
      )}

      {/* ====================================================================
          PHASE 1..N: ACTIVE BRANCHING CASE STAGE
         ==================================================================== */}
      {phase === 'stage' && currentStage && (
        <>
          <div className="exercise-stage" ref={stageScrollRef}>
            {/* Live Clinical Telemetry Meters */}
            <div className="case-meter-row" aria-label="Live clinical meters">
              <div className="case-meter">
                <div className="case-meter-label">
                  <span className="row" style={{ gap: 5 }}>
                    <HeartHandshake
                      size={14}
                      style={{ color: allianceFillColor }}
                      aria-hidden
                    />
                    Alliance
                  </span>
                  <span className="row mono" style={{ gap: 4 }}>
                    <strong style={{ color: 'var(--ink-primary)' }}>
                      {allianceScore}/10
                    </strong>
                    {lastAllianceDelta !== null && (
                      <span
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          color:
                            lastAllianceDelta > 0
                              ? 'var(--success-ink)'
                              : lastAllianceDelta < 0
                                ? 'var(--danger-ink)'
                                : 'var(--ink-secondary)',
                        }}
                      >
                        ({formatDelta(lastAllianceDelta)})
                      </span>
                    )}
                  </span>
                </div>
                <div className="case-meter-track">
                  <div
                    className="case-meter-fill"
                    style={{
                      width: `${allianceScore * 10}%`,
                      backgroundColor: allianceFillColor,
                    }}
                  />
                </div>
              </div>

              <div className="case-meter">
                <div className="case-meter-label">
                  <span className="row" style={{ gap: 5 }}>
                    <Crosshair
                      size={14}
                      style={{ color: 'var(--track-accent)' }}
                      aria-hidden
                    />
                    Precision
                  </span>
                  <span className="mono" style={{ color: 'var(--ink-primary)' }}>
                    {history.length === 0
                      ? `0/${totalStages}`
                      : `${optimalCount}/${history.length} opt`}
                  </span>
                </div>
                <div className="case-meter-track">
                  <div
                    className="case-meter-fill"
                    style={{
                      width: `${
                        history.length === 0
                          ? 0
                          : Math.min(
                              100,
                              Math.round(
                                (skillScore / Math.max(maxTotalSkill, 1)) * 100
                              )
                            )
                      }%`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Collapsible Quick-Reference Case Brief */}
            <div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{
                  padding: '6px 10px',
                  fontSize: 'var(--text-xs)',
                  border: '1px solid var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface)',
                }}
                aria-expanded={showBriefInStage}
                onClick={() => setShowBriefInStage((prev) => !prev)}
              >
                <FileText size={13} aria-hidden />
                <span>Case Brief: {caseSim.clientProfile.split('—')[0].trim()}</span>
                {showBriefInStage ? (
                  <ChevronUp size={14} aria-hidden />
                ) : (
                  <ChevronDown size={14} aria-hidden />
                )}
              </button>

              {showBriefInStage && (
                <div
                  className="card-subtle stack-xs anim-fade-up"
                  style={{ marginTop: 8, padding: '12px 14px' }}
                >
                  <p
                    style={{
                      fontSize: 'var(--text-xs)',
                      fontWeight: 700,
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {caseSim.clientProfile}
                  </p>
                  <p className="subtle-text">{caseSim.setting}</p>
                  <p
                    style={{
                      fontSize: 'var(--text-xs)',
                      lineHeight: 'var(--leading-normal)',
                      color: 'var(--ink-secondary)',
                      marginTop: 2,
                    }}
                  >
                    {caseSim.presentingProblem}
                  </p>
                </div>
              )}
            </div>

            {/* Stage Narrative & Telemetry */}
            <section className="case-stage-header anim-fade-up" key={currentStage.id}>
              <div className="row-between">
                <span
                  className="eyebrow"
                  style={{ color: 'var(--track-accent-ink)' }}
                >
                  Stage {stageIndex + 1} of {totalStages}
                </span>
                <span className="badge">{track.shortTitle}</span>
              </div>

              <h2
                className="serif"
                style={{
                  fontSize: '1.18rem',
                  fontWeight: 600,
                  lineHeight: 1.3,
                  color: 'var(--ink-primary)',
                }}
              >
                {currentStage.stageLabel}
              </h2>

              <p
                style={{
                  fontSize: 'var(--text-base)',
                  lineHeight: 'var(--leading-relaxed)',
                  color: 'var(--ink-primary)',
                  marginTop: 2,
                }}
              >
                {currentStage.narrative}
              </p>

              {/* Optional Clinical Data Telemetry Pills/Rows */}
              {currentStage.clinicalData &&
                currentStage.clinicalData.length > 0 && (
                  <div className="case-data-box" style={{ marginTop: 8 }}>
                    <div
                      className="row"
                      style={{
                        gap: 6,
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        letterSpacing: '0.07em',
                        textTransform: 'uppercase',
                        color: 'var(--track-accent-ink)',
                      }}
                    >
                      <ClipboardList size={13} aria-hidden />
                      <span>Clinical Data &amp; Telemetry</span>
                    </div>
                    <div className="stack-xs" style={{ gap: 6 }}>
                      {currentStage.clinicalData.map((datum, datumIdx) => (
                        <div
                          key={`${currentStage.id}-data-${datumIdx}`}
                          style={{
                            padding: '7px 10px',
                            borderRadius: 'var(--radius-sm)',
                            backgroundColor: 'var(--bg-surface)',
                            border: '1px solid var(--border-hairline)',
                            fontSize: 'var(--text-xs)',
                            lineHeight: 1.45,
                            color: 'var(--ink-primary)',
                          }}
                        >
                          {datum}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </section>

            {/* Clinical Decision Prompt */}
            <h3 className="exercise-prompt">{currentStage.decisionPrompt}</h3>

            {/* 3 Nuanced Clinical Choice Cards */}
            <div
              className="option-list"
              role="radiogroup"
              aria-label="Clinical response options"
            >
              {currentStage.options.map((option, optIdx) => {
                const isSelected = pendingOptionId === option.id;
                const isCommitted = committedOption?.id === option.id;
                const isRevealed = Boolean(committedOption);
                const qualityMeta = getQualityMeta(option.quality);
                const showOptimalReference =
                  isRevealed &&
                  !isCommitted &&
                  committedOption?.quality !== 'optimal' &&
                  option.quality === 'optimal';

                let cardClass = 'case-choice-card';
                if (isCommitted) {
                  cardClass += ` ${qualityMeta.cardClass}`;
                } else if (showOptimalReference) {
                  cardClass += ' is-optimal';
                }

                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isCommitted || isSelected}
                    disabled={isRevealed}
                    className={cardClass}
                    style={
                      !isRevealed && isSelected
                        ? {
                            borderColor: 'var(--track-accent)',
                            backgroundColor: 'var(--track-accent-soft)',
                            boxShadow:
                              '0 2px 0 color-mix(in srgb, var(--track-accent) 42%, transparent)',
                          }
                        : isRevealed && !isCommitted && !showOptimalReference
                          ? { opacity: 0.6 }
                          : undefined
                    }
                    onClick={() => setPendingOptionId(option.id)}
                  >
                    {/* Reveal quality badge & approachTag ONLY AFTER committing */}
                    {(isCommitted || showOptimalReference) && (
                      <div
                        className="row-between"
                        style={{ width: '100%', flexWrap: 'wrap', gap: 6 }}
                      >
                        <span className={qualityMeta.badgeClass}>
                          {option.quality === 'optimal' && (
                            <CheckCircle2 size={12} aria-hidden />
                          )}
                          {option.quality === 'partial' && (
                            <AlertTriangle size={12} aria-hidden />
                          )}
                          {option.quality === 'pitfall' && (
                            <XCircle size={12} aria-hidden />
                          )}
                          {showOptimalReference
                            ? 'Gold Standard Approach'
                            : qualityMeta.label}
                        </span>
                        <span className="tag">{option.approachTag}</span>
                      </div>
                    )}

                    <div
                      className="row"
                      style={{
                        alignItems: 'flex-start',
                        gap: 11,
                        width: '100%',
                      }}
                    >
                      <span
                        className="option-key"
                        style={
                          !isRevealed && isSelected
                            ? {
                                backgroundColor: 'var(--track-accent)',
                                borderColor: 'var(--track-accent)',
                                color: '#FFFFFF',
                              }
                            : undefined
                        }
                      >
                        {CHOICE_LETTERS[optIdx] ?? `${optIdx + 1}`}
                      </span>
                      <span
                        style={{
                          fontSize: 'var(--text-sm)',
                          fontWeight: 500,
                          lineHeight: 'var(--leading-normal)',
                          color: 'var(--ink-primary)',
                          flex: 1,
                        }}
                      >
                        {option.therapistAction}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Post-Decision Reveal: Client Response & Master Supervisor Note */}
            {committedOption && (
              <div ref={debriefRef} className="stack-sm anim-fade-up">
                {/* Verbatim Client Response Bubble */}
                <div className="stack-xs">
                  <div
                    className="row"
                    style={{
                      gap: 6,
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    <MessageSquareQuote size={14} aria-hidden />
                    <span className="eyebrow">Verbatim Client Response</span>
                  </div>
                  <blockquote className="case-client-reply">
                    {committedOption.clientResponse}
                  </blockquote>
                </div>

                {/* Master Supervisor Note */}
                <div className="supervisor-debrief">
                  <div
                    className="row-between"
                    style={{ flexWrap: 'wrap', gap: 6 }}
                  >
                    <div className="row" style={{ gap: 6 }}>
                      <GraduationCap
                        size={16}
                        style={{ color: 'var(--accent-ochre-ink)' }}
                        aria-hidden
                      />
                      <span
                        className="eyebrow"
                        style={{ color: 'var(--accent-ochre-ink)' }}
                      >
                        Master Supervisor Note
                      </span>
                    </div>
                    <span
                      className={`badge mono ${
                        committedOption.allianceDelta > 0
                          ? 'badge-success'
                          : committedOption.allianceDelta < 0
                            ? 'badge-danger'
                            : 'badge-neutral'
                      }`}
                    >
                      Alliance {formatDelta(committedOption.allianceDelta)}
                    </span>
                  </div>

                  <p
                    style={{
                      fontSize: 'var(--text-sm)',
                      lineHeight: 'var(--leading-relaxed)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {committedOption.supervisorNote}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Sticky Stage Footer */}
          <footer className="lesson-footer">
            {!committedOption ? (
              <button
                type="button"
                className="btn btn-primary btn-lg btn-block"
                disabled={!pendingOptionId}
                onClick={handleCommitChoice}
              >
                <span>Commit Clinical Decision</span>
                <Check size={18} strokeWidth={2.4} aria-hidden />
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary btn-lg btn-block"
                onClick={handleAdvanceStage}
              >
                <span>
                  {stageIndex + 1 < totalStages
                    ? `Advance to Stage ${stageIndex + 2}`
                    : 'View Expert Synthesis'}
                </span>
                <ArrowRight size={18} strokeWidth={2.3} aria-hidden />
              </button>
            )}
          </footer>
        </>
      )}

      {/* ====================================================================
          PHASE FINAL: EXPERT SYNTHESIS DEBRIEF
         ==================================================================== */}
      {phase === 'synthesis' && (
        <>
          <div className="exercise-stage" ref={stageScrollRef}>
            {/* Summary Ring & Headline */}
            <div
              className="stack-sm anim-pop-in"
              style={{ alignItems: 'center', textAlign: 'center', paddingTop: 6 }}
            >
              <div className="completion-ring">
                <div className="stack-xs" style={{ alignItems: 'center' }}>
                  <span className="completion-ring-value">
                    {allianceScore}/10
                  </span>
                  <span className="completion-ring-label">Alliance</span>
                </div>
              </div>

              <span className="eyebrow" style={{ color: 'var(--track-accent-ink)' }}>
                Expert Synthesis Debrief
              </span>
              <h1 className="h2">{synthesisHeadline}</h1>
              <p
                style={{
                  fontSize: 'var(--text-sm)',
                  color: 'var(--ink-secondary)',
                  maxWidth: 360,
                }}
              >
                {caseSim.title}
              </p>
            </div>

            {/* 3-Metric Summary Strip */}
            <div className="completion-stats">
              <div className="completion-stat">
                <span className="completion-stat-value">
                  {optimalCount}/{totalStages}
                </span>
                <span className="completion-stat-label">Optimal Moves</span>
              </div>
              <div className="completion-stat">
                <span className="completion-stat-value">
                  {precisionPercent}%
                </span>
                <span className="completion-stat-label">Precision</span>
              </div>
              <div className="completion-stat">
                <span
                  className="completion-stat-value"
                  style={{ color: 'var(--accent-ochre-ink)' }}
                >
                  +{earnedXp ?? caseSim.xpReward}
                </span>
                <span className="completion-stat-label">XP Earned</span>
              </div>
            </div>

            {/* Stage Decision Ledger */}
            {history.length > 0 && (
              <section className="card stack-sm" aria-label="Decision trajectory">
                <span className="eyebrow">Session Decision Trajectory</span>
                <div className="stack-xs" style={{ gap: 8 }}>
                  {history.map((rec, idx) => {
                    const meta = getQualityMeta(rec.quality);
                    return (
                      <div
                        key={rec.stageId}
                        className="row-between"
                        style={{
                          alignItems: 'flex-start',
                          gap: 10,
                          paddingBottom: idx < history.length - 1 ? 8 : 0,
                          borderBottom:
                            idx < history.length - 1
                              ? '1px solid var(--border-subtle)'
                              : 'none',
                        }}
                      >
                        <div className="stack-xs" style={{ gap: 2, minWidth: 0 }}>
                          <span
                            className="mono subtle-text"
                            style={{ fontWeight: 700 }}
                          >
                            Stage {idx + 1} · {rec.approachTag}
                          </span>
                          <span
                            style={{
                              fontSize: 'var(--text-xs)',
                              color: 'var(--ink-secondary)',
                            }}
                          >
                            {rec.stageLabel}
                          </span>
                        </div>
                        <span
                          className={meta.badgeClass}
                          style={{ flexShrink: 0 }}
                        >
                          {rec.quality === 'optimal'
                            ? 'Optimal'
                            : rec.quality === 'partial'
                              ? 'Partial'
                              : 'Pitfall'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Complete Clinical Formulation */}
            <section className="card stack-sm" aria-label="Clinical formulation">
              <div className="row" style={{ gap: 7 }}>
                <Award
                  size={16}
                  style={{ color: 'var(--track-accent)' }}
                  aria-hidden
                />
                <span className="eyebrow">Clinical Formulation</span>
              </div>
              <p
                style={{
                  fontSize: 'var(--text-sm)',
                  lineHeight: 'var(--leading-relaxed)',
                  color: 'var(--ink-primary)',
                }}
              >
                {caseSim.expertSynthesis.formulation}
              </p>
            </section>

            {/* Key Mechanisms */}
            <section className="card stack-sm" aria-label="Key clinical mechanisms">
              <span className="eyebrow">Key Mechanisms of Change</span>
              <ul className="concept-bullets">
                {caseSim.expertSynthesis.keyMechanisms.map((mech, idx) => (
                  <li
                    key={`mech-${idx}`}
                    style={{ fontSize: 'var(--text-sm)' }}
                  >
                    {mech}
                  </li>
                ))}
              </ul>
            </section>

            {/* Pitfalls Avoided */}
            <section className="card stack-sm" aria-label="Clinical pitfalls avoided">
              <div className="row" style={{ gap: 7 }}>
                <ShieldCheck
                  size={16}
                  style={{ color: 'var(--success)' }}
                  aria-hidden
                />
                <span className="eyebrow">Clinical Pitfalls to Guard Against</span>
              </div>
              <ul className="stack-sm">
                {caseSim.expertSynthesis.pitfallsAvoided.map((pitfall, idx) => (
                  <li
                    key={`pitfall-${idx}`}
                    className="row"
                    style={{
                      alignItems: 'flex-start',
                      gap: 9,
                      fontSize: 'var(--text-sm)',
                      lineHeight: 'var(--leading-normal)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <CheckCircle2
                      size={15}
                      style={{
                        color: 'var(--success)',
                        marginTop: 3,
                        flexShrink: 0,
                      }}
                      aria-hidden
                    />
                    <span>{pitfall}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Developmental Takeaway Pearl */}
            <aside className="pearl-callout" aria-label="Developmental takeaway">
              <span className="eyebrow">
                Developmental Takeaway · {AGE_BAND_LABELS[caseSim.ageBand]}
              </span>
              <p>{caseSim.expertSynthesis.developmentalTakeaway}</p>
            </aside>
          </div>

          <footer className="lesson-footer">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1.35fr',
                gap: 10,
              }}
            >
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleReplay}
              >
                <RotateCcw size={16} aria-hidden />
                <span>Replay Case</span>
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={onClose}
              >
                <span>Return to Lab</span>
                <ArrowRight size={16} strokeWidth={2.3} aria-hidden />
              </button>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
