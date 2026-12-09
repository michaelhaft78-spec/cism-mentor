import 'server-only';
import { createSupabaseAdminClient } from './supabase/admin';

/**
 * Limieten per gebruiker voor de routes die Gemini-tegoed kosten.
 * Het verbruik staat in de tabel api_usage. Die tabel kan de ingelogde gebruiker
 * (en dus ook iemand met een gestolen sessie) niet zelf wijzigen: alleen de server
 * schrijft erin met de service role key. Zo valt de limiet niet te omzeilen door
 * bijvoorbeeld de chatgeschiedenis te wissen.
 */
export const LIMITS = {
  chat: [
    { max: 60, windowMs: 60 * 60_000, label: '60 berichten per uur' },
    { max: 300, windowMs: 24 * 60 * 60_000, label: '300 berichten per dag' },
  ],
  briefing: [{ max: 3, windowMs: 24 * 60 * 60_000, label: '3 handmatige briefings per dag' }],
} as const;

export type LimitedAction = keyof typeof LIMITS;

/**
 * Controleert de limiet en registreert het gebruik als het binnen de limiet valt.
 * Geeft null terug als het mag, anders een Nederlandse melding voor de gebruiker.
 *
 * Bestaat de tabel nog niet (SQL nog niet gedraaid), dan laten we het verzoek door
 * en loggen we een fout: de app blijft werken, maar zonder deze bescherming.
 */
export async function checkRateLimit(userId: string, action: LimitedAction): Promise<string | null> {
  const admin = createSupabaseAdminClient();
  const longest = Math.max(...LIMITS[action].map((l) => l.windowMs));
  const since = new Date(Date.now() - longest).toISOString();

  const { data, error } = await admin
    .from('api_usage')
    .select('created_at')
    .eq('user_id', userId)
    .eq('action', action)
    .gte('created_at', since);
  if (error) {
    console.error(`Rate limit niet actief (api_usage ontbreekt? draai supabase/schema.sql): ${error.message}`);
    return null;
  }

  const now = Date.now();
  const times = (data ?? []).map((r) => Date.parse(r.created_at as string));
  for (const limit of LIMITS[action]) {
    const used = times.filter((t) => now - t < limit.windowMs).length;
    if (used >= limit.max) {
      return `Je hebt de limiet bereikt (${limit.label}). Dit beschermt je Gemini-tegoed. Probeer het later opnieuw; de Oefenvragen en Scenario's werken intussen gewoon.`;
    }
  }

  const { error: insertError } = await admin.from('api_usage').insert({ user_id: userId, action });
  if (insertError) console.error(`Gebruik registreren mislukt: ${insertError.message}`);
  return null;
}
