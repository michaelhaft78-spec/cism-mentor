'use client';
import { useId } from 'react';
import type { Diagram, DiagramNode } from '@/lib/diagrams';
import type { Side } from '@/lib/diagrams/types';

const PAD = 14;

function anchor(n: DiagramNode, side: Side): [number, number] {
  switch (side) {
    case 'top':
      return [n.x + n.w / 2, n.y];
    case 'bottom':
      return [n.x + n.w / 2, n.y + n.h];
    case 'left':
      return [n.x, n.y + n.h / 2];
    case 'right':
      return [n.x + n.w, n.y + n.h / 2];
  }
}

interface Props {
  diagram: Diagram;
  /** Blokken die oplichten; de rest wordt gedimd. */
  highlight?: string[];
  /** Klik op een blok met Kennisbank-begrippen. */
  onTerm?: (term: string) => void;
  /** Toegankelijke beschrijving, standaard de titel. */
  label?: string;
}

/** Tekent een diagram uit lib/diagrams als SVG. Kleuren komen uit het thema (licht/donker). */
export function DiagramView({ diagram, highlight, onTerm, label }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const byId = new Map(diagram.nodes.map((n) => [n.id, n]));
  const hl = new Set(highlight ?? []);
  const dimming = hl.size > 0;
  const vb = `${-PAD} ${-PAD} ${diagram.width + PAD * 2} ${diagram.height + PAD * 2}`;

  return (
    <>
    <p className="dg-hint muted small">Veeg opzij om het hele diagram te zien.</p>
    <div className="dg-wrap">
      <svg className="dg-svg" viewBox={vb} role="img" aria-label={label ?? diagram.title}>
        <defs>
          {(['default', 'red', 'green'] as const).map((t) => (
            <marker
              key={t}
              id={`${uid}-arrow-${t}`}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 z" className={`dg-arrow dg-edge-${t}`} />
            </marker>
          ))}
        </defs>

        {diagram.edges.map((e, i) => {
          const a = byId.get(e.from);
          const b = byId.get(e.to);
          if (!a || !b) return null;
          const [x1, y1] = anchor(a, e.fromSide);
          const [x2, y2] = anchor(b, e.toSide);
          const tone = e.tone ?? 'default';
          const dim = dimming && !(hl.has(e.from) && hl.has(e.to));
          const horizontal = Math.abs(y2 - y1) < 2;
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2;
          return (
            <g key={i} className={dim ? 'dg-dim' : undefined}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                className={`dg-edge dg-edge-${tone}`}
                strokeDasharray={e.dashed ? '7 6' : undefined}
                markerEnd={`url(#${uid}-arrow-${tone})`}
              />
              {e.label && (
                <text
                  x={horizontal ? mx : mx + 10}
                  y={horizontal ? my - 9 : my + 5}
                  textAnchor={horizontal ? 'middle' : 'start'}
                  className="dg-label"
                >
                  {e.label}
                </text>
              )}
            </g>
          );
        })}

        {diagram.nodes.map((n) => {
          const clickable = !!onTerm && !!n.terms?.length;
          const cls = [
            'dg-node',
            `dg-${n.tone}`,
            hl.has(n.id) ? 'dg-hl' : dimming ? 'dg-dim' : '',
            clickable ? 'dg-click' : '',
            n.dashed ? 'dg-dashed' : '',
          ]
            .filter(Boolean)
            .join(' ');
          const shape =
            n.shape === 'decision' ? (
              <polygon
                points={`${n.x + n.w / 2},${n.y} ${n.x + n.w},${n.y + n.h / 2} ${n.x + n.w / 2},${n.y + n.h} ${n.x},${n.y + n.h / 2}`}
              />
            ) : (
              <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={n.shape === 'terminator' ? n.h / 2 : 10} />
            );
          // Tekst in een ruit past alleen in het middelste deel.
          const inset = n.shape === 'decision' ? { x: n.w * 0.2, y: n.h * 0.18 } : { x: 0, y: 0 };
          const act = () => clickable && onTerm!(n.terms![0]);
          return (
            <g
              key={n.id}
              className={cls}
              onClick={clickable ? act : undefined}
              onKeyDown={clickable ? (ev) => (ev.key === 'Enter' || ev.key === ' ') && (ev.preventDefault(), act()) : undefined}
              role={clickable ? 'button' : undefined}
              tabIndex={clickable ? 0 : undefined}
              aria-label={clickable ? `${n.title}: open "${n.terms![0]}" in de Kennisbank` : undefined}
            >
              {clickable && <title>{`Open in de Kennisbank: ${n.terms!.join(', ')}`}</title>}
              {shape}
              <foreignObject x={n.x + inset.x} y={n.y + inset.y} width={n.w - inset.x * 2} height={n.h - inset.y * 2}>
                <div className="dg-text">
                  <span className="dg-title">{n.title}</span>
                  {n.body && <span className="dg-body">{n.body}</span>}
                </div>
              </foreignObject>
            </g>
          );
        })}
      </svg>
    </div>
    </>
  );
}

/**
 * Fasebalk voor scenario's: laat zien waar je in de levenscyclus zit.
 * `current` licht op, `visited` zijn fasen die je in eerdere beslismomenten al hebt gehad.
 */
export function PhaseTrack({ diagram, current, visited = [] }: { diagram: Diagram; current?: string; visited?: string[] }) {
  const phases = diagram.phases ?? [];
  const main = phases.filter((p) => !p.parallel);
  const side = phases.filter((p) => p.parallel);
  const cls = (id: string) => `phase ${id === current ? 'now' : visited.includes(id) ? 'done' : ''}`;
  return (
    <div className="phase-track" aria-label="Fasen van incident response">
      <ol className="phase-main">
        {main.map((p, i) => (
          <li key={p.id} className={cls(p.id)} aria-current={p.id === current ? 'step' : undefined}>
            <span className="phase-num">{i + 1}</span>
            {p.label}
          </li>
        ))}
      </ol>
      {side.map((p) => (
        <span key={p.id} className={`${cls(p.id)} phase-side`} aria-current={p.id === current ? 'step' : undefined}>
          parallel: {p.label}
        </span>
      ))}
    </div>
  );
}
