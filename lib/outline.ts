import type { CismState, DomainKey } from './types';

/**
 * Officiële subtopics van de CISM Exam Content Outline (vanaf 3 nov 2026), volgens Michaels dekkingsmatrix v0.4
 * (namen gecontroleerd tegen ISACA Perform). Dit is de leidende indeling: voortgang per onderwerp, zwakke plekken
 * en imports gebruiken deze namen.
 */
export interface Subtopic {
  id: string;
  domain: DomainKey;
  name: string;
  nl: string;
}

export const SUBTOPICS: Subtopic[] = [
  { id: "1A.1", domain: 'domain_1_governance', name: "Organizational Purpose and Culture", nl: "Organisatiecultuur" },
  { id: "1A.2", domain: 'domain_1_governance', name: "Legal, Regulatory, and Contractual Requirements", nl: "Wet-, regelgeving en contracteisen" },
  { id: "1A.3", domain: 'domain_1_governance', name: "Organizational Structures, Roles, and Responsibilities", nl: "Structuren, rollen en verantwoordelijkheden" },
  { id: "1B.1", domain: 'domain_1_governance', name: "Information Security Strategy Development", nl: "Strategie ontwikkelen" },
  { id: "1B.2", domain: 'domain_1_governance', name: "Information Governance Frameworks and Standards", nl: "Governance-raamwerken en normen" },
  { id: "1B.3", domain: 'domain_1_governance', name: "Strategic Planning (e.g., Budgets, Resources, Business Case)", nl: "Strategische planning, budget, business case" },
  { id: "1B.4", domain: 'domain_1_governance', name: "Enterprise Architecture", nl: "Enterprise architecture" },
  { id: "2A.1", domain: 'domain_2_risk_management', name: "Emerging Risk and Threat Landscape", nl: "Opkomende risico's en dreigingslandschap" },
  { id: "2A.2", domain: 'domain_2_risk_management', name: "Vulnerability and Control Deficiency Analysis", nl: "Kwetsbaarheden en tekortkomingen in controls" },
  { id: "2A.3", domain: 'domain_2_risk_management', name: "Risk Assessment and Analysis", nl: "Risicobeoordeling en -analyse" },
  { id: "2B.1", domain: 'domain_2_risk_management', name: "Risk Treatment / Risk Response Options", nl: "Risicobehandeling" },
  { id: "2B.2", domain: 'domain_2_risk_management', name: "Risk and Control Ownership", nl: "Risico- en control-eigenaarschap" },
  { id: "2B.3", domain: 'domain_2_risk_management', name: "Risk Monitoring and Reporting", nl: "Monitoren en rapporteren" },
  { id: "3A.1", domain: 'domain_3_security_program', name: "Information Security Program Resources (e.g., People, Process, Technologies)", nl: "Middelen: mensen, tools, technologie" },
  { id: "3A.2", domain: 'domain_3_security_program', name: "Information Asset Identification and Classification", nl: "Assets identificeren en classificeren" },
  { id: "3A.3", domain: 'domain_3_security_program', name: "Industry Standards and Frameworks for Information Security", nl: "Normen en raamwerken" },
  { id: "3A.4", domain: 'domain_3_security_program', name: "Information Security Policies, Standards, Procedures, and Guidelines", nl: "Beleid, procedures en richtlijnen" },
  { id: "3A.5", domain: 'domain_3_security_program', name: "Information Security Program Metrics Development", nl: "Programmametrics" },
  { id: "3A.6", domain: 'domain_3_security_program', name: "Information Security Architecture", nl: "Security-architectuur" },
  { id: "3B.1", domain: 'domain_3_security_program', name: "Information Security Control Design and Selection", nl: "Controls ontwerpen en kiezen" },
  { id: "3B.2", domain: 'domain_3_security_program', name: "Information Security Control Implementation and Integrations", nl: "Controls invoeren en integreren" },
  { id: "3B.3", domain: 'domain_3_security_program', name: "Information Security Control Testing and Evaluation", nl: "Controls testen en evalueren" },
  { id: "3B.4", domain: 'domain_3_security_program', name: "Information Security Awareness and Training", nl: "Awareness en training" },
  { id: "3B.5", domain: 'domain_3_security_program', name: "Management of External Services (e.g., Suppliers, Third Parties, Nth Parties)", nl: "Externe diensten en leveranciers" },
  { id: "3B.6", domain: 'domain_3_security_program', name: "Information Security Program Metrics, Communications, and Reporting", nl: "Communicatie en rapportage" },
  { id: "4A.1", domain: 'domain_4_incident_management', name: "Incident Response Plan", nl: "Incident response plan" },
  { id: "4A.2", domain: 'domain_4_incident_management', name: "Business Impact Analysis (BIA)", nl: "BIA" },
  { id: "4A.3", domain: 'domain_4_incident_management', name: "Business Continuity Plan (BCP)", nl: "BCP" },
  { id: "4A.4", domain: 'domain_4_incident_management', name: "Disaster Recovery Plan (DRP)", nl: "DRP" },
  { id: "4A.5", domain: 'domain_4_incident_management', name: "Incident Classification/Categorization", nl: "Incidentclassificatie" },
  { id: "4A.6", domain: 'domain_4_incident_management', name: "Incident Management Training, Testing, and Evaluation", nl: "Training, testen en evalueren" },
  { id: "4B.1", domain: 'domain_4_incident_management', name: "Incident Management Tools and Techniques", nl: "Tools en technieken" },
  { id: "4B.2", domain: 'domain_4_incident_management', name: "Incident Investigation and Evaluation", nl: "Onderzoek en evaluatie" },
  { id: "4B.3", domain: 'domain_4_incident_management', name: "Incident Containment Methods", nl: "Indammen" },
  { id: "4B.4", domain: 'domain_4_incident_management', name: "Incident Response Communications (e.g., Reporting, Notification, Escalation)", nl: "Communicatie, melding, escalatie" },
  { id: "4B.5", domain: 'domain_4_incident_management', name: "Incident Eradication and Recovery", nl: "Uitroeien en herstellen" },
  { id: "4B.6", domain: 'domain_4_incident_management', name: "Post-incident Review Practices", nl: "Post-incident review" },
];

/**
 * Koppeltabel: de fijnere topicnamen uit de eigen vragenbank en scenario's → officieel subtopic-ID.
 * Elke vraag in de bank moet hier (of via een officiële naam) op een subtopic uitkomen: check:questions bewaakt dat.
 */
export const TOPIC_TO_SUBTOPIC: Record<string, string> = {
  // D1
  'Organizational Culture': '1A.1',
  'Senior Management Commitment': '1A.1',
  'Legal & Regulatory': '1A.2',
  'Due Care vs Due Diligence': '1A.2',
  'Roles & Responsibilities': '1A.3',
  'Reporting Lines': '1A.3',
  'Steering Committee': '1A.3',
  'Information Security Manager Role': '1A.3',
  'Centralized vs Decentralized': '1A.3',
  'Data Ownership': '1A.3',
  'Accountability vs Responsibility': '1A.3',
  'Governance vs Management': '1A.3',
  'Information Asset Classification': '1A.3',
  'Security Strategy': '1B.1',
  'Business Alignment': '1B.1',
  'Gap Analysis': '1B.1',
  'Maturity Assessment': '1B.1',
  'Integration with ERM': '1B.1',
  'Security Metrics': '1B.1',
  'Governance Framework': '1B.2',
  'Security Policy vs Standards': '1B.2',
  'Policy Lifecycle': '1B.2',
  'Policy Exceptions': '1B.2',
  'Business Case': '1B.3',
  'Enterprise Architecture': '1B.4',
  // D2
  'Emerging Risk': '2A.1',
  'Threat Intelligence': '2A.1',
  'Threat vs Vulnerability': '2A.2',
  'Control Deficiency': '2A.2',
  'Control Effectiveness': '2A.2',
  'Risk Assessment': '2A.3',
  'Risk Scenarios': '2A.3',
  'Asset Valuation': '2A.3',
  'Inherent vs Residual Risk': '2A.3',
  'Qualitative vs Quantitative': '2A.3',
  'Quantitative Risk Analysis': '2A.3',
  'Business Impact Analysis': '2A.3',
  'Risk Treatment': '2B.1',
  'Risk Appetite vs Tolerance': '2B.1',
  'Risk Ownership': '2B.2',
  'Risk Monitoring': '2B.3',
  'Risk Register': '2B.3',
  'Risk Communication': '2B.3',
  KRI: '2B.3',
  // D3
  'Program Resources': '3A.1',
  'Program Roadmap': '3A.1',
  'Compliance vs Security': '3A.3',
  'Security Baselines': '3A.4',
  'Metrics & KPIs': '3A.5',
  'Security Architecture': '3A.6',
  'Defense in Depth': '3A.6',
  'Control Selection': '3B.1',
  'Control Types': '3B.1',
  'Data Protection': '3B.1',
  'Segregation of Duties': '3B.1',
  'Identity & Access Management': '3B.2',
  'Vulnerability Management': '3B.2',
  'Security in Change / Projects': '3B.2',
  'Control Testing': '3B.3',
  'Security Awareness': '3B.4',
  'Third-Party Risk': '3B.5',
  'Cloud Shared Responsibility': '3B.5',
  'Program Evaluation': '3B.6',
  // D4
  'Incident Response Plan': '4A.1',
  'Incident Response Phases': '4A.1',
  'Incident Response Team': '4A.1',
  Playbooks: '4A.1',
  'Maximum Tolerable Downtime': '4A.2',
  'BCP vs DRP': '4A.3',
  'Backup Strategy': '4A.4',
  'Recovery Sites': '4A.4',
  'Event vs Incident': '4A.5',
  'Incident Classification': '4A.5',
  'Incident Triage': '4A.5',
  'Plan Testing': '4A.6',
  'Detection & Monitoring': '4B.1',
  'Evidence Handling': '4B.2',
  'Root Cause Analysis': '4B.2',
  'Containment vs Eradication order': '4B.3',
  'Containment vs Eradication': '4B.3',
  'Ransomware Response': '4B.3',
  'Escalation & Communication': '4B.4',
  'Regulatory Notification': '4B.4',
  'Crisis Management': '4B.4',
  'Third-Party Incident': '4B.4',
  Recovery: '4B.5',
  'Post-Incident Review': '4B.6',
};

const BY_ID = new Map(SUBTOPICS.map((s) => [s.id, s]));
const BY_NAME = new Map(SUBTOPICS.map((s) => [s.name.toLowerCase(), s]));

/**
 * Officieel subtopic bij een topicnaam: een officiële naam zelf, of via de koppeltabel. Bij RTO/RPO hangt het af van
 * het domein (D2 risicoanalyse, D4 BIA in incident readiness).
 */
export function subtopicFor(topic: string, domain?: string): Subtopic | undefined {
  if (topic === 'BIA metrics (RTO/RPO)' || topic === 'BIA (RTO/RPO)')
    return BY_ID.get(domain === 'domain_2_risk_management' ? '2A.3' : '4A.2');
  return BY_NAME.get(topic.trim().toLowerCase()) ?? BY_ID.get(TOPIC_TO_SUBTOPIC[topic] ?? '');
}

/** De naam waaronder voortgang en zwakke plekken worden bijgehouden: officieel als het kan, anders het topic zelf. */
export const trackingTopic = (topic: string, domain?: string) => subtopicFor(topic, domain)?.name ?? topic;

/**
 * Zet oude topicnamen in een opgeslagen state om naar de officiële subtopics (zwakke/beheerste onderwerpen,
 * reeksen per onderwerp en de foutenanalyse). Onbekende namen, bijv. door de mentor bedacht, blijven staan.
 */
export function migrateTopics(state: CismState): CismState {
  const uniq = (xs: string[]) => [...new Set(xs)];
  const domains = { ...state.domains };
  for (const key of Object.keys(domains) as DomainKey[]) {
    const d = domains[key];
    const weak = uniq(d.weak_topics.map((t) => trackingTopic(t, key)));
    domains[key] = {
      ...d,
      weak_topics: weak,
      mastered_topics: uniq(d.mastered_topics.map((t) => trackingTopic(t, key))).filter((t) => !weak.includes(t)),
    };
  }
  const qp = state.quiz_progress;
  const streaks: Record<string, number> = {};
  for (const [t, n] of Object.entries(qp?.topic_streaks ?? {})) {
    const k = trackingTopic(t);
    streaks[k] = Math.max(streaks[k] ?? 0, n);
  }
  return {
    ...state,
    domains,
    quiz_progress: qp ? { ...qp, topic_streaks: streaks } : qp,
    mistake_log: state.mistake_log?.map((e) => ({ ...e, topic: trackingTopic(e.topic, e.domain) })),
  };
}
