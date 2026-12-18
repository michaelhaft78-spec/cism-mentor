export type DomainKey =
  | 'domain_1_governance'
  | 'domain_2_risk_management'
  | 'domain_3_security_program'
  | 'domain_4_incident_management';

export interface DomainState {
  name: string;
  weight_percentage: number;
  mastery_score: number;
  phase: string;
  questions_attempted: number;
  questions_correct: number;
  weak_topics: string[];
  mastered_topics: string[];
}

export interface IntelLogEntry {
  date: string;
  topic: string;
  linked_domain: DomainKey | string;
  completed: boolean;
}

export interface CismState {
  user_profile: {
    target_exam_date: string;
    overall_readiness_score: number;
    current_focus_domain: DomainKey | string;
  };
  domains: Record<DomainKey, DomainState>;
  error_analytics: {
    technical_reflex_errors: number;
    definition_knowledge_errors: number;
    misread_keyword_errors: number;
    wrong_sequence_errors: number;
    role_mandate_errors: number;
    tradeoff_errors: number;
    recent_blind_spots: string[];
  };
  weekly_intel_log: IntelLogEntry[];
  /** Eén meetpunt per dag, voor de voortgangsgrafiek. Wordt niet naar het model gestuurd. */
  progress_history?: ProgressPoint[];
  /** Logboek van fout beantwoorde oefenvragen (foutenanalyse). Wordt niet naar het model gestuurd. */
  mistake_log?: MistakeEntry[];
  /** Voortgang in de meerkeuzevragen (offline vragenbank). Wordt niet naar het model gestuurd. */
  quiz_progress?: QuizProgress;
  /** Resultaten van de scenariosimulator per scenario-id. Wordt niet naar het model gestuurd. */
  scenario_progress?: Record<string, ScenarioResult>;
}

export interface ScenarioResult {
  /** Hoogste en laatste score als percentage (0-100). */
  best: number;
  last: number;
  attempts: number;
  /** Datum van de laatste poging (YYYY-MM-DD). */
  date: string;
  /** Per stap-id: punten bij de laatste poging (0, 1 of 3). */
  last_points: Record<string, number>;
  /** Per stap-id: punten bij de eerste poging. Telt mee voor de domeinscore. */
  first_points?: Record<string, number>;
}

export interface QuizProgress {
  /** Laatste uitkomst per vraag-id: true = goed. */
  results: Record<string, boolean>;
  /** Uitkomst van de EERSTE poging per vraag-id. Alleen die telt voor domeinscore en readiness. */
  first?: Record<string, boolean>;
  /** Aantal keer achter elkaar goed per onderwerp (3 = beheerst). */
  topic_streaks: Record<string, number>;
}

export type ErrorType =
  | 'technical_reflex'
  | 'definition_knowledge'
  | 'misread_keyword'
  | 'wrong_sequence'
  | 'role_mandate'
  | 'tradeoff'
  | 'other';

export interface MistakeEntry {
  date: string; // YYYY-MM-DD
  domain: DomainKey | string;
  topic: string;
  error_type: ErrorType;
  question: string; // korte samenvatting van de vraag
  your_answer?: string;
  correct_answer?: string;
  lesson: string; // de ISACA-les in één of twee zinnen
}

export interface ProgressPoint {
  date: string; // YYYY-MM-DD (Amsterdam)
  readiness: number;
  d1: number;
  d2: number;
  d3: number;
  d4: number;
}

export interface Briefing {
  id: string;
  week_label: string;
  briefing_markdown: string;
  sources: unknown;
  created_at: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
