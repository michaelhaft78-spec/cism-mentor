import type { Diagram } from './types';

/** D4: incident response als beslisboom. Wordt ook gebruikt door de fasebalk in het ransomware-scenario. */
export const IR_DIAGRAM: Diagram = {
  id: 'ir-first',
  domainLabel: 'D4',
  title: 'Incident response: wat doe je EERST?',
  summary: 'De vaste volgorde van de incident-levenscyclus, met escalatie ernaast en de BIA als stuur voor herstel.',
  width: 920,
  height: 860,
  nodes: [
    { id: 'start', x: 300, y: 0, w: 300, h: 56, shape: 'terminator', tone: 'gray', title: 'Melding of alert komt binnen' },
    { id: 'triage', x: 300, y: 100, w: 300, h: 84, tone: 'blue', title: '1. Triage & assess', body: 'Is het echt een incident? Impact en ernst bepalen volgens het IRP', terms: ['Incident Response Plan (IRP)', 'Fasen van incident response'] },
    { id: 'dec', x: 300, y: 228, w: 300, h: 120, shape: 'decision', tone: 'amber', title: 'Bevestigd incident?' },
    { id: 'nee', x: 0, y: 248, w: 240, h: 80, tone: 'gray', title: 'Geen incident', body: 'Loggen, monitoren, sluiten' },
    { id: 'esc', x: 660, y: 248, w: 260, h: 80, tone: 'red', title: 'Escalatie (parallel)', body: 'Senior management en risk owner informeren', terms: ['Escalation'] },
    { id: 'cont', x: 300, y: 392, w: 300, h: 84, tone: 'blue', title: '2. Containment', body: 'Schade beperken: isoleren, bewijs veiligstellen', terms: ['Containment', 'Chain of Custody'] },
    { id: 'erad', x: 300, y: 520, w: 300, h: 84, tone: 'blue', title: '3. Eradication', body: 'Oorzaak verwijderen: malware, lek, gekaapt account', terms: ['Eradication'] },
    { id: 'rec', x: 300, y: 648, w: 300, h: 84, tone: 'blue', title: '4. Recovery', body: 'Systemen terug in de volgorde van de BIA', terms: ['Recovery'] },
    { id: 'bia', x: 660, y: 648, w: 260, h: 84, tone: 'green', title: 'BIA bepaalt de volgorde', body: 'RTO: hoe snel weer draaien. RPO: hoeveel dataverlies maximaal', terms: ['BIA (Business Impact Analysis)', 'RTO (Recovery Time Objective)', 'RPO (Recovery Point Objective)'] },
    { id: 'pir', x: 300, y: 776, w: 300, h: 84, tone: 'blue', title: '5. Post-incident review', body: 'Lessons learned, IR-plan en controls bijwerken', terms: ['Post-Incident Review (Lessons Learned)'] },
    { id: 'prep', x: 0, y: 776, w: 240, h: 84, tone: 'green', title: 'Preparation', body: 'IR-plan, rollen en oefenen vóór het volgende incident', terms: ['Tabletop Exercise'] },
  ],
  edges: [
    { from: 'start', to: 'triage', fromSide: 'bottom', toSide: 'top' },
    { from: 'triage', to: 'dec', fromSide: 'bottom', toSide: 'top' },
    { from: 'dec', to: 'nee', fromSide: 'left', toSide: 'right', label: 'Nee' },
    { from: 'dec', to: 'esc', fromSide: 'right', toSide: 'left', dashed: true, tone: 'red' },
    { from: 'dec', to: 'cont', fromSide: 'bottom', toSide: 'top', label: 'Ja' },
    { from: 'cont', to: 'erad', fromSide: 'bottom', toSide: 'top' },
    { from: 'erad', to: 'rec', fromSide: 'bottom', toSide: 'top' },
    { from: 'bia', to: 'rec', fromSide: 'left', toSide: 'right', dashed: true, tone: 'green' },
    { from: 'rec', to: 'pir', fromSide: 'bottom', toSide: 'top' },
    { from: 'pir', to: 'prep', fromSide: 'left', toSide: 'right', dashed: true, tone: 'green' },
  ],
  rule:
    'Melding nog onzeker? Eerst verifiëren en de ernst bepalen. Incident bevestigd? Eerst containment. ' +
    'Nooit als eerste: de root cause zoeken, een rapport schrijven of de dader opsporen. Eradication komt vóór recovery.',
  phases: [
    { id: 'triage', label: 'Triage', nodes: ['triage', 'dec'] },
    { id: 'containment', label: 'Containment', nodes: ['cont'] },
    { id: 'eradication', label: 'Eradication', nodes: ['erad'] },
    { id: 'recovery', label: 'Recovery', nodes: ['rec', 'bia'] },
    { id: 'review', label: 'Post-incident review', nodes: ['pir', 'prep'] },
    { id: 'escalation', label: 'Escalatie en besluiten', nodes: ['esc'], parallel: true },
  ],
};
