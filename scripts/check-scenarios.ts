/**
 * Kwaliteitscheck van de scenario's. Draai met: npm run check:scenarios
 * - unieke id's, 4 opties per stap, precies één ISACA-antwoord (3 punten)
 * - het ISACA-antwoord mag niet opvallend langer zijn dan de langste afleider (max 10%)
 */
import { SCENARIOS } from '../lib/scenarios';

const problems: string[] = [];
const ids = new Set<string>();
for (const s of SCENARIOS) {
  if (ids.has(s.id)) problems.push(`${s.id}: dubbel id`);
  ids.add(s.id);
  for (const st of s.steps) {
    const where = `${s.id}/${st.id}`;
    if (st.options.length !== 4) problems.push(`${where}: geen 4 opties`);
    const best = st.options.filter((o) => o.points === 3);
    if (best.length !== 1) problems.push(`${where}: ${best.length} opties met 3 punten (moet 1 zijn)`);
    const lens = st.options.map((o) => o.text.length);
    const bi = st.options.findIndex((o) => o.points === 3);
    const others = Math.max(...lens.filter((_, i) => i !== bi));
    if (lens[bi] > others * 1.1) problems.push(`${where}: ISACA-antwoord is ${Math.round((lens[bi] / others - 1) * 100)}% langer dan de langste afleider`);
    for (const o of st.options) if (o.points < 3 && !o.error_type) problems.push(`${where}: foute optie zonder error_type`);
  }
  console.log(`${s.id}: ${s.steps.length} beslismomenten`);
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('Scenario\'s in orde.');
