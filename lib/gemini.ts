import 'server-only';
import { GoogleGenAI, type GenerateContentParameters } from '@google/genai';

let client: GoogleGenAI | null = null;

/** Lazy client, zodat een build zonder GEMINI_API_KEY niet faalt. */
export function getGemini() {
  if (!process.env.GEMINI_API_KEY) throw new Error('GEMINI_API_KEY ontbreekt in de Vercel Environment Variables.');
  if (!client) client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  return client;
}

/**
 * Kiest automatisch een werkend model. Google faseert modellen regelmatig uit
 * (zo gaf gemini-2.5-flash een 404), dus we vragen de lijst met beschikbare
 * modellen op bij Google en nemen het nieuwste stabiele Flash-model.
 * Met GEMINI_MODEL in Vercel kun je een vast model afdwingen.
 */
let discovered: string[] | null = null;

const versionOf = (name: string) => {
  const m = name.match(/gemini-(\d+(?:\.\d+)?)/);
  return m ? parseFloat(m[1]) : 0;
};

async function discoverModels(): Promise<string[]> {
  if (discovered) return discovered;
  const names: string[] = [];
  try {
    const pager = await getGemini().models.list();
    for await (const m of pager) {
      const name = (m.name ?? '').replace(/^models\//, '');
      if (!name.startsWith('gemini-')) continue;
      if (m.supportedActions && !m.supportedActions.includes('generateContent')) continue;
      if (/image|tts|audio|live|embedding|robotics|computer-use|thinking-exp|learnlm|gemma/i.test(name)) continue;
      names.push(name);
    }
  } catch (e) {
    console.error('Modellen ophalen mislukt:', e);
  }
  // Voorkeur: flash boven pro (sneller/goedkoper), stabiel boven preview/exp, hogere versie eerst.
  // Flash-lite komt als reserve (ruimere gratis limiet) na de gewone flash-modellen.
  const score = (n: string) =>
    (/flash/.test(n) && !/lite/.test(n) ? 2000 : /lite/.test(n) ? 1000 : 0) +
    (/preview|exp/.test(n) ? 0 : 500) +
    versionOf(n);
  names.sort((a, b) => score(b) - score(a));
  discovered = names;
  return names;
}

/** Modellen waarvan de limiet op is, tijdelijk overslaan (tot het tijdstip in ms). */
const quotaBlockedUntil = new Map<string, number>();

async function candidateModels(): Promise<string[]> {
  const list = [process.env.GEMINI_MODEL, ...(await discoverModels()), 'gemini-flash-latest', 'gemini-flash-lite-latest'];
  const now = Date.now();
  const all = [...new Set(list.filter(Boolean))] as string[];
  const usable = all.filter((m) => (quotaBlockedUntil.get(m) ?? 0) < now);
  return (usable.length ? usable : all).slice(0, 8);
}

const isQuota = (e: unknown) => /429|quota|rate limit|RESOURCE_EXHAUSTED/i.test(String((e as Error)?.message ?? e));

const isModelUnavailable = (e: unknown) =>
  /404|not[ _]found|no longer available|is not supported|deprecated/i.test(String((e as Error)?.message ?? e));

const isOverloaded = (e: unknown) =>
  /503|UNAVAILABLE|high demand|overloaded|try again later/i.test(String((e as Error)?.message ?? e));

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * generateContent met terugval: bestaat een model niet (meer) of is het overbelast
 * (503), dan proberen we het (na een korte pauze) met het volgende model.
 */
export async function generateWithFallback(params: Omit<GenerateContentParameters, 'model'>) {
  let lastError: unknown;
  const models = await candidateModels();
  for (let i = 0; i < models.length; i++) {
    const model = models[i];
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await getGemini().models.generateContent({ ...params, model });
        if (discovered && discovered[0] !== model) discovered = [model, ...discovered.filter((n) => n !== model)];
        return res;
      } catch (e) {
        lastError = e;
        if (isOverloaded(e) && attempt === 0) {
          console.warn(`Gemini-model ${model} overbelast, nieuwe poging over 2 s.`);
          await sleep(2000);
          continue;
        }
        break;
      }
    }
    if (isQuota(lastError)) {
      // Limieten gelden per model: probeer het volgende en sla dit model 10 minuten over.
      quotaBlockedUntil.set(model, Date.now() + 10 * 60_000);
      console.warn(`Gemini-model ${model}: limiet bereikt, probeer volgende.`);
      continue;
    }
    if (!isModelUnavailable(lastError) && !isOverloaded(lastError)) break;
    console.warn(`Gemini-model ${model} werkt nu niet, probeer volgende.`);
  }
  throw lastError;
}

/** Vertaalt Gemini-fouten naar een begrijpelijke Nederlandse melding. */
export function describeGeminiError(e: unknown): string {
  const msg = String((e as Error)?.message ?? e);
  if (/GEMINI_API_KEY ontbreekt/.test(msg)) return msg;
  if (/api key not valid|API_KEY_INVALID|permission denied|403/i.test(msg))
    return 'De Gemini API-key is ongeldig. Controleer GEMINI_API_KEY in Vercel en doe een Redeploy.';
  if (/429|quota|rate limit|RESOURCE_EXHAUSTED/i.test(msg))
    return 'De gratis Gemini-limiet is bij alle modellen bereikt. Oefen intussen met de meerkeuzevragen in het tabblad Oefenvragen: die werken zonder Gemini.';
  if (isOverloaded(e))
    return 'Google Gemini is op dit moment overbelast (dat ligt niet aan jou of de app). Probeer het over een minuutje opnieuw.';
  // Ruwe foutdetails alleen in de serverlogs, niet in de browser.
  console.error('Gemini-fout:', msg);
  if (isModelUnavailable(e)) return 'Geen bruikbaar Gemini-model gevonden. Details staan in de Vercel-logs.';
  return 'Gemini gaf een onverwachte fout. Probeer het opnieuw; details staan in de Vercel-logs.';
}
