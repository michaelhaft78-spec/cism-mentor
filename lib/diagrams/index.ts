import { GOVERNANCE_DIAGRAM } from './governance';
import { IR_DIAGRAM } from './ir';
import { RISK_DIAGRAM } from './risk';
import type { Diagram } from './types';

export type { Diagram, DiagramEdge, DiagramNode, DiagramPhase, DiagramTone } from './types';

/** Volgorde in het tabblad Diagrammen: eerst de zwakste domeinen. */
export const DIAGRAMS: Diagram[] = [IR_DIAGRAM, RISK_DIAGRAM, GOVERNANCE_DIAGRAM];

const BY_ID = new Map(DIAGRAMS.map((d) => [d.id, d]));
export const getDiagram = (id: string) => BY_ID.get(id);

/** Alle diagrammen (en de blokken daarin) waarin een Kennisbank-begrip voorkomt. */
export function diagramsForTerm(term: string): { diagram: Diagram; nodes: string[] }[] {
  return DIAGRAMS.map((d) => ({ diagram: d, nodes: d.nodes.filter((n) => n.terms?.includes(term)).map((n) => n.id) })).filter(
    (x) => x.nodes.length > 0,
  );
}

/** Unieke begrippen van een diagram, in volgorde van de blokken. */
export const termsOf = (d: Diagram) => Array.from(new Set(d.nodes.flatMap((n) => n.terms ?? [])));
