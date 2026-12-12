import type { DomainKey, ErrorType } from '../types';

export type QuestionKeyword = 'FIRST' | 'BEST' | 'MOST' | 'PRIMARY';

/** Zwaarte: basis = begrip kennen, gemiddeld = toepassen, examen = ISACA-niveau met plausibele afleiders. */
export type QuestionLevel = 'basis' | 'gemiddeld' | 'examen';

export interface QuestionOption {
  text: string;
  /** Waarom deze optie (on)juist is. */
  why: string;
  /** Alleen bij foute opties: welk type denkfout dit antwoord meestal verraadt. */
  error_type?: ErrorType;
}

export interface Question {
  id: string;
  domain: DomainKey;
  level: QuestionLevel;
  topic: string;
  /** Officieel subtopic-ID uit de exam outline (bijv. 2A.3), zie lib/outline.ts. Wordt in index.ts ingevuld. */
  subtopic?: string;
  keyword: QuestionKeyword;
  question: string;
  options: QuestionOption[];
  correct: number;
}
