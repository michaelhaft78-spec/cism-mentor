import type { Diagram } from './types';

/** D2: appetite, tolerance en capacity, en de vier manieren om een risico te behandelen. */
export const RISK_DIAGRAM: Diagram = {
  id: 'risk-appetite',
  domainLabel: 'D2',
  title: 'Risk appetite, tolerance en capacity',
  summary: 'Wie bepaalt hoeveel risico mag, en wat doe je met een risico dat erboven zit?',
  width: 920,
  height: 700,
  nodes: [
    { id: 'app', x: 0, y: 0, w: 280, h: 110, tone: 'green', title: 'Risk appetite', body: 'Hoeveel risico de organisatie bewust wil nemen. Vastgesteld door board en senior management', terms: ['Risk Appetite'] },
    { id: 'tol', x: 320, y: 0, w: 280, h: 110, tone: 'amber', title: 'Risk tolerance', body: 'Aanvaardbare afwijking rond de appetite, per doel of KPI. Daarboven: escaleren', terms: ['Risk Tolerance'] },
    { id: 'cap', x: 640, y: 0, w: 280, h: 110, tone: 'red', title: 'Risk capacity', body: 'Maximaal verlies dat de organisatie kan dragen. Objectieve grens, geen keuze', terms: ['Risk Capacity'] },
    { id: 'assess', x: 320, y: 170, w: 280, h: 80, tone: 'blue', title: 'Risico beoordeeld', body: 'Likelihood x impact, in business-termen', terms: ['Risk Assessment'] },
    { id: 'dec', x: 320, y: 290, w: 280, h: 120, shape: 'decision', tone: 'amber', title: 'Binnen risk appetite?' },
    { id: 'resid', x: 0, y: 310, w: 260, h: 80, tone: 'gray', title: 'Residual risk', body: 'Na behandeling opnieuw toetsen', terms: ['Inherent Risk vs Residual Risk'] },
    { id: 'acc', x: 660, y: 310, w: 260, h: 80, tone: 'green', title: 'Accept', body: 'Risk owner tekent af en blijft monitoren', terms: ['Risk Owner'] },
    { id: 'cba', x: 320, y: 450, w: 280, h: 90, tone: 'blue', title: 'Kies op kosten-baten', body: 'Een control kost minder dan de risicoreductie die hij oplevert', terms: ['Risk Treatment (4 opties)', 'Business Case'] },
    { id: 'o1', x: 0, y: 600, w: 215, h: 100, tone: 'blue', title: 'Mitigate', body: 'Controls die kans of impact verlagen', terms: ['Risk Treatment (4 opties)'] },
    { id: 'o2', x: 235, y: 600, w: 215, h: 100, tone: 'blue', title: 'Transfer', body: 'Verzekeren of uitbesteden; accountability blijft', terms: ['Risk Treatment (4 opties)', 'Third-Party Risk'] },
    { id: 'o3', x: 470, y: 600, w: 215, h: 100, tone: 'blue', title: 'Avoid', body: 'Stoppen met de activiteit als baten niet opwegen', terms: ['Risk Treatment (4 opties)'] },
    { id: 'o4', x: 705, y: 600, w: 215, h: 100, tone: 'blue', title: 'Accept (formeel)', body: 'Bewust besluit van de risk owner', terms: ['Risk Treatment (4 opties)', 'Risk Owner'] },
  ],
  edges: [
    { from: 'app', to: 'tol', fromSide: 'right', toSide: 'left', label: '≤' },
    { from: 'tol', to: 'cap', fromSide: 'right', toSide: 'left', label: '≤' },
    { from: 'assess', to: 'dec', fromSide: 'bottom', toSide: 'top' },
    { from: 'dec', to: 'acc', fromSide: 'right', toSide: 'left', label: 'Ja' },
    { from: 'resid', to: 'dec', fromSide: 'right', toSide: 'left', dashed: true },
    { from: 'dec', to: 'cba', fromSide: 'bottom', toSide: 'top', label: 'Nee' },
    { from: 'cba', to: 'o1', fromSide: 'bottom', toSide: 'top' },
    { from: 'cba', to: 'o2', fromSide: 'bottom', toSide: 'top' },
    { from: 'cba', to: 'o3', fromSide: 'bottom', toSide: 'top' },
    { from: 'cba', to: 'o4', fromSide: 'bottom', toSide: 'top' },
  ],
  rule:
    'De business risk owner beslist en accepteert, niet de security manager. Security adviseert, onderbouwt met ' +
    'kosten-baten en rapporteert. Transfer verschuift de financiële schade, nooit de accountability.',
};
