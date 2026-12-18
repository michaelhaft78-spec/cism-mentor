import { getQuestion, type QuestionLevel } from './questions';
import { SCENARIOS } from './scenarios';
import { DOMAIN_KEYS, computeReadiness } from './state';
import type { CismState, DomainKey } from './types';

/**
 * Domeinscore en readiness op basis van bewijs, niet van een teller.
 *
 * Vroeger kreeg je +3 per goed en -1 per fout antwoord, tot 100. Iedereen die beter dan gokken scoort, loopt
 * daarmee vanzelf naar 100, herhaalde vragen telden opnieuw en een basisvraag telde even zwaar als een
 * examenvraag. Nu:
 * - telt alleen de EERSTE poging per vraag (en per scenariostap): een vraag die je herkent bewijst weinig;
 * - weegt een examenvraag 3x zo zwaar als een basisvraag (basis 0,5 / gemiddeld 1 / examen 1,5);
 * - is de score een voorzichtige schatting: score = gewogen goed / (gewogen aantal + 15). Met weinig gemaakte
 *   vragen blijft hij laag; pas na veel vragen nadert hij je echte percentage goed.
 * Antwoorden in de mentor-chat tellen niet mee: daar oordeelt het taalmodel zelf, en dat is te mild.
 */
export const LEVEL_WEIGHT: Record<QuestionLevel, number> = { basis: 0.5, gemiddeld: 1, examen: 1.5 };
const SCENARIO_STEP_WEIGHT = 1.5;
export const EVIDENCE_PRIOR = 15;

const phaseOf = (m: number) => (m <= 30 ? 'Fundament' : m <= 70 ? 'Toepassing & Context' : 'Examen-meesterschap');

/**
 * Eerste poging per vraag-id. Oude states hebben alleen de laatste uitkomst: een vraag die ooit fout ging
 * (staat in de foutenanalyse) telt dan als eerste poging fout.
 */
export function firstAttempts(state: CismState): Record<string, boolean> {
  const qp = state.quiz_progress;
  const first = { ...(qp?.first ?? {}) };
  const everWrong = new Set((state.mistake_log ?? []).map((m) => m.question));
  for (const [id, ok] of Object.entries(qp?.results ?? {})) {
    if (id in first) continue;
    const q = getQuestion(id);
    first[id] = ok && !(q && everWrong.has(q.question));
  }
  return first;
}

export interface DomainEvidence {
  /** Gewogen aantal en gewogen goed. */
  weight: number;
  correct: number;
  /** Ongewogen: aantal verschillende vragen en scenariostappen. */
  items: number;
}

export function domainEvidence(state: CismState): Record<DomainKey, DomainEvidence> {
  const ev = Object.fromEntries(DOMAIN_KEYS.map((k) => [k, { weight: 0, correct: 0, items: 0 }])) as Record<
    DomainKey,
    DomainEvidence
  >;
  for (const [id, ok] of Object.entries(firstAttempts(state))) {
    const q = getQuestion(id);
    if (!q) continue;
    const w = LEVEL_WEIGHT[q.level];
    ev[q.domain].weight += w;
    ev[q.domain].correct += ok ? w : 0;
    ev[q.domain].items += 1;
  }
  for (const s of SCENARIOS) {
    const r = state.scenario_progress?.[s.id];
    // Eerste poging; bij oude data zonder first_points alleen als er maar één poging was.
    const points = r?.first_points ?? (r?.attempts === 1 ? r.last_points : undefined);
    if (!points) continue;
    for (const step of s.steps) {
      if (!(step.id in points)) continue;
      ev[s.domain].weight += SCENARIO_STEP_WEIGHT;
      ev[s.domain].correct += points[step.id] === 3 ? SCENARIO_STEP_WEIGHT : 0;
      ev[s.domain].items += 1;
    }
  }
  return ev;
}

export const masteryFrom = (e: DomainEvidence) => Math.round((100 * e.correct) / (e.weight + EVIDENCE_PRIOR));

/** Zet domeinscores, fases en readiness op basis van het bewijs. Overschrijft wat de mentor-chat voorstelt. */
export function withEvidenceScores(state: CismState): CismState {
  const ev = domainEvidence(state);
  const domains = { ...state.domains };
  for (const key of DOMAIN_KEYS) {
    const m = masteryFrom(ev[key]);
    domains[key] = { ...domains[key], mastery_score: m, phase: phaseOf(m) };
  }
  return {
    ...state,
    domains,
    user_profile: { ...state.user_profile, overall_readiness_score: computeReadiness(domains) },
  };
}
