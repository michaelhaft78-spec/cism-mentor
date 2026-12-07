import { D4_RANSOMWARE } from './d4-ransomware';
import type { Scenario } from './types';

export type { Scenario, ScenarioOption, ScenarioSkill, ScenarioStep } from './types';

/** Alle scenario's. Een nieuw scenario: maak een bestand zoals d4-ransomware.ts en zet het hier in de lijst. */
export const SCENARIOS: Scenario[] = [D4_RANSOMWARE];

const BY_ID = new Map(SCENARIOS.map((s) => [s.id, s]));
export const getScenario = (id: string) => BY_ID.get(id);

/** Hoogst haalbare score: 3 punten per beslismoment. */
export const maxScore = (s: Scenario) => s.steps.length * 3;
