/**
 * Diagrammen als data: de app tekent ze zelf als SVG, dus ze zijn scherp op elk scherm en volgen
 * het licht/donker-thema. Een nieuw diagram: maak een bestand zoals ir.ts en zet het in index.ts.
 */
export type DiagramTone = 'blue' | 'green' | 'red' | 'amber' | 'gray' | 'lvl1' | 'lvl2' | 'lvl3' | 'lvl4' | 'lvl5';
export type Side = 'top' | 'bottom' | 'left' | 'right';

export interface DiagramNode {
  id: string;
  /** Positie en maat in de eenheden van de viewBox. */
  x: number;
  y: number;
  w: number;
  h: number;
  shape?: 'process' | 'decision' | 'terminator';
  tone: DiagramTone;
  title: string;
  body?: string;
  /** Kennisbank-begrippen (exacte `term` uit lib/glossary.ts) die bij dit blok horen. */
  terms?: string[];
  dashed?: boolean;
}

export interface DiagramEdge {
  from: string;
  to: string;
  fromSide: Side;
  toSide: Side;
  label?: string;
  dashed?: boolean;
  tone?: 'default' | 'red' | 'green';
}

/** Een fase die een scenario kan aanwijzen; `nodes` lichten op in het diagram. */
export interface DiagramPhase {
  id: string;
  label: string;
  nodes: string[];
  /** Loopt naast de hoofdvolgorde (bv. escalatie), niet als stap in de rij. */
  parallel?: boolean;
}

export interface Diagram {
  id: string;
  domainLabel: string;
  title: string;
  /** Eén zin: wat leer je van dit diagram? */
  summary: string;
  width: number;
  height: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  /** De examenregel die bij dit diagram hoort. */
  rule: string;
  phases?: DiagramPhase[];
}
