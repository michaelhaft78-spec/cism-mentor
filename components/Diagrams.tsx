'use client';
import { DIAGRAMS, termsOf } from '@/lib/diagrams';
import { DiagramView } from './Diagram';

interface Props {
  busy: boolean;
  onAsk: (text: string) => void;
  /** Opent een begrip in de Kennisbank. */
  onTerm: (term: string) => void;
}

/** Tabblad Diagrammen: de examenlogica in één plaatje per onderwerp. */
export default function Diagrams({ busy, onAsk, onTerm }: Props) {
  return (
    <div className="stack">
      <section className="card">
        <h2>Diagrammen</h2>
        <p className="card-sub">
          De denkvolgorde die ISACA wil zien, in één plaatje per onderwerp. Klik op een blok om het begrip in de
          Kennisbank te openen. Tip: teken een diagram uit je hoofd na en leg het daarna naast het origineel.
        </p>
        <nav className="badges" aria-label="Naar diagram">
          {DIAGRAMS.map((d) => (
            <a key={d.id} className="badge" href={`#dg-${d.id}`}>
              {d.domainLabel} · {d.title}
            </a>
          ))}
        </nav>
      </section>

      {DIAGRAMS.map((d) => (
        <section key={d.id} className="card" id={`dg-${d.id}`}>
          <div className="mistake-meta">
            <span className="pill">{d.domainLabel}</span>
          </div>
          <h2>{d.title}</h2>
          <p className="card-sub">{d.summary}</p>
          <DiagramView diagram={d} onTerm={onTerm} />
          <p className="exam-tip">
            <strong>Examenregel:</strong> {d.rule}
          </p>
          <div className="dg-terms">
            <span className="muted small">Begrippen in dit diagram:</span>
            {termsOf(d).map((t) => (
              <button key={t} className="badge" onClick={() => onTerm(t)}>
                {t}
              </button>
            ))}
          </div>
          <button
            className="ghost small-btn"
            disabled={busy}
            onClick={() =>
              onAsk(
                `Overhoor mij op het diagram "${d.title}". Stel één scenariovraag op ISACA-niveau waarin ik de volgorde ` +
                  `of de juiste beslisser moet kiezen, en laat mij mijn antwoord onderbouwen.`,
              )
            }
          >
            Overhoor mij op dit diagram
          </button>
        </section>
      ))}
    </div>
  );
}
