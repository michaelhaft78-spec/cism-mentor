import type { Scenario } from './scenarios';
import { maxScore } from './scenarios';
import { computeReadiness, todayInAmsterdam, withTodaySnapshot } from './state';
import type { CismState, ErrorType, MistakeEntry } from './types';

const MAX_BLIND_SPOTS = 5;
const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));
const phaseOf = (m: number) => (m <= 30 ? 'Fundament' : m <= 70 ? 'Toepassing & Context' : 'Examen-meesterschap');
const COUNTER: Record<Exclude<ErrorType, 'other'>, 'technical_reflex_errors' | 'definition_knowledge_errors' | 'misread_keyword_errors'> = {
  technical_reflex: 'technical_reflex_errors',
  definition_knowledge: 'definition_knowledge_errors',
  misread_keyword: 'misread_keyword_errors',
};
/** Punten op je domeinscore per keuze (STATE PROTOCOL: goed +2..+5, fout -1..-2). */
const MASTERY_DELTA: Record<number, number> = { 3: 2, 1: 0, 0: -1 };

/**
 * Verwerkt een afgerond scenario. choices[i] = gekozen optie (oorspronkelijke index) bij stap i.
 * Alleen de EERSTE keer telt mee voor domeinscore, fouttellers en foutenanalyse: anders kun je punten
 * "farmen" door hetzelfde scenario te herhalen. Herhalingen werken alleen je beste en laatste score bij.
 */
export function applyScenarioResult(
  state: CismState,
  scenario: Scenario,
  choices: number[],
): { state: CismState; score: number; percent: number; counted: boolean } {
  const picked = scenario.steps.map((s, i) => s.options[choices[i]]);
  const score = picked.reduce((sum, o) => sum + o.points, 0);
  const percent = Math.round((score / maxScore(scenario)) * 100);
  const progress = state.scenario_progress ?? {};
  const prev = progress[scenario.id];
  const counted = !prev;

  const result = {
    best: Math.max(prev?.best ?? 0, percent),
    last: percent,
    attempts: (prev?.attempts ?? 0) + 1,
    date: todayInAmsterdam(),
    last_points: Object.fromEntries(scenario.steps.map((s, i) => [s.id, picked[i].points])),
  };
  let next: CismState = { ...state, scenario_progress: { ...progress, [scenario.id]: result } };
  if (!counted) return { state: next, score, percent, counted };

  const d = state.domains[scenario.domain];
  let weak = d.weak_topics.slice();
  let mastered = d.mastered_topics.slice();
  const ea = { ...state.error_analytics };
  const mistakes: MistakeEntry[] = [];
  let delta = 0;
  let good = 0;

  scenario.steps.forEach((step, i) => {
    const o = picked[i];
    delta += MASTERY_DELTA[o.points];
    if (o.points === 3) {
      good += 1;
      return;
    }
    // Ook een "verdedigbaar maar niet het beste" antwoord is op het examen gewoon fout.
    mastered = mastered.filter((t) => t !== step.topic);
    if (!weak.includes(step.topic)) weak.push(step.topic);
    const et = o.error_type ?? 'other';
    if (et !== 'other') ea[COUNTER[et]] += 1;
    ea.recent_blind_spots = [
      ...ea.recent_blind_spots.filter((s) => !s.startsWith(`${step.topic}:`)),
      `${step.topic}: ${o.why}`.slice(0, 160),
    ].slice(-MAX_BLIND_SPOTS);
    const best = step.options.find((x) => x.points === 3);
    mistakes.push({
      date: todayInAmsterdam(),
      domain: scenario.domain,
      topic: step.topic,
      error_type: et,
      question: `Scenario "${scenario.title}" (${step.time}): ${step.question}`,
      your_answer: o.text,
      correct_answer: best?.text,
      lesson: step.lesson,
    });
  });

  const mastery = clamp(d.mastery_score + delta);
  const domains = {
    ...state.domains,
    [scenario.domain]: {
      ...d,
      mastery_score: mastery,
      phase: phaseOf(mastery),
      questions_attempted: d.questions_attempted + scenario.steps.length,
      questions_correct: d.questions_correct + good,
      weak_topics: weak,
      mastered_topics: mastered,
    },
  };
  next = {
    ...next,
    domains,
    error_analytics: ea,
    mistake_log: [...(state.mistake_log ?? []), ...mistakes].slice(-300),
    user_profile: { ...state.user_profile, overall_readiness_score: computeReadiness(domains) },
  };
  return { state: withTodaySnapshot(next), score, percent, counted };
}
