export type MedClass =
  | 'SSRI'
  | 'SNRI'
  | 'Stimulant'
  | 'Non-Stimulant ADHD'
  | 'Atypical Antipsychotic'
  | 'Mood Stabilizer'
  | 'Anxiolytic & Sleep';

export interface MedicationEntry {
  id: string;
  genericName: string;
  brandExamples: string[];
  medClass: MedClass;
  youthFdaContext: string;
  primaryTargets: string[];
  mechanismBrief: string;
  onsetTimeline: {
    early: string;     // Days 1-14
    therapeutic: string; // Weeks 3-8
    fullEffect: string;  // Weeks 8-12+
  };
  anticipatedImprovements: string[];
  commonSideEffects: string[];
  redFlagsUrgent: string[];
  therapyInteractionPearls: string[];
  developmentalNotes: {
    child: string;
    adolescent: string;
    youngAdult: string;
  };
  prescriberBridgeScript: string; // Example crisp update a non-prescribing psychologist can send
}

export interface PrescriberTemplate {
  id: string;
  title: string;
  scenario: string;
  whenToUse: string;
  templateText: string;
}

export interface HolisticDomain {
  id: string;
  domain: string;
  tagline: string;
  evidenceSummary: string;
  mechanism: string;
  screeningQuestions: string[];
  medicalRuleOuts: string[];
  highYieldInterventions: {
    child: string;
    adolescent: string;
    youngAdult: string;
  };
  clinicalSafeguards: string[]; // e.g., ED-safe framing, avoiding toxic wellness guilt
  keyCitation: string;
}
