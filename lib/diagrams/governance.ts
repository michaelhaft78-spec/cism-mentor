import type { Diagram } from './types';

/** D1/D3: van bedrijfsstrategie naar procedure, met de nieuwe architectuuronderwerpen (outline 2026). */
export const GOVERNANCE_DIAGRAM: Diagram = {
  id: 'governance',
  domainLabel: 'D1 · D3',
  title: 'Van strategie naar procedure',
  summary: 'De governance-hiërarchie: wat stuurt wat, wie keurt goed en hoe vaak verandert het?',
  width: 920,
  height: 560,
  nodes: [
    { id: 'g1', x: 250, y: 0, w: 360, h: 80, tone: 'lvl1', title: 'Business strategie', body: 'Doelen van de organisatie', terms: ['Business Alignment', 'Information Security Governance'] },
    { id: 'g2', x: 250, y: 120, w: 360, h: 80, tone: 'lvl2', title: 'Information security strategie', body: 'Hoe security de businessdoelen ondersteunt', terms: ['Security Strategy'] },
    { id: 'g3', x: 250, y: 240, w: 360, h: 80, tone: 'lvl3', title: 'Policies', body: 'Wat en waarom. Goedgekeurd door senior management, wijzigt zelden', terms: ['Policy vs Standard vs Procedure vs Guideline'] },
    { id: 'g4', x: 250, y: 360, w: 360, h: 80, tone: 'lvl4', title: 'Standards', body: 'Verplichte, meetbare eisen, bv. wachtwoord minimaal 14 tekens', terms: ['Policy vs Standard vs Procedure vs Guideline'] },
    { id: 'g5', x: 250, y: 480, w: 360, h: 80, tone: 'lvl5', title: 'Procedures', body: 'Stap voor stap hoe. Eigenaar: de proceseigenaar; wijzigt vaak', terms: ['Policy vs Standard vs Procedure vs Guideline'] },
    { id: 'guide', x: 0, y: 360, w: 190, h: 80, tone: 'gray', dashed: true, title: 'Guidelines', body: 'Aanbevolen, niet verplicht', terms: ['Policy vs Standard vs Procedure vs Guideline'] },
    { id: 'arch', x: 670, y: 170, w: 250, h: 130, tone: 'green', title: 'Enterprise & security architecture', body: 'Nieuw in 2026. Blauwdruk die strategie vertaalt naar samenhangende bouwstenen', terms: ['Enterprise Architecture (EA)', 'Information Security Architecture'] },
  ],
  edges: [
    { from: 'g1', to: 'g2', fromSide: 'bottom', toSide: 'top' },
    { from: 'g2', to: 'g3', fromSide: 'bottom', toSide: 'top' },
    { from: 'g3', to: 'g4', fromSide: 'bottom', toSide: 'top' },
    { from: 'g4', to: 'g5', fromSide: 'bottom', toSide: 'top' },
    { from: 'g4', to: 'guide', fromSide: 'left', toSide: 'right', dashed: true },
    { from: 'g2', to: 'arch', fromSide: 'right', toSide: 'top', dashed: true, tone: 'green' },
    { from: 'arch', to: 'g4', fromSide: 'bottom', toSide: 'right', dashed: true, tone: 'green' },
  ],
  rule:
    'Werk van boven naar beneden. Nieuwe wet of eis? Eerst toetsen aan strategie en policy, niet direct een ' +
    'technische maatregel kiezen. Architectuur zorgt dat controls consistent zijn in plaats van los per project.',
};
