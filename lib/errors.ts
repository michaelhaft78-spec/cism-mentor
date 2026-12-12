import type { CismState, ErrorType } from './types';

/** Alle denkfouten behalve 'other', in vaste volgorde. Eén plek: vragenbank, scenario's, prompt en UI lezen hieruit. */
export const COUNTED_ERROR_TYPES = [
  'technical_reflex',
  'definition_knowledge',
  'misread_keyword',
  'wrong_sequence',
  'role_mandate',
  'tradeoff',
] as const satisfies readonly Exclude<ErrorType, 'other'>[];

export const ALL_ERROR_TYPES: readonly ErrorType[] = [...COUNTED_ERROR_TYPES, 'other'];

type Counter = Exclude<keyof CismState['error_analytics'], 'recent_blind_spots'>;
export const ERROR_COUNTER: Record<Exclude<ErrorType, 'other'>, Counter> = {
  technical_reflex: 'technical_reflex_errors',
  definition_knowledge: 'definition_knowledge_errors',
  misread_keyword: 'misread_keyword_errors',
  wrong_sequence: 'wrong_sequence_errors',
  role_mandate: 'role_mandate_errors',
  tradeoff: 'tradeoff_errors',
};

export const ERROR_LABEL: Record<ErrorType, string> = {
  technical_reflex: 'Technische reflex',
  definition_knowledge: 'Definitiekennis',
  misread_keyword: 'Sleutelwoord gemist',
  wrong_sequence: 'Verkeerde volgorde',
  role_mandate: 'Rol en mandaat',
  tradeoff: 'Afweging (kosten-baten)',
  other: 'Overig',
};

export const ERROR_HINT: Record<ErrorType, string> = {
  technical_reflex: 'Je koos een technische oplossing waar ISACA eerst governance, risico of proces wil zien.',
  definition_knowledge: 'Je kende de ISACA-definitie niet.',
  misread_keyword: 'Je las over FIRST / BEST / MOST / PRIMARY heen.',
  wrong_sequence: 'De stap is goed, maar te vroeg of te laat: eerst begrijpen en beoordelen, dan handelen.',
  role_mandate: 'Je legde het besluit of de verantwoordelijkheid bij de verkeerde rol (risk owner, bestuur, CISO).',
  tradeoff: 'Je woog kosten, baten of bedrijfsbelang niet goed af tegen het risico.',
  other: 'Een andere oorzaak.',
};

export const errorCount = (ea: CismState['error_analytics'], t: Exclude<ErrorType, 'other'>) => ea[ERROR_COUNTER[t]] ?? 0;
