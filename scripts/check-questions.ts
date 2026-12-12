/**
 * Kwaliteitscheck van de vragenbank. Draai met: npm run check:questions
 * - unieke id's, 4 opties, precies één juiste
 * - het juiste antwoord mag niet opvallend langer zijn dan de langste afleider (max 10%),
 *   want dan raad je het antwoord op lengte in plaats van op ISACA-redenering.
 */
import { QUESTIONS } from '../lib/questions';
import { SUBTOPICS } from '../lib/outline';

const MAX_RATIO = 1.1;
const problems: string[] = [];
const ids = new Set<string>();
let longest = 0;

for (const q of QUESTIONS) {
  if (ids.has(q.id)) problems.push(`${q.id}: dubbel id`);
  ids.add(q.id);
  const sub = SUBTOPICS.find((st) => st.id === q.subtopic);
  if (!sub) problems.push(`${q.id}: topic "${q.topic}" hoort bij geen officieel subtopic (vul lib/outline.ts aan)`);
  else if (sub.domain !== q.domain) problems.push(`${q.id}: subtopic ${sub.id} hoort niet bij ${q.domain}`);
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
const perSub: Record<string, number> = {};
for (const q of QUESTIONS) perSub[q.subtopic ?? ""] = (perSub[q.subtopic ?? ""] ?? 0) + 1;
const empty = SUBTOPICS.filter((st) => !perSub[st.id]).map((st) => `${st.id} ${st.name}`);
console.log('Vragen per subtopic:', SUBTOPICS.map((st) => `${st.id}:${perSub[st.id] ?? 0}`).join(' '));
if (empty.length) console.log(`Subtopics zonder vragen: ${empty.join('; ')}`);
console.log(`Juiste antwoord is het langste: ${longest} (${Math.round((longest / QUESTIONS.length) * 100)}%, bij toeval ~25%)`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('OK');
