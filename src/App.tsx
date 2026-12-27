import { useCallback, useEffect, useMemo, useState, type JSX } from 'react';
import {
  Award,
  BookOpen,
  BriefcaseMedical,
  Compass,
  Flame,
  Layers,
  Moon,
  Sun,
} from 'lucide-react';
import type { CaseSimulation, ClinicalTrack, Lesson } from './types/curriculum';
import {
  CLINICAL_TRACKS,
  HOLISTIC_DOMAINS,
  MEDICATIONS,
  PRESCRIBER_TEMPLATES,
} from './data/index';
import { useAppStore } from './state/useAppStore';
import {
  getActiveDisplayStreak,
  getDueCards,
  getLocalDateKey,
} from './engine/spacedRepetition';
import { PathView } from './components/PathView';
import { CaseLabView, CaseSimulator } from './components/CaseLabView';
import { LessonPlayer } from './components/LessonPlayer';
import { ReferenceView } from './components/ReferenceView';
import { ReviewView } from './components/ReviewView';

type NavTab = 'path' | 'cases' | 'reference' | 'review';

interface ActiveLessonState {
  lesson: Lesson;
  track: ClinicalTrack;
}

interface ActiveCaseState {
  caseSim: CaseSimulation;
  track: ClinicalTrack;
}

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt: () => Promise<void>;
}

const DEFAULT_TRACK_ID = 'act';

export function App(): JSX.Element {
  const {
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
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<NavTab>('path');
  const [selectedTrackId, setSelectedTrackId] = useState<string>(() => {
    const hasDefault = CLINICAL_TRACKS.some((t) => t.id === DEFAULT_TRACK_ID);
    return hasDefault ? DEFAULT_TRACK_ID : (CLINICAL_TRACKS[0]?.id ?? DEFAULT_TRACK_ID);
  });
  const [activeLesson, setActiveLesson] = useState<ActiveLessonState | null>(null);
  const [activeCase, setActiveCase] = useState<ActiveCaseState | null>(null);
  const [deferredInstallPrompt, setDeferredInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event): void => {
      event.preventDefault();
      setDeferredInstallPrompt(event as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = (): void => {
      setDeferredInstallPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallPwa = useCallback((): void => {
    if (!deferredInstallPrompt) {
      return;
    }
    void deferredInstallPrompt
      .prompt()
      .then(() => deferredInstallPrompt.userChoice)
      .then((choice) => {
        if (choice.outcome === 'accepted') {
          setDeferredInstallPrompt(null);
        }
      })
      .catch(() => {
        setDeferredInstallPrompt(null);
      });
  }, [deferredInstallPrompt]);

  const handleStartLesson = useCallback(
    (lesson: Lesson, track?: ClinicalTrack): void => {
      const resolvedTrack =
        track ??
        CLINICAL_TRACKS.find((item) => item.id === lesson.trackId) ??
        CLINICAL_TRACKS[0];
      if (!resolvedTrack) {
        return;
      }
      setActiveCase(null);
      setActiveLesson({ lesson, track: resolvedTrack });
    },
    []
  );

  const handleStartCase = useCallback(
    (caseSim: CaseSimulation, track?: ClinicalTrack): void => {
      const resolvedTrack =
        track ??
        CLINICAL_TRACKS.find((item) => item.id === caseSim.trackId) ??
        CLINICAL_TRACKS[0];
      if (!resolvedTrack) {
        return;
      }
      setActiveLesson(null);
      setActiveCase({ caseSim, track: resolvedTrack });
    },
    []
  );

  const handleRemoveBookmark = useCallback(
    (id: string): void => {
      const existing = state.bookmarks[id];
      if (!existing) {
        return;
      }
      toggleBookmark({
        id: existing.id,
        trackId: existing.trackId,
        title: existing.title,
        text: existing.text,
      });
    },
    [state.bookmarks, toggleBookmark]
  );

  const handleSelectTab = useCallback((tab: NavTab): void => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const dueCards = useMemo(() => getDueCards(state.reviewCards), [state.reviewCards]);
  const todayKey = getLocalDateKey();
  const displayStreak = getActiveDisplayStreak(
    state.lastActiveDate,
    state.streakDays,
    todayKey
  );
  const todayXp = state.todayDate === todayKey ? state.todayXp : 0;
  const dailyGoalPercent = Math.min(
    100,
    Math.round((todayXp / Math.max(1, state.dailyXpGoal)) * 100)
  );
  const isDailyGoalComplete = todayXp >= state.dailyXpGoal;

  const currentTrackAccent = useMemo(() => {
    const track = CLINICAL_TRACKS.find((item) => item.id === selectedTrackId);
    return track?.accent ?? 'sage';
  }, [selectedTrackId]);

  if (activeLesson) {
    return (
      <LessonPlayer
        lesson={activeLesson.lesson}
        trackTitle={activeLesson.track.shortTitle}
        trackAccent={activeLesson.track.accent}
        ageLens={state.ageLens}
        bookmarks={state.bookmarks}
        onToggleBookmark={toggleBookmark}
        onCompleteLesson={completeLesson}
        onClose={() => setActiveLesson(null)}
      />
    );
  }

  if (activeCase) {
    return (
      <CaseSimulator
        caseSim={activeCase.caseSim}
        track={activeCase.track}
        onCompleteCase={completeCase}
        onClose={() => setActiveCase(null)}
      />
    );
  }

  return (
    <div className="app-shell" data-accent={currentTrackAccent}>
      <header className="app-header">
        <div className="app-brand">
          <span className="app-brand-mark" aria-hidden="true">
            P
          </span>
          <span className="app-brand-title">Praxis</span>
        </div>

        <div className="app-header-actions">
          <span
            className="streak-pill"
            title={`${displayStreak}-day active clinical practice streak`}
            aria-label={`${displayStreak} day streak`}
          >
            <Flame size={14} aria-hidden="true" />
            <span>{displayStreak}d</span>
          </span>

          <span
            className="xp-pill"
            title={`${state.xp.toLocaleString()} total clinical mastery XP`}
            aria-label={`${state.xp} experience points`}
          >
            <Award size={14} aria-hidden="true" />
            <span>{state.xp.toLocaleString()}</span>
          </span>

          <button
            type="button"
            className="icon-btn"
            aria-label={
              state.theme === 'dark' ? 'Switch to warm light mode' : 'Switch to espresso dark mode'
            }
            onClick={toggleTheme}
          >
            {state.theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </div>
      </header>

      <main className="app-main">
        <section
          className={`daily-goal-bar${isDailyGoalComplete ? ' is-complete' : ''}`}
          aria-label="Daily clinical practice goal"
        >
          <div className="daily-goal-meta">
            <span>
              {isDailyGoalComplete ? 'Daily Clinical Goal Met' : 'Daily Clinical Goal'}
            </span>
            <span className="mono">
              {todayXp} / {state.dailyXpGoal} XP
            </span>
          </div>
          <div
            className="daily-goal-track"
            role="progressbar"
            aria-label="Daily XP progress"
            aria-valuemin={0}
            aria-valuemax={state.dailyXpGoal}
            aria-valuenow={Math.min(todayXp, state.dailyXpGoal)}
          >
            <div
              className="daily-goal-fill"
              style={{ width: `${dailyGoalPercent}%` }}
            />
          </div>
        </section>

        {activeTab === 'path' ? (
          <PathView
            tracks={CLINICAL_TRACKS}
            selectedTrackId={selectedTrackId}
            onSelectTrack={setSelectedTrackId}
            ageLens={state.ageLens}
            onChangeAgeLens={setAgeLens}
            completedLessons={state.completedLessons}
            completedCases={state.completedCases}
            onStartLesson={handleStartLesson}
            onStartCase={handleStartCase}
          />
        ) : null}

        {activeTab === 'cases' ? (
          <CaseLabView
            tracks={CLINICAL_TRACKS}
            ageLens={state.ageLens}
            onChangeAgeLens={setAgeLens}
            completedCases={state.completedCases}
            onStartCase={handleStartCase}
          />
        ) : null}

        {activeTab === 'reference' ? (
          <ReferenceView
            medications={MEDICATIONS}
            prescriberTemplates={PRESCRIBER_TEMPLATES}
            holisticDomains={HOLISTIC_DOMAINS}
            ageLens={state.ageLens}
          />
        ) : null}

        {activeTab === 'review' ? (
          <ReviewView
            tracks={CLINICAL_TRACKS}
            state={state}
            dueCards={dueCards}
            onRateCard={rateReviewCard}
            onRemoveBookmark={handleRemoveBookmark}
            onSetDailyGoal={setDailyXpGoal}
            onToggleTheme={toggleTheme}
            onExportJson={exportProgressJson}
            onImportJson={importProgressJson}
            onResetProgress={resetProgress}
            canInstallPwa={deferredInstallPrompt !== null}
            onInstallPwa={handleInstallPwa}
          />
        ) : null}
      </main>

      <nav className="bottom-nav" aria-label="Primary navigation">
        <div className="bottom-nav-list">
          <button
            type="button"
            className={`bottom-nav-item${activeTab === 'path' ? ' is-active' : ''}`}
            aria-current={activeTab === 'path' ? 'page' : undefined}
            onClick={() => handleSelectTab('path')}
          >
            <span className="bottom-nav-icon-wrap" aria-hidden="true">
              <Compass size={20} />
            </span>
            <span>Path</span>
          </button>

          <button
            type="button"
            className={`bottom-nav-item${activeTab === 'cases' ? ' is-active' : ''}`}
            aria-current={activeTab === 'cases' ? 'page' : undefined}
            onClick={() => handleSelectTab('cases')}
          >
            <span className="bottom-nav-icon-wrap" aria-hidden="true">
              <BriefcaseMedical size={20} />
            </span>
            <span>Cases</span>
          </button>

          <button
            type="button"
            className={`bottom-nav-item${activeTab === 'reference' ? ' is-active' : ''}`}
            aria-current={activeTab === 'reference' ? 'page' : undefined}
            onClick={() => handleSelectTab('reference')}
          >
            <span className="bottom-nav-icon-wrap" aria-hidden="true">
              <BookOpen size={20} />
            </span>
            <span>Reference</span>
          </button>

          <button
            type="button"
            className={`bottom-nav-item${activeTab === 'review' ? ' is-active' : ''}`}
            aria-current={activeTab === 'review' ? 'page' : undefined}
            onClick={() => handleSelectTab('review')}
          >
            <span className="bottom-nav-icon-wrap" aria-hidden="true">
              <Layers size={20} />
              {dueCards.length > 0 ? (
                <span className="bottom-nav-badge">
                  {dueCards.length > 99 ? '99+' : dueCards.length}
                </span>
              ) : null}
            </span>
            <span>Review</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;
