/**
 * Kwaliteitscheck van de diagrammen. Draai met: npm run check:diagrams
 * - unieke id's, lijnen verwijzen naar bestaande blokken, blokken binnen de viewBox
 * - elk gekoppeld begrip bestaat in de Kennisbank
 * - scenario's verwijzen naar een bestaand diagram en bestaande fasen
 * - blokken overlappen niet
 */
import { DIAGRAMS, getDiagram } from '../lib/diagrams';
import { GLOSSARY } from '../lib/glossary';
import { SCENARIOS } from '../lib/scenarios';

const terms = new Set(GLOSSARY.map((t) => t.term));
const problems: string[] = [];
const ids = new Set<string>();
for (const d of DIAGRAMS) {
  if (ids.has(d.id)) problems.push(`${d.id}: dubbel id`);
  ids.add(d.id);
  const nodeIds = new Set<string>();
  for (const n of d.nodes) {
    if (nodeIds.has(n.id)) problems.push(`${d.id}/${n.id}: dubbel blok-id`);
    nodeIds.add(n.id);
    if (n.x < 0 || n.y < 0 || n.x + n.w > d.width || n.y + n.h > d.height) problems.push(`${d.id}/${n.id}: valt buiten de viewBox`);
    for (const t of n.terms ?? []) if (!terms.has(t)) problems.push(`${d.id}/${n.id}: begrip "${t}" staat niet in de Kennisbank`);
  }
  for (const a of d.nodes)
    for (const b of d.nodes)
      if (a.id < b.id && a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h)
        problems.push(`${d.id}: ${a.id} en ${b.id} overlappen`);
  for (const e of d.edges)
    if (!nodeIds.has(e.from) || !nodeIds.has(e.to)) problems.push(`${d.id}: lijn ${e.from} -> ${e.to} wijst naar onbekend blok`);
  for (const p of d.phases ?? [])
    for (const n of p.nodes) if (!nodeIds.has(n)) problems.push(`${d.id}: fase ${p.id} wijst naar onbekend blok ${n}`);
  console.log(`${d.id}: ${d.nodes.length} blokken, ${d.edges.length} lijnen`);
}
for (const s of SCENARIOS) {
  if (!s.diagram) continue;
  const d = getDiagram(s.diagram);
  if (!d) {
    problems.push(`${s.id}: diagram "${s.diagram}" bestaat niet`);
    continue;
  }
  const phases = new Set((d.phases ?? []).map((p) => p.id));
  for (const st of s.steps) {
    if (!st.phase) problems.push(`${s.id}/${st.id}: geen fase (scenario heeft wel een diagram)`);
    else if (!phases.has(st.phase)) problems.push(`${s.id}/${st.id}: fase "${st.phase}" bestaat niet in ${d.id}`);
  }
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('Diagrammen in orde.');
