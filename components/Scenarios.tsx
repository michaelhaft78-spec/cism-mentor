'use client';
import { useState } from 'react';
import { SCENARIOS, maxScore, type Scenario, type ScenarioOption, type ScenarioSkill } from '@/lib/scenarios';
import type { ScenarioImage } from '@/lib/scenarios/types';
import type { CismState } from '@/lib/types';
import { ERROR_LABEL } from './MistakeAnalysis';
import { getDiagram } from '@/lib/diagrams';
import { DiagramView, PhaseTrack } from './Diagram';

const SHORT: Record<string, string> = {
  domain_1_governance: 'D1',
  domain_2_risk_management: 'D2',
  domain_3_security_program: 'D3',
  domain_4_incident_management: 'D4',
};
const KEYWORD_NL: Record<string, string> = { FIRST: 'EERSTE', BEST: 'BESTE', MOST: 'MEEST', PRIMARY: 'PRIMAIR' };
const LETTERS = ['A', 'B', 'C', 'D'];
const SKILL_LABEL: Record<ScenarioSkill, { label: string; sub: string }> = {
  first: { label: 'Volgorde (EERSTE)', sub: 'Wat komt echt eerst?' },
  business: { label: 'Business-blik', sub: 'Impact en prioriteit door de business' },
  role: { label: 'Rol van de ISM', sub: 'Adviseren, niet zelf beslissen' },
  lifecycle: { label: 'Incident-levenscyclus', sub: 'Eradication vóór recovery, en leren achteraf' },
  reflex: { label: 'Technische reflex', sub: 'Eerst denken als manager' },
};
const POINTS_LABEL: Record<number, string> = { 3: 'ISACA-antwoord', 1: 'Verdedigbaar, maar niet het beste', 0: 'Fout' };

type ShownOption = ScenarioOption & { orig: number };

function shuffle<T>(a: T[]): T[] {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

async function readJson(res: Response): Promise<any> {
  try {
    return JSON.parse(await res.text());
  } catch {
    return { error: `Onverwacht antwoord van de server (${res.status}).` };
  }
}

interface Props {
  state: CismState;
  onState: (s: CismState) => void;
  busy: boolean;
  onAsk: (text: string) => void;
}

export default function Scenarios({ state, onState, busy, onAsk }: Props) {
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [started, setStarted] = useState(false);
  const [order, setOrder] = useState<ShownOption[][]>([]);
  const [idx, setIdx] = useState(0);
  const [picks, setPicks] = useState<number[]>([]); // oorspronkelijke optie-index per stap
  const [saved, setSaved] = useState<{ counted: boolean } | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  function open(s: Scenario) {
    setScenario(s);
    setStarted(false);
    setOrder(s.steps.map((st) => shuffle(st.options.map((o, i) => ({ ...o, orig: i })))));
    setIdx(0);
    setPicks([]);
    setSaved(null);
    setSaveError(null);
    window.scrollTo({ top: 0 });
  }

  async function save(s: Scenario, choices: number[]) {
    try {
      const res = await fetch('/api/scenario/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenarioId: s.id, choices }),
      });
      const data = await readJson(res);
      if (!res.ok || data.error) throw new Error(data.error ?? 'Opslaan mislukt');
      onState(data.state);
      setSaved({ counted: data.counted });
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : 'Opslaan mislukt');
    }
  }

  function choose(orig: number) {
    if (!scenario || picks.length > idx) return;
    const next = [...picks, orig];
    setPicks(next);
    if (next.length === scenario.steps.length) save(scenario, next);
  }

  function nextStep() {
    setIdx((n) => n + 1);
    document.getElementById('scenario-top')?.scrollIntoView({ block: 'start' });
  }

  // ---------- Keuzelijst ----------
  if (!scenario) {
    return (
      <div className="stack">
        <section className="card">
          <h2>Scenario&apos;s</h2>
          <p className="card-sub">
            Jij bent de information security manager. Een incident ontvouwt zich stap voor stap en bij elk
            beslismoment kies je wat je doet. Daarna zie je wat er gebeurt en waarom ISACA het zo ziet. Werkt zonder
            Gemini.
          </p>
          <div className="scenario-list">
            {SCENARIOS.map((s) => {
              const r = state.scenario_progress?.[s.id];
              return (
                <article key={s.id} className="scenario-item">
                  <div className="mistake-meta">
                    <span className="pill">{SHORT[s.domain]}</span>
                    <span className="pill">{s.steps.length} beslismomenten</span>
                    {r && <span className="pill pill-best">beste score {r.best}%</span>}
                  </div>
                  <h3>{s.title}</h3>
                  <p className="muted">{s.summary}</p>
                  <button onClick={() => open(s)}>{r ? 'Opnieuw spelen' : 'Start scenario'}</button>
                  {r && (
                    <p className="muted small">
                      {r.attempts}× gespeeld, laatste keer {r.last}%. Alleen je eerste poging telt mee voor je
                      domeinscore.
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  const total = scenario.steps.length;
  const diagram = scenario.diagram ? getDiagram(scenario.diagram) : undefined;

  // ---------- Intro ----------
  if (!started) {
    return (
      <div className="stack" id="scenario-top">
        <section className="card scenario-card">
          <div className="card-head">
            <div className="mistake-meta">
              <span className="pill">{SHORT[scenario.domain]}</span>
              <span className="pill">{total} beslismomenten</span>
            </div>
            <button className="linklike" onClick={() => setScenario(null)}>
              Terug
            </button>
          </div>
          <h2>{scenario.title}</h2>
          <h3>Jouw rol</h3>
          <p>{scenario.role}</p>
          {scenario.image && <ScenarioPicture image={scenario.image} priority />}
          <div className="scenario-story">
            <span className="scenario-time">Start</span>
            <p>{scenario.intro}</p>
          </div>
          {diagram?.phases && (
            <>
              <h3>Het verloop</h3>
              <p className="muted small">Bij elk beslismoment zie je in welke fase van incident response je zit.</p>
              <PhaseTrack diagram={diagram} />
            </>
          )}
          <p className="exam-tip">
            Tip: lees bij elke vraag eerst het sleutelwoord (EERSTE, BESTE, MEEST, PRIMAIR). Vraag je steeds af: wat
            doet een manager hier, niet een technicus?
          </p>
          <button onClick={() => setStarted(true)}>Begin</button>
        </section>
      </div>
    );
  }

  // ---------- Einde ----------
  if (idx >= total) {
    const chosen = scenario.steps.map((s, i) => s.options[picks[i]]);
    const score = chosen.reduce((sum, o) => sum + o.points, 0);
    const pct = Math.round((score / maxScore(scenario)) * 100);
    const reflexCount = chosen.filter((o) => o.error_type === 'technical_reflex').length;
    const skills = (Object.keys(SKILL_LABEL) as ScenarioSkill[]).filter((k) => k !== 'reflex');
    const perSkill = skills
      .map((k) => {
        const idxs = scenario.steps.map((s, i) => (s.skill === k ? i : -1)).filter((i) => i >= 0);
        const got = idxs.reduce((sum, i) => sum + chosen[i].points, 0);
        return { k, got, max: idxs.length * 3 };
      })
      .filter((x) => x.max > 0);
    const blindSpots = blindSpotReport(scenario, chosen);
    const missed = scenario.steps.filter((_, i) => chosen[i].points < 3);
    const verdict =
      pct >= 85
        ? 'Examenniveau. Je denkt als een ISM.'
        : pct >= 65
          ? 'Op de goede weg, maar op het examen kosten de "bijna goed"-antwoorden je punten.'
          : 'Nog niet op examenniveau. De patronen hieronder zijn precies waar ISACA op test.';

    return (
      <div className="stack" id="scenario-top">
        <section className="card">
          <h2>Scenario afgerond: {scenario.title}</h2>
          <div className="scenario-score">
            <div className="quiz-result">
              <span className="quiz-stat">
                {score}/{maxScore(scenario)}
              </span>
              <span className="muted">punten ({pct}%)</span>
            </div>
            <p className={pct >= 85 ? 'right' : 'wrong'}>
              <strong>{verdict}</strong>
            </p>
          </div>
          {saveError && <p className="warn">Let op: niet opgeslagen ({saveError}).</p>}
          {saved && (
            <p className="muted small">
              {saved.counted
                ? 'Opgeslagen. Je D4-score, fouttellers en foutenanalyse zijn bijgewerkt.'
                : 'Opgeslagen als herhaling: je beste score is bijgewerkt, je domeinscore niet.'}
            </p>
          )}

          <h3>Jouw blind spots in dit scenario</h3>
          <ul className="scenario-checks">
            {blindSpots.map((b) => (
              <li key={b.label} className={b.ok ? 'ok-line' : 'bad-line'}>
                <span aria-hidden>{b.ok ? '✓' : '✗'}</span>
                <span>
                  <strong>{b.label}</strong> {b.detail}
                </span>
              </li>
            ))}
          </ul>

          <h3>Per denkpatroon</h3>
          <div className="skill-bars">
            {perSkill.map(({ k, got, max }) => (
              <div key={k} className="skill-row">
                <span>
                  <strong>{SKILL_LABEL[k].label}</strong> <span className="muted small">· {SKILL_LABEL[k].sub}</span>
                </span>
                <div className="track" title={`${got} van ${max} punten`}>
                  <div className="fill viz-s1" style={{ width: `${(got / max) * 100}%` }} />
                </div>
                <span className="score small">
                  {got}/{max}
                </span>
              </div>
            ))}
            <div className="skill-row">
              <span>
                <strong>{SKILL_LABEL.reflex.label}</strong> <span className="muted small">· {SKILL_LABEL.reflex.sub}</span>
              </span>
              <span className={reflexCount === 0 ? 'right' : 'wrong'}>
                {reflexCount === 0 ? 'Niet gekozen' : `${reflexCount}× gekozen`}
              </span>
            </div>
          </div>

          <h3>Terugblik per beslismoment</h3>
          <ol className="scenario-recap">
            {scenario.steps.map((s, i) => (
              <li key={s.id}>
                <div className="mistake-meta">
                  <span className="muted small">{s.time}</span>
                  <span className={`pill pill-points-${chosen[i].points}`}>{POINTS_LABEL[chosen[i].points]}</span>
                </div>
                <strong>{s.question}</strong>
                <span className="small">Jouw keuze: {chosen[i].text}</span>
                {chosen[i].points < 3 && (
                  <span className="small">
                    Beter: {s.options.find((o) => o.points === 3)?.text}
                  </span>
                )}
                <span className="lesson">{s.lesson}</span>
              </li>
            ))}
          </ol>

          {scenario.endImage && <ScenarioPicture image={scenario.endImage} />}
          <p className="exam-tip">{scenario.takeaway}</p>

          {diagram && (
            <details className="dg-details">
              <summary>Het hele verloop in één diagram</summary>
              <DiagramView diagram={diagram} />
              <p className="exam-tip">
                <strong>Examenregel:</strong> {diagram.rule}
              </p>
            </details>
          )}

          <div className="date-actions">
            <button onClick={() => open(scenario)}>Opnieuw spelen</button>
            {missed.length > 0 && (
              <button
                className="ghost"
                disabled={busy}
                onClick={() =>
                  onAsk(
                    `Ik heb het scenario "${scenario.title}" gespeeld en ${score}/${maxScore(scenario)} gehaald. ` +
                      `Hier ging het mis: ${missed.map((s) => `${s.topic} (${s.question})`).join('; ')}. ` +
                      'Train mij hierop in Modus 1, met één nieuwe scenariovraag per onderwerp.',
                  )
                }
              >
                Train mijn missers met de mentor
              </button>
            )}
            <button className="ghost" onClick={() => setScenario(null)}>
              Naar alle scenario&apos;s
            </button>
          </div>
        </section>
      </div>
    );
  }

  // ---------- Beslismoment ----------
  const step = scenario.steps[idx];
  const options = order[idx];
  const answered = picks.length > idx;
  const chosenOrig = answered ? picks[idx] : null;
  const chosen = chosenOrig !== null ? step.options[chosenOrig] : null;
  const phase = diagram?.phases?.find((p) => p.id === step.phase);
  return (
    <div className="stack" id="scenario-top">
      <section className="card scenario-card">
        <div className="card-head">
          <span className="muted">
            {scenario.title} · beslismoment {idx + 1} van {total}
          </span>
          <button className="linklike" onClick={() => setScenario(null)}>
            Stoppen
          </button>
        </div>
        <div className="scenario-steps" aria-hidden>
          {scenario.steps.map((s, i) => (
            <span
              key={s.id}
              className={
                i < picks.length ? `done pts-${step && scenario.steps[i].options[picks[i]].points}` : i === idx ? 'now' : ''
              }
            />
          ))}
        </div>
        {diagram?.phases && step.phase && (
          <PhaseTrack
            diagram={diagram}
            current={step.phase}
            visited={scenario.steps.slice(0, idx).map((st) => st.phase ?? '')}
          />
        )}
        {step.image && <ScenarioPicture key={step.id} image={step.image} priority />}
        <div className="scenario-story">
          <span className="scenario-time">{step.time}</span>
          <p>{step.situation}</p>
        </div>
        <div className="mistake-meta">
          <span className="pill">{step.topic}</span>
          <span className="pill pill-key">Sleutelwoord: {KEYWORD_NL[step.keyword]}</span>
        </div>
        <p className="quiz-q">{step.question}</p>
        <div className="quiz-options">
          {options.map((o, i) => {
            const cls = !answered
              ? ''
              : o.orig === chosenOrig
                ? `is-picked pts-${o.points}`
                : o.points === 3
                  ? 'is-right'
                  : 'is-other';
            return (
              <button key={o.orig} className={`quiz-option ${cls}`} disabled={answered} onClick={() => choose(o.orig)}>
                <span className="quiz-letter">{LETTERS[i]}</span>
                <span className="quiz-text">
                  {o.text}
                  {answered && (o.orig === chosenOrig || o.points === 3) && (
                    <span className="quiz-why">
                      {o.orig === chosenOrig && o.points < 3 && o.error_type && o.error_type !== 'other' && (
                        <span className={`pill pill-${o.error_type}`}>{ERROR_LABEL[o.error_type]}</span>
                      )}{' '}
                      {o.why}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
        {answered && chosen && (
          <div className="quiz-feedback">
            <strong className={chosen.points === 3 ? 'right' : 'wrong'}>
              {chosen.points === 3 ? 'Goed: +3 punten.' : chosen.points === 1 ? 'Bijna: +1 punt. Op het examen is dit fout.' : 'Fout: 0 punten.'}
            </strong>
            <div className="scenario-consequence">
              <span className="scenario-time">Wat er gebeurt</span>
              <p>{chosen.consequence}</p>
            </div>
            <p className="lesson">
              <strong>ISACA-principe:</strong> {step.lesson}
            </p>
            {diagram && phase && (
              <details className="dg-details">
                <summary>Bekijk deze stap in het diagram ({phase.label})</summary>
                <DiagramView
                  diagram={diagram}
                  highlight={phase.nodes}
                  label={`${diagram.title}, met ${phase.label} uitgelicht`}
                />
              </details>
            )}
            <button onClick={nextStep}>{idx + 1 < total ? 'Volgend beslismoment' : 'Bekijk je eindscore'}</button>
          </div>
        )}
      </section>
    </div>
  );
}

/**
 * Koppelt je keuzes aan de blind spots uit je mentorprofiel. Werkt per scenario op basis van
 * skill-labels en onderwerpen, zodat nieuwe scenario's automatisch meedoen.
 */
function ScenarioPicture({ image, priority }: { image: ScenarioImage; priority?: boolean }) {
  return (
    <img
      className="scenario-img"
      src={image.src}
      alt={image.alt}
      width={1600}
      height={900}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}

function blindSpotReport(s: Scenario, chosen: ScenarioOption[]) {
  const steps = s.steps.map((st, i) => ({ st, o: chosen[i] }));
  const out: { label: string; ok: boolean; detail: string }[] = [];

  const reflex = steps.filter(({ o }) => o.error_type === 'technical_reflex');
  out.push({
    label: 'Te snel een technische fix.',
    ok: reflex.length === 0,
    detail: reflex.length
      ? `Bij ${reflex.map(({ st }) => st.time).join(', ')} koos je voor techniek in plaats van proces of business.`
      : 'Je hebt geen enkele keer voor de technische reflex gekozen.',
  });

  const first = steps.filter(({ st }) => st.keyword === 'FIRST');
  if (first.length) {
    const miss = first.filter(({ o }) => o.points < 3);
    out.push({
      label: 'EERSTE-vragen.',
      ok: miss.length === 0,
      detail: miss.length
        ? `${first.length - miss.length} van ${first.length} goed. Gemist bij: ${miss.map(({ st }) => st.question).join(' / ')}`
        : `Alle ${first.length} EERSTE-vragen goed.`,
    });
  }

  const topics = Array.from(new Set(s.steps.map((st) => st.topic)));
  for (const t of topics) {
    const of = steps.filter(({ st }) => st.topic === t);
    const ok = of.every(({ o }) => o.points === 3);
    out.push({
      label: `${t}.`,
      ok,
      detail: ok ? 'Goed toegepast.' : 'Hier zat je nog niet op de ISACA-lijn; het staat nu bij je zwakke onderwerpen.',
    });
  }
  return out;
}
