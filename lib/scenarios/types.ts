import type { DomainKey, ErrorType } from '../types';
import type { QuestionKeyword } from '../questions/types';

/**
 * Denkpatronen die het scenario meet. Ze sluiten aan op de blind spots uit het mentorprofiel,
 * zodat de eindscore zegt wélk patroon je nog hebt, niet alleen hoeveel punten.
 */
export type ScenarioSkill = 'first' | 'reflex' | 'business' | 'role' | 'lifecycle';

export interface ScenarioOption {
  text: string;
  /** 3 = het ISACA-antwoord, 1 = verdedigbaar maar niet het BESTE/EERSTE, 0 = fout. */
  points: 0 | 1 | 3;
  /** Waarom ISACA dit (niet) het beste antwoord vindt. */
  why: string;
  /** Wat er in het verhaal gebeurt na deze keuze. */
  consequence: string;
  /** Bij 0 of 1 punt: welk type denkfout deze keuze meestal verraadt. */
  error_type?: ErrorType;
}

export interface ScenarioStep {
  id: string;
  /** Klok in het verhaal, bv. "Maandag 07:40". */
  time: string;
  /** Wat er nu gebeurt. */
  situation: string;
  keyword: QuestionKeyword;
  question: string;
  options: ScenarioOption[];
  /** Onderwerp zoals in de vragenbank en het mentorprofiel (voor zwakke onderwerpen en foutenanalyse). */
  topic: string;
  /** Welk denkpatroon deze stap vooral toetst. */
  skill: ScenarioSkill;
  /** Het ISACA-principe in één of twee zinnen; komt in je foutenanalyse als je het mist. */
  lesson: string;
  /** Fase uit het diagram van het scenario (Diagram.phases[].id); licht op in de fasebalk en het diagram. */
  phase?: string;
}

export interface Scenario {
  id: string;
  domain: DomainKey;
  title: string;
  /** Eén regel voor de keuzelijst. */
  summary: string;
  /** Jouw rol en de organisatie. */
  role: string;
  /** Het startbeeld van het verhaal. */
  intro: string;
  steps: ScenarioStep[];
  /** Id van een diagram uit lib/diagrams dat bij dit scenario hoort (fasebalk + uitleg). */
  diagram?: string;
  /** Afsluitende boodschap: de rode draad van het scenario. */
  takeaway: string;
}
