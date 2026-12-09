import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { getOrCreateState, saveState } from '@/lib/user-state';
import { getScenario } from '@/lib/scenarios';
import { applyScenarioResult } from '@/lib/scenario';

/** Slaat een afgerond scenario op. De score wordt hier opnieuw berekend; de browser stuurt alleen de keuzes. */
export async function POST(req: Request) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Niet ingelogd' }, { status: 401 });

  const body = await req.json().catch(() => null);
  const scenario = typeof body?.scenarioId === 'string' ? getScenario(body.scenarioId) : undefined;
  const choices = body?.choices;
  const valid =
    scenario &&
    Array.isArray(choices) &&
    choices.length === scenario.steps.length &&
    choices.every((c: unknown, i: number) => Number.isInteger(c) && (c as number) >= 0 && (c as number) < scenario.steps[i].options.length);
  if (!valid) return NextResponse.json({ error: 'Ongeldig scenario of ongeldige keuzes' }, { status: 400 });

  try {
    const state = await getOrCreateState(supabase, user.id);
    const result = applyScenarioResult(state, scenario, choices);
    await saveState(supabase, user.id, result.state);
    return NextResponse.json(result);
  } catch (e) {
    console.error('/api/scenario/complete fout:', e);
    return NextResponse.json({ error: 'Opslaan mislukt' }, { status: 500 });
  }
}
