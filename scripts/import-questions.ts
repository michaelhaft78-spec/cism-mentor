/**
 * Zet een CSV met eigen oefenvragen om naar een vragenbestand in lib/questions/.
 *
 *   npm run import:questions -- <pad/naar/vragen.csv> <naam>
 *
 * - CSV met puntkomma (Nederlandse Excel) of komma, UTF-8. Kolommen zoals in het template:
 *   domein;niveau;topic;keyword;vraag;juist;optie_A;uitleg_A;denkfout_A;... t/m D
 * - Elke rij wordt gecontroleerd. Rijen met fouten worden overgeslagen en gemeld; de rest komt in
 *   lib/questions/import-<naam>.ts. Daarna nog in lib/questions/index.ts opnemen en check:questions draaien.
 * - topic = een officiële subtopic-naam uit lib/outline.ts (zoals in de dekkingsmatrix), of een bestaande
 *   topicnaam uit de vragenbank. Het subtopic moet bij het domein van de rij horen.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { COUNTED_ERROR_TYPES } from '../lib/errors';
import { QUESTIONS } from '../lib/questions';
import { subtopicFor } from '../lib/outline';

const DOMAIN: Record<string, string> = {
  D1: 'domain_1_governance',
  D2: 'domain_2_risk_management',
  D3: 'domain_3_security_program',
  D4: 'domain_4_incident_management',
};
const LEVEL: Record<string, string> = { basis: 'B', gemiddeld: 'G', examen: 'E' };
const KEYWORDS = ['FIRST', 'BEST', 'MOST', 'PRIMARY'];
const MAX_RATIO = 1.1;


function parseCsv(text: string): string[][] {
  text = text.replace(/^﻿/, '');
  const firstLine = text.slice(0, text.indexOf('\n'));
  const sep = (firstLine.match(/;/g)?.length ?? 0) >= (firstLine.match(/,/g)?.length ?? 0) ? ';' : ',';
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') (cell += '"'), i++;
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === sep) row.push(cell), (cell = '');
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cell), (cell = '');
      if (row.some((c) => c.trim())) rows.push(row);
      row = [];
    } else cell += ch;
  }
  row.push(cell);
  if (row.some((c) => c.trim())) rows.push(row);
  return rows;
}

const [csvPath, name] = process.argv.slice(2);
if (!csvPath || !name || !/^[a-z0-9]+$/.test(name)) {
  console.error('Gebruik: npm run import:questions -- <bestand.csv> <naam, alleen a-z en 0-9>');
  process.exit(1);
}

const [header, ...data] = parseCsv(readFileSync(csvPath, 'utf8'));
const col = (r: string[], c: string) => (r[header.indexOf(c)] ?? '').trim();
const knownTopics = new Set(QUESTIONS.map((q) => q.topic));
const known = new Set(QUESTIONS.map((q) => q.question.trim().toLowerCase()));

const byDomain = new Map<string, string[]>();
const rejected: string[] = [];
const notes: string[] = [];
let ok = 0;

data.forEach((r, i) => {
  const line = i + 2; // rij 1 is de kop
  const errs: string[] = [];
  const domain = DOMAIN[col(r, 'domein').toUpperCase()];
  const level = LEVEL[col(r, 'niveau').toLowerCase()];
  const keyword = col(r, 'keyword').toUpperCase();
  const question = col(r, 'vraag');
  const correct = 'ABCD'.indexOf(col(r, 'juist').toUpperCase());
  const topic = col(r, 'topic');
  if (!domain) errs.push(`domein "${col(r, 'domein')}" (toegestaan: D1-D4)`);
  if (!level) errs.push(`niveau "${col(r, 'niveau')}" (toegestaan: basis, gemiddeld, examen)`);
  if (!KEYWORDS.includes(keyword)) errs.push(`keyword "${keyword}" (toegestaan: ${KEYWORDS.join(', ')})`);
  if (!question) errs.push('vraag is leeg');
  if (known.has(question.toLowerCase())) errs.push('vraag staat al in de vragenbank');
  if (col(r, 'juist').length !== 1 || correct < 0) errs.push(`juist "${col(r, 'juist')}" (toegestaan: A-D)`);
  const sub = subtopicFor(topic, domain);
  if (!topic) errs.push('topic is leeg');
  else if (!sub) errs.push(`topic "${topic}" is geen officieel subtopic (zie lib/outline.ts)`);
  else if (domain && sub.domain !== domain) errs.push(`subtopic ${sub.id} "${sub.name}" hoort niet bij ${col(r, 'domein')}`);
  else if (!knownTopics.has(topic) && sub.name !== topic) notes.push(`rij ${line}: topic "${topic}"`);

  const opts = [...'ABCD'].map((L, k) => {
    const text = col(r, `optie_${L}`);
    const why = col(r, `uitleg_${L}`);
    const err = col(r, `denkfout_${L}`).toLowerCase();
    if (!text || !why) errs.push(`optie ${L} of uitleg ${L} is leeg`);
    if (k === correct && err) errs.push(`juiste antwoord ${L} heeft een denkfout`);
    if (k !== correct && !(COUNTED_ERROR_TYPES as readonly string[]).includes(err))
      errs.push(`denkfout ${L} "${err}" (toegestaan: ${COUNTED_ERROR_TYPES.join(', ')})`);
    return { text, why, err };
  });
  if (correct >= 0 && opts.every((o) => o.text)) {
    const lens = opts.map((o) => o.text.length);
    const other = Math.max(...lens.filter((_, k) => k !== correct));
    if (lens[correct] > 12 && lens[correct] > other * MAX_RATIO)
      errs.push(`juiste antwoord is ${Math.round((lens[correct] / other - 1) * 100)}% langer dan de langste afleider (max 10%)`);
  }
  if (errs.length) return void rejected.push(`rij ${line}: ${errs.join('; ')}`);

  const j = (s: string) => JSON.stringify(s);
  const list = byDomain.get(domain) ?? [];
  list.push(
    `  [${list.length + 1}, '${level}', ${j(topic)}, '${keyword}', ${j(question)}, [\n` +
      opts.map((o, k) => `    [${j(o.text)}, ${j(o.why)}${k === correct ? '' : `, '${o.err}'`}],`).join('\n') +
      '\n  ]],',
  );
  byDomain.set(domain, list);
  ok++;
});

const CONST = `IMPORT_${name.toUpperCase()}`;
const parts = [...byDomain].map(
  ([d, rows]) => `  ...bank('${d}', 'd${d.slice(7, 8)}-${name}', [\n${rows.join('\n')}\n  ]),`,
);
const out = `// Geïmporteerd uit ${csvPath.split('/').pop()} met scripts/import-questions.ts. Niet met de hand bijwerken: opnieuw importeren.
import { bank } from './make';

export const ${CONST} = [
${parts.join('\n')}
];
`;
if (ok) writeFileSync(`lib/questions/import-${name}.ts`, out);
console.log(`${ok} vragen geïmporteerd${ok ? ` naar lib/questions/import-${name}.ts (${CONST})` : ''}, ${rejected.length} afgekeurd.`);
if (notes.length) console.log(notes.join('\n'));
if (rejected.length) console.log('Afgekeurd:\n' + rejected.join('\n'));
