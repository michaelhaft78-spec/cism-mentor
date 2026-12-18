'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { DOMAIN_KEYS } from '@/lib/state';
import type { Briefing, ChatMessage, CismState, DomainKey, ProgressPoint } from '@/lib/types';
import { ErrorBars, ReadinessTrend, TARGET } from './charts';
import ThemeToggle from './ThemeToggle';
import MistakeAnalysis from './MistakeAnalysis';
import KnowledgeBase from './KnowledgeBase';
import Practice from './Practice';
import MentorMessage, { hasOpenQuestion, summaryOf } from './MentorMessage';
import Scenarios from './Scenarios';
import Diagrams from './Diagrams';

interface Props {
  email: string;
  initialState: CismState;
  daysLeft: number | null;
  briefing: Briefing | null;
  initialMessages: ChatMessage[];
  fallbackHistory: ProgressPoint[];
}

/** Leest het antwoord veilig: Vercel geeft bij een time-out platte tekst i.p.v. JSON. */
async function readJson(res: Response): Promise<any> {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    if (res.status === 504 || /timeout|timed out|An error occurred/i.test(text))
      return { error: 'De mentor deed er te lang over (time-out). Probeer het opnieuw.' };
    return { error: `Onverwacht antwoord van de server (${res.status}).` };
  }
}

type Tab = 'overzicht' | 'oefenen' | 'scenarios' | 'diagrammen' | 'mentor' | 'fouten' | 'kennis';

const DOMAIN_SHORT: Record<string, string> = {
  domain_1_governance: 'D1',
  domain_2_risk_management: 'D2',
  domain_3_security_program: 'D3',
  domain_4_incident_management: 'D4',
};

export default function Dashboard({ email, initialState, daysLeft, briefing, initialMessages, fallbackHistory }: Props) {
  const router = useRouter();
  const [state, setState] = useState(initialState);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [intelBusy, setIntelBusy] = useState(false);
  const [tab, setTab] = useState<Tab>('overzicht');
  /** Zoekterm waarmee de Kennisbank opent (vanuit een diagram). */
  const [kbQuery, setKbQuery] = useState('');
  function openTerm(term: string) {
    setKbQuery(term);
    setTab('kennis');
    window.scrollTo({ top: 0 });
  }
  const [editDate, setEditDate] = useState(false);
  const [dateDraft, setDateDraft] = useState(initialState.user_profile.target_exam_date);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  /** Klik op een optie vult het antwoord in; de onderbouwing typ je zelf (zo oefen je de ISACA-redenering). */
  function pickAnswer(letter: string) {
    const text = `Mijn antwoord: ${letter}, omdat `;
    setInput(text);
    requestAnimationFrame(() => {
      const el = inputRef.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(text.length, text.length);
    });
  }

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, busy]);

  async function send(text: string) {
    const message = text.trim();
    if (!message || busy) return;
    setBusy(true);
    setNotice(null);
    setInput('');
    setMessages((m) => [...m, { role: 'user', content: message }]);
    setTab('mentor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      const data = await readJson(res);
      if (!res.ok) throw new Error(data.error || 'Onbekende fout');
      setMessages((m) => [...m, { role: 'model', content: data.reply }]);
      setState(data.state);
      if (data.stateWarning) setNotice(data.stateWarning);
    } catch (e) {
      setNotice(e instanceof Error ? e.message : 'Er ging iets mis.');
    } finally {
      setBusy(false);
    }
  }

  async function saveExamDate() {
    setNotice(null);
    try {
      const res = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target_exam_date: dateDraft }),
      });
      const data = await readJson(res);
      if (!res.ok) throw new Error(data.error || 'Opslaan mislukt');
      setState(data.state);
      setEditDate(false);
    } catch (e) {
      setNotice(e instanceof Error ? e.message : 'Opslaan mislukt.');
    }
  }

  async function newConversation() {
    if (busy) return;
    await fetch('/api/chat', { method: 'DELETE' });
    setMessages([]);
    setNotice(null);
  }

  async function generateBriefing() {
    setIntelBusy(true);
    setNotice(null);
    try {
      const res = await fetch('/api/weekly-intel', { method: 'POST' });
      const data = await readJson(res);
      if (!res.ok) throw new Error(data.error || 'Onbekende fout');
      router.refresh();
    } catch (e) {
      setNotice(e instanceof Error ? e.message : 'Briefing genereren mislukt.');
    } finally {
      setIntelBusy(false);
    }
  }

  const readiness = state.user_profile.overall_readiness_score;
  const ea = state.error_analytics;
  const focusKey = state.user_profile.current_focus_domain as DomainKey;
  const focus = state.domains[focusKey];
  const attempted = DOMAIN_KEYS.reduce((s, k) => s + state.domains[k].questions_attempted, 0);
  const correct = DOMAIN_KEYS.reduce((s, k) => s + state.domains[k].questions_correct, 0);
  const history = state.progress_history?.length ? state.progress_history : fallbackHistory;
  const days = daysUntil(state.user_profile.target_exam_date) ?? daysLeft;
  const lastModelIdx = messages.map((m) => m.role).lastIndexOf('model');
  const gains = gainsPerDomain(state);
  const topGain = DOMAIN_KEYS.reduce((a, b) => (gains[b] > gains[a] ? b : a), DOMAIN_KEYS[0]);
  const focusWeak = focus?.weak_topics?.[0];
  const examLabel = new Date(`${state.user_profile.target_exam_date}T00:00:00Z`).toLocaleDateString('nl-NL', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  });

  const tabs: [Tab, string, number?][] = [
    ['overzicht', 'Overzicht'],
    ['oefenen', 'Oefenvragen'],
    ['scenarios', "Scenario's"],
    ['diagrammen', 'Diagrammen'],
    ['mentor', 'Mentor'],
    ['fouten', 'Foutenanalyse', state.mistake_log?.length || undefined],
    ['kennis', 'Kennisbank'],
  ];

  return (
    <>
      {/* Vaste bovenbalk: merk, navigatie en instellingen op één plek */}
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22">
                <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" fill="currentColor" opacity="0.25" />
                <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>CISM Mentor</span>
          </div>
          <nav className="tabs" aria-label="Onderdelen">
            {tabs.map(([k, label, count]) => (
              <button
                key={k}
                className={`tab ${tab === k ? 'active' : ''}`}
                onClick={() => setTab(k)}
                aria-current={tab === k ? 'page' : undefined}
              >
                {label}
                {count ? <span className="tab-count">{count}</span> : null}
                {k === 'mentor' && busy ? <span className="tab-dot" aria-label="mentor is bezig" /> : null}
              </button>
            ))}
          </nav>
          <div className="topbar-actions">
            <ThemeToggle />
            <form action="/auth/signout" method="post">
              <button className="chip" type="submit" title={`Uitloggen (${email})`}>
                Uitloggen
              </button>
            </form>
          </div>
        </div>
      </header>

      {tab === 'overzicht' && (
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-main">
              <div className="gauge" style={{ ['--pct' as string]: `${readiness}` }}>
                <div className="gauge-inner">
                  <span className="gauge-num">{readiness}%</span>
                  <span className="gauge-label">readiness</span>
                </div>
              </div>
              <div className="hero-text">
                <p className="eyebrow">Van 0 naar 100</p>
                <h1>Jouw weg naar het CISM-examen</h1>
                <p className="hero-sub">
                  {readiness >= TARGET
                    ? 'Je zit op examenniveau. Blijf scherp met proefvragen op examenniveau.'
                    : `Nog ${TARGET - readiness} punten tot examenniveau (${TARGET}).`}
                </p>
                <p className="hero-sub" style={{ fontSize: '0.85em', opacity: 0.8 }}>
                  Gemeten aan je eerste poging per oefenvraag en scenariostap. Examenvragen tellen zwaarder, herhalingen
                  niet. Met weinig gemaakte vragen blijft de score voorzichtig.
                </p>
              </div>
            </div>

            <div className="tiles">
              <div className="tile">
                <span className="tile-label">
                  Examen
                  {!editDate && (
                    <button className="tile-edit" onClick={() => setEditDate(true)} title="Examendatum wijzigen">
                      wijzig
                    </button>
                  )}
                </span>
                {editDate ? (
                  <form
                    className="date-form"
                    onSubmit={(e) => {
                      e.preventDefault();
                      saveExamDate();
                    }}
                  >
                    <input
                      type="date"
                      value={dateDraft}
                      onChange={(e) => setDateDraft(e.target.value)}
                      required
                      aria-label="Examendatum"
                    />
                    <div className="date-actions">
                      <button type="submit" className="chip chip-solid">
                        Opslaan
                      </button>
                      <button
                        type="button"
                        className="chip"
                        onClick={() => {
                          setEditDate(false);
                          setDateDraft(state.user_profile.target_exam_date);
                        }}
                      >
                        Annuleer
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <span className="tile-value">
                      {days === null ? '—' : days > 0 ? `${days} dagen` : days === 0 ? 'Vandaag!' : 'Geweest'}
                    </span>
                    <span className="tile-sub">streefdatum {examLabel}</span>
                  </>
                )}
              </div>
              <div className="tile">
                <span className="tile-label">Geoefend</span>
                <span className="tile-value">{attempted} vragen</span>
                <span className="tile-sub">{attempted ? Math.round((correct / attempted) * 100) : 0}% goed</span>
              </div>
              <div className="tile">
                <span className="tile-label">Focus</span>
                <span className="tile-value">{DOMAIN_SHORT[focusKey] ?? '—'}</span>
                <span className="tile-sub">{focus?.name ?? state.user_profile.current_focus_domain}</span>
              </div>
              <div className="tile">
                <span className="tile-label">Technische reflex</span>
                <span className="tile-value">{ea.technical_reflex_errors}×</span>
                <span className="tile-sub">moet naar nul</span>
              </div>
            </div>
          </div>
        </section>
      )}

      <main className={`page ${tab === 'overzicht' ? 'page-overlap' : ''}`}>
        {notice && tab !== 'mentor' && <p className="warn">{notice}</p>}

        {tab === 'oefenen' && <Practice state={state} onState={setState} />}
        {tab === 'scenarios' && <Scenarios state={state} onState={setState} busy={busy} onAsk={send} />}
        {tab === 'fouten' && <MistakeAnalysis state={state} busy={busy} onPractice={send} />}
        {tab === 'diagrammen' && <Diagrams busy={busy} onAsk={send} onTerm={openTerm} />}
        {tab === 'kennis' && <KnowledgeBase key={kbQuery} initialQuery={kbQuery} busy={busy} onAsk={send} />}

        {tab === 'overzicht' && (
          <>
            {/* 1. Wat doe ik nu? + voortgang */}
            <div className="grid grid-viz">
              <section className="card next-step">
                <h2>Volgende stap</h2>
                <p className="card-sub">Waar je vandaag de meeste winst haalt.</p>
                <dl className="facts">
                  <div>
                    <dt>Meeste punten te winnen</dt>
                    <dd>
                      <strong>{DOMAIN_SHORT[topGain]}</strong> {state.domains[topGain].name}{' '}
                      <span className="gain">+{gains[topGain]}</span>
                    </dd>
                  </div>
                  <div>
                    <dt>Focus van je mentor</dt>
                    <dd>
                      <strong>{DOMAIN_SHORT[focusKey] ?? '—'}</strong> {focus?.name ?? '—'}
                      {focusWeak && <span className="muted"> · zwak: {focusWeak}</span>}
                    </dd>
                  </div>
                </dl>
                <div className="actions">
                  <button onClick={() => setTab('oefenen')}>Oefen 10 vragen</button>
                  {focusWeak && (
                    <button className="ghost" disabled={busy} onClick={() => send(`Train mij op ${focusWeak} in Modus 1`)}>
                      Train {focusWeak}
                    </button>
                  )}
                </div>
              </section>
              <section className="card">
                <h2>Readiness over tijd</h2>
                <p className="card-sub">Je gewogen score per dag, richting de examendatum.</p>
                <ReadinessTrend history={history} examDate={state.user_profile.target_exam_date} />
              </section>
            </div>

            {/* 2. Domeinen + mindset */}
            <div className="grid grid-main">
              <section className="card">
                <h2>De 4 CISM-domeinen</h2>
                <p className="card-sub">
                  Streep = examenniveau ({TARGET}). &quot;Te winnen&quot; = readiness-punten als het domein examenniveau
                  haalt (gewicht × wat je nog mist). Klik op een rood onderwerp om erop te trainen.
                </p>
                {DOMAIN_KEYS.map((key) => {
                  const d = state.domains[key];
                  const pct = d.questions_attempted ? Math.round((d.questions_correct / d.questions_attempted) * 100) : 0;
                  return (
                    <div key={key} className="domain">
                      <div className="domain-head">
                        <span>
                          <strong>{DOMAIN_SHORT[key]}</strong> {d.name}{' '}
                          <span className="muted small">· {d.weight_percentage}% van het examen</span>
                        </span>
                        <span className="score">
                          {d.mastery_score}
                          <span className="muted small">/100</span>
                        </span>
                      </div>
                      <div className="track" title={`${d.mastery_score} van 100, examenniveau ${TARGET}`}>
                        <div className="fill viz-s1" style={{ width: `${d.mastery_score}%` }} />
                        <span className="track-target" style={{ left: `${TARGET}%` }} />
                      </div>
                      <div className="domain-meta muted small">
                        <span>
                          {d.phase} · {d.questions_correct}/{d.questions_attempted} goed ({pct}%)
                        </span>
                        {gains[key] > 0 && (
                          <span className={key === topGain ? 'gain' : ''}>+{gains[key]} te winnen</span>
                        )}
                      </div>
                      <div className="badges">
                        {d.weak_topics.map((t) => (
                          <button
                            key={t}
                            className="badge weak"
                            disabled={busy}
                            title="Train mij hierop"
                            onClick={() => send(`Train mij op ${t} in Modus 1`)}
                          >
                            {t} →
                          </button>
                        ))}
                        {d.mastered_topics.map((t) => (
                          <span key={t} className="badge mastered">
                            ✓ {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </section>

              <section className="card">
                <h2>Mindset-meter</h2>
                <p className="card-sub">Welk type fout maak je? Technische-reflexfouten horen naar nul te gaan.</p>
                <ErrorBars state={state} />
                {ea.recent_blind_spots.length > 0 && (
                  <>
                    <h3>Blind spots</h3>
                    <ul className="blindspots">
                      {ea.recent_blind_spots.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </>
                )}
              </section>
            </div>

            {/* 3. Intel */}
            <section className="card">
              <div className="card-head">
                <div>
                  <h2>Wekelijkse intel</h2>
                  <p className="card-sub">Actueel securitynieuws, gekoppeld aan de CISM-domeinen.</p>
                </div>
                <button className="ghost" onClick={generateBriefing} disabled={intelBusy}>
                  {intelBusy ? 'Bezig (±1 min)…' : 'Genereer nu'}
                </button>
              </div>
              {briefing ? (
                <>
                  <p className="muted small">Week van {briefing.week_label}</p>
                  <div className="markdown briefing">
                    <ReactMarkdown>{briefing.briefing_markdown}</ReactMarkdown>
                  </div>
                  {Array.isArray(briefing.sources) && briefing.sources.length > 0 && (
                    <details className="sources">
                      <summary>Bronnen ({briefing.sources.length})</summary>
                      <ul>
                        {(briefing.sources as { title?: string; uri?: string }[]).map((s, i) => (
                          <li key={i}>
                            <a href={s.uri} target="_blank" rel="noreferrer">
                              {s.title || s.uri}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                  <button
                    disabled={busy}
                    onClick={() =>
                      send(
                        `Overhoor mij over het nieuws van deze week met 3 scenario-vragen op ISACA-niveau (één tegelijk). Dit is de briefing:\n\n${briefing.briefing_markdown}`,
                      )
                    }
                  >
                    Overhoor mij over het nieuws van deze week
                  </button>
                </>
              ) : (
                <p className="empty">
                  Nog geen briefing. Elke maandag om 07:00 komt er automatisch een nieuwe, of klik op &quot;Genereer
                  nu&quot;.
                </p>
              )}
            </section>
          </>
        )}

        {/* Mentor: eigen tabblad. Onderwerp-knoppen elders openen dit tabblad automatisch. */}
        {tab === 'mentor' && (
          <section className="card chat">
            <div className="card-head">
              <div>
                <h2>Mentor</h2>
                <p className="card-sub">Uitleg, scenario-vragen en feedback op ISACA-manier.</p>
              </div>
              <button className="ghost" onClick={newConversation} disabled={busy || messages.length === 0}>
                Nieuw gesprek
              </button>
            </div>
            <div className="messages">
              {messages.length === 0 && (
                <div className="chat-empty">
                  <p>Stel een vraag, of begin met een van deze:</p>
                  <div className="suggestions">
                    {[
                      'Geef me een scenario-vraag over mijn focusdomein',
                      'Leg Containment vs Eradication uit op ISACA-manier',
                      'Waar sta ik nu en wat moet ik deze week doen?',
                    ].map((s) => (
                      <button key={s} className="suggestion" onClick={() => send(s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((m, i) => {
                if (m.role === 'user') {
                  return (
                    <div key={i} className="msg user">
                      {m.content.length > 280 ? (
                        <details className="user-long">
                          <summary className="user-text">{m.content.slice(0, 160).trim()}…</summary>
                          <div className="user-text">{m.content}</div>
                        </details>
                      ) : (
                        <div className="user-text">{m.content}</div>
                      )}
                    </div>
                  );
                }
                if (i !== lastModelIdx) {
                  return (
                    <details key={i} className="msg model msg-compact">
                      <summary>{summaryOf(m.content)}</summary>
                      <MentorMessage content={m.content} />
                    </details>
                  );
                }
                const canAnswer = i === messages.length - 1 && !busy && hasOpenQuestion(m.content);
                return (
                  <div key={i} className="msg model">
                    <MentorMessage content={m.content} onAnswer={canAnswer ? pickAnswer : undefined} />
                  </div>
                );
              })}
              {!busy && lastModelIdx === messages.length - 1 && lastModelIdx >= 0 && (
                <div className="quick-actions" aria-label="Snelle vervolgacties">
                  {(hasOpenQuestion(messages[lastModelIdx].content)
                    ? ['Ik weet het niet, leg uit', 'Geef een hint']
                    : ['Volgende oefenvraag', 'Leg het simpeler uit', 'Geef een praktijkvoorbeeld']
                  ).map((q) => (
                    <button key={q} className="badge" onClick={() => send(q)}>
                      {q}
                    </button>
                  ))}
                </div>
              )}
              {busy && <div className="msg model muted">Mentor denkt na…</div>}
              <div ref={chatEndRef} />
            </div>
            {notice && <p className="warn">{notice}</p>}
            <form
              className="composer"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <textarea
                ref={inputRef}
                value={input}
                placeholder="Typ je antwoord of vraag…"
                aria-label="Bericht aan de mentor"
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                rows={3}
              />
              <div className="composer-foot">
                <span className="muted small">Enter = versturen · Shift+Enter = nieuwe regel</span>
                <button type="submit" disabled={busy || !input.trim()}>
                  Verstuur
                </button>
              </div>
            </form>
          </section>
        )}
      </main>
    </>
  );
}

/** Readiness-punten die je wint als een domein examenniveau haalt: gewicht × wat je nog mist. */
function gainsPerDomain(state: CismState): Record<DomainKey, number> {
  const out = {} as Record<DomainKey, number>;
  for (const k of DOMAIN_KEYS) {
    const d = state.domains[k];
    out[k] = Math.round(((d.weight_percentage * Math.max(0, TARGET - d.mastery_score)) / 100) * 10) / 10;
  }
  return out;
}

function daysUntil(dateStr: string): number | null {
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Amsterdam' }).format(new Date());
  const ms = Date.parse(`${dateStr}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`);
  return Number.isFinite(ms) ? Math.round(ms / 86_400_000) : null;
}
