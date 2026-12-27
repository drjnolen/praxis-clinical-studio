import { actTrack } from './tracks/act';
import { psychopharmTrack } from './tracks/psychopharm';
import { holisticTrack } from './tracks/holistic';
import { ifsTrack } from './tracks/ifs';
import { cbtTrack } from './tracks/cbt';
import { dbtTrack } from './tracks/dbt';
import { familyTrack } from './tracks/family';
import { frontiersTrack } from './tracks/frontiers';
import type { ClinicalTrack, CaseSimulation, Lesson } from '../types/curriculum';

export const CLINICAL_TRACKS: ClinicalTrack[] = [
  actTrack,
  psychopharmTrack,
  holisticTrack,
  ifsTrack,
  cbtTrack,
  dbtTrack,
  familyTrack,
  frontiersTrack,
];

export const ALL_LESSONS: Lesson[] = CLINICAL_TRACKS.flatMap((t) => t.lessons);

export const ALL_CASES: CaseSimulation[] = CLINICAL_TRACKS.map((t) => t.caseSimulation);

export function getTrackById(trackId: string): ClinicalTrack | undefined {
  return CLINICAL_TRACKS.find((t) => t.id === trackId);
}

export { MEDICATIONS, PRESCRIBER_TEMPLATES } from './reference/medications';
export { HOLISTIC_DOMAINS } from './reference/holisticDomains';
