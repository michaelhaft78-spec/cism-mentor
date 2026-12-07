/**
 * Kwaliteitscheck van de vragenbank. Draai met: npm run check:questions
 * - unieke id's, 4 opties, precies één juiste
 * - het juiste antwoord mag niet opvallend langer zijn dan de langste afleider (max 10%),
 *   want dan raad je het antwoord op lengte in plaats van op ISACA-redenering.
 */
import { QUESTIONS } from '../lib/questions';

const MAX_RATIO = 1.1;
const problems: string[] = [];
const ids = new Set<string>();
let longest = 0;

for (const q of QUESTIONS) {
  if (ids.has(q.id)) problems.push(`${q.id}: dubbel id`);
  ids.add(q.id);
  if (q.options.length !== 4) problems.push(`${q.id}: geen 4 opties`);
  const lens = q.options.map((o) => o.text.length);
  const others = Math.max(...lens.filter((_, i) => i !== q.correct));
  if (lens[q.correct] > others) longest++;
  // Korte antwoorden (bedragen, afkortingen) zeggen weinig met hun lengte.
  if (lens[q.correct] > 12 && lens[q.correct] > others * MAX_RATIO) {
    problems.push(`${q.id}: juiste antwoord is ${Math.round((lens[q.correct] / others - 1) * 100)}% langer dan de langste afleider`);
  }
}

const perDomain: Record<string, number> = {};
for (const q of QUESTIONS) perDomain[q.domain] = (perDomain[q.domain] ?? 0) + 1;
console.log(`${QUESTIONS.length} vragen`, perDomain);
console.log(`Juiste antwoord is het langste: ${longest} (${Math.round((longest / QUESTIONS.length) * 100)}%, bij toeval ~25%)`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('OK');
