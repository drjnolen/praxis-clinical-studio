export type AgeBand = 'child' | 'adolescent' | 'young_adult';

export type TrackAccent =
  | 'sage'
  | 'ocean'
  | 'terracotta'
  | 'plum'
  | 'ochre'
  | 'slate'
  | 'moss'
  | 'indigo';

export interface DevelopmentalAdaptations {
  child: string;       // Ages 6-11 concrete / play / caregiver-integrated phrasing or adaptation
  adolescent: string;  // Ages 12-17 autonomy-respecting, non-patronizing teen framing
  young_adult: string; // Ages 18-26 identity, transitions, executive/relational autonomy
}

export interface ConceptExercise {
  id: string;
  type: 'concept';
  title: string;
  eyebrow: string;
  coreMechanism: string;
  clinicalBullets: string[];
  developmental: DevelopmentalAdaptations;
  evidenceCitation: string;
  clinicalPearl: string; // Saved to spaced-repetition deck on completion
}

export interface ChoiceOption {
  id: string;
  label: string;
  sublabel?: string;
  isCorrect: boolean;
  rationale: string;
}

export interface DialogueExercise {
  id: string;
  type: 'dialogue';
  ageBand: AgeBand;
  clientLabel: string; // e.g., "Maya, 15 — High-achieving varsity runner"
  sessionContext: string;
  clientQuote: string;
  prompt: string;
  options: ChoiceOption[]; // Exactly 4 nuanced options
  takeaway: string;
  reviewPrompt: string;    // Concise spaced-repetition question
  reviewAnswer: string;    // Concise spaced-repetition answer
}

export interface DifferentialExercise {
  id: string;
  type: 'differential';
  ageBand: AgeBand;
  vignetteTitle: string;
  presentation: string;
  keySignals: string[];
  prompt: string;
  options: ChoiceOption[]; // Exactly 4 nuanced options
  takeaway: string;
  reviewPrompt: string;
  reviewAnswer: string;
}

export interface SequenceStep {
  id: string;
  text: string;
  hint?: string;
}

export interface SequenceExercise {
  id: string;
  type: 'sequence';
  ageBand: AgeBand;
  title: string;
  scenario: string;
  instruction: string;
  /** Steps listed in the CORRECT clinical sequence order. UI shuffles them. */
  orderedSteps: SequenceStep[]; // 4 to 5 steps
  rationale: string;
  reviewPrompt: string;
  reviewAnswer: string;
}

export interface MatchPair {
  id: string;
  cue: string;      // Left column: presentation, signal, medication, or process
  target: string;   // Right column: mechanism, intervention, or clinical action
}

export interface MatchExercise {
  id: string;
  type: 'match';
  ageBand: AgeBand;
  title: string;
  instruction: string;
  pairs: MatchPair[]; // Exactly 4 pairs
  rationale: string;
  reviewPrompt: string;
  reviewAnswer: string;
}

export interface SpotterSegment {
  id: string;
  speaker: 'Therapist' | 'Client' | 'Parent' | 'Note';
  text: string;
  isError: boolean;
  explanation: string;
}

export interface SpotterExercise {
  id: string;
  type: 'spotter';
  ageBand: AgeBand;
  title: string;
  context: string;
  instruction: string;
  segments: SpotterSegment[]; // 4 segments, exactly 1 with isError: true
  correction: string;
  reviewPrompt: string;
  reviewAnswer: string;
}

export type Exercise =
  | ConceptExercise
  | DialogueExercise
  | DifferentialExercise
  | SequenceExercise
  | MatchExercise
  | SpotterExercise;

export interface Lesson {
  id: string;
  trackId: string;
  unitNumber: 1 | 2 | 3 | 4;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  xpReward: number;
  ageBands: AgeBand[];
  masteryLevel: 'Foundational Depth' | 'Core Execution' | 'Developmental Nuance' | 'Expert Synthesis';
  exercises: Exercise[]; // 5 to 6 varied exercises per lesson
}

export interface CaseDecisionOption {
  id: string;
  approachTag: string; // e.g., "Process-Based", "Premature Reassurance", "Collaborative Safety"
  therapistAction: string;
  quality: 'optimal' | 'partial' | 'pitfall';
  allianceDelta: number; // -2 to +2
  skillDelta: number;    // 0 to +2
  clientResponse: string;
  supervisorNote: string;
}

export interface CaseStage {
  id: string;
  stageLabel: string; // e.g., "Session 2 — Resistance Emerges"
  narrative: string;
  clinicalData?: string[]; // e.g., rating scales, med doses, sleep logs, quotes
  decisionPrompt: string;
  options: CaseDecisionOption[]; // 3 nuanced clinical choices
}

export interface CaseSimulation {
  id: string;
  trackId: string;
  title: string;
  clientProfile: string;
  ageBand: AgeBand;
  setting: string;
  presentingProblem: string;
  modalitiesIntegrated: string[];
  difficulty: 'Fellowship' | 'Master Clinician';
  xpReward: number;
  stages: CaseStage[]; // 4 progressive branching turns
  expertSynthesis: {
    formulation: string;
    keyMechanisms: string[];
    pitfallsAvoided: string[];
    developmentalTakeaway: string;
  };
}

export interface ClinicalTrack {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: 'Core Modality' | 'Biopsychosocial' | 'Systems & Development' | 'Clinical Frontiers';
  accent: TrackAccent;
  iconName: string; // Lucide icon key
  description: string;
  expertOutcome: string;
  lessons: Lesson[]; // 4 progressive units
  caseSimulation: CaseSimulation;
}
