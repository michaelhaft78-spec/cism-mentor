// Geïmporteerd uit vragen-michael.csv met scripts/import-questions.ts. Niet met de hand bijwerken: opnieuw importeren.
import { bank } from './make';

export const IMPORT_MICHAEL1 = [
  ...bank('domain_2_risk_management', 'd2-michael1', [
  [1, 'E', "Risk Assessment and Analysis", 'FIRST', "An organization is planning to adopt a new cloud-based HR system. What should the information security manager do FIRST?", [
    ["Review the provider's SOC 2 Type II report and certifications", "Nuttig bewijs, maar pas zinvol als je weet welke risico's en eisen er zijn.", 'wrong_sequence'],
    ["Negotiate a right-to-audit clause in the contract", "Een contracteis volgt uit de risicoanalyse; te vroeg.", 'wrong_sequence'],
    ["Identify the business requirements and the data involved", "Juist. Zonder te weten welke data en eisen het gaat, kun je risico en provider niet beoordelen."],
    ["Perform a penetration test of the system before go-live", "Een technische test zonder scope en toestemming van de provider; te vroeg en vaak niet toegestaan.", 'technical_reflex'],
  ]],
  [2, 'E', "Risk and Control Ownership", 'BEST', "A department head wants to accept a risk that exceeds the organization's risk appetite. What is the BEST course of action for the information security manager?", [
    ["Escalate the decision to the appropriate level of management", "Juist. Overschrijding van de appetite vraagt een besluit op het niveau dat daarvoor bevoegd is."],
    ["Accept the decision because the department head owns the risk", "De eigenaar beslist binnen zijn mandaat. Buiten de appetite is het mandaat overschreden.", 'role_mandate'],
    ["Implement additional controls without approval", "De CISO heeft dat mandaat niet, en het omzeilt de eigenaar.", 'technical_reflex'],
    ["Report the department head to internal audit", "Audit is geen escalatiekanaal voor risicobesluiten.", 'role_mandate'],
  ]],
  [3, 'E', "Risk Monitoring and Reporting", 'BEST', "Which of the following is the BEST key risk indicator for the risk of unauthorized access to patient records?", [
    ["Percentage of staff who completed privacy training this year", "Een KPI over een control (training), geen directe maat voor het risico.", 'definition_knowledge'],
    ["Number of privacy policies approved and published this year", "Meet output van beleid, niet risico.", 'definition_knowledge'],
    ["Total information security budget as a percentage of IT spend", "Een input, geen indicator van risico.", 'definition_knowledge'],
    ["Monthly access attempts to records without a care relationship", "Juist. Meet direct of het risico zich ontwikkelt, en heeft een duidelijke drempel mogelijk."],
  ]],
  [4, 'E', "Risk Assessment and Analysis", 'MOST', "Two risks have the same score of 10 on a 5x5 heat map: one with likelihood 2 and impact 5, the other with likelihood 5 and impact 2. What is the MOST appropriate conclusion?", [
    ["Both risks should be treated the same way because their scores are equal", "Dezelfde score betekent niet hetzelfde profiel; dit is de schijnprecisie van matrices.", 'tradeoff'],
    ["The scores alone are insufficient; the profiles must be compared against appetite", "Juist. Zeldzaam-maar-ernstig vraagt vaak een andere behandeling (bijvoorbeeld continuïteit of verzekering) dan vaak-maar-klein."],
    ["The high-likelihood risk should always be treated first, since it occurs more often", "Te absoluut; hangt af van de impact en de appetite.", 'tradeoff'],
    ["The heat map should be replaced by a fully quantitative analysis method", "Kan helpen, maar is niet de directe conclusie en niet altijd haalbaar.", 'tradeoff'],
  ]],
  [5, 'E', "Risk Treatment / Risk Response Options", 'BEST', "A control would cost more per year than the annual loss expectancy it reduces, but a regulation requires it. What is the BEST course of action?", [
    ["Accept the risk because the control is not cost-effective", "Wettelijke eisen kun je niet op kosten-baten wegstrepen.", 'tradeoff'],
    ["Transfer the financial risk to an insurer through a policy", "Een verzekering maakt je niet compliant.", 'tradeoff'],
    ["Ask internal audit to approve a formal exception to the rule", "Audit verleent geen uitzonderingen op wetgeving.", 'tradeoff'],
    ["Implement the control or an approved compliant equivalent", "Juist. Compliance is hier de doorslaggevende factor; zoek eventueel de goedkoopste conforme invulling."],
  ]],
  [6, 'E', "Vulnerability and Control Deficiency Analysis", 'BEST', "An internal audit finds that quarterly access reviews were documented but not actually performed. This is BEST described as:", [
    ["An operating effectiveness deficiency", "Juist. De control is goed ontworpen maar werkt in de praktijk niet."],
    ["A control design deficiency", "Het ontwerp (een kwartaalreview) is prima; het probleem zit in de uitvoering.", 'definition_knowledge'],
    ["A risk that was formally accepted", "Er is geen acceptatiebesluit.", 'definition_knowledge'],
    ["An example of a compensating control", "Er is geen vervangende maatregel.", 'definition_knowledge'],
  ]],
  [7, 'E', "Risk Treatment / Risk Response Options", 'MOST', "Which statement about cyber insurance is MOST accurate?", [
    ["It transfers accountability for the incident and its consequences to the insurer", "Accountability is niet over te dragen.", 'definition_knowledge'],
    ["It reduces the likelihood that a successful cyber incident will occur", "De kans verandert niet door een verzekering.", 'definition_knowledge'],
    ["It covers part of the financial loss; residual risk stays with the organization", "Juist. Een verzekering verschuift een deel van de financiële schade. De verantwoordelijkheid, de reputatieschade en het restrisico blijven bij de organisatie."],
    ["It makes other security controls for that scenario unnecessary", "Verzekeraars eisen juist vaak controls.", 'definition_knowledge'],
  ]],
  [8, 'E', "Emerging Risk and Threat Landscape", 'FIRST', "A new generative AI tool is being adopted by staff without approval. What should the information security manager do FIRST?", [
    ["Block all AI tools immediately to prevent further data leakage", "Kan nodig zijn bij acuut lek, maar zonder analyse remt het de business en gaat gebruik ondergronds.", 'technical_reflex'],
    ["Assess the risk, including the data entered and the business benefits", "Juist. Eerst begrijpen welke data erin gaat en wat het oplevert; dan kiezen."],
    ["Update the acceptable use policy to explicitly prohibit AI tools", "Volgt na de analyse.", 'wrong_sequence'],
    ["Report the users involved to HR for disciplinary follow-up", "Straffen lost het risico niet op en ondermijnt de meldcultuur.", 'wrong_sequence'],
  ]],
  [9, 'E', "Risk Monitoring and Reporting", 'PRIMARY', "What is the PRIMARY purpose of reporting risk to the board?", [
    ["To enable informed decisions about risk in relation to appetite", "Juist. Het bestuur moet kunnen beslissen of het risico binnen de risk appetite blijft en waar geld en aandacht naartoe moeten."],
    ["To show the workload and achievements of the security team", "Niet relevant voor het bestuur.", 'definition_knowledge'],
    ["To provide a complete list of all technical vulnerabilities", "Te gedetailleerd voor het bestuur.", 'definition_knowledge'],
    ["To comply with the requirements of internal and external audit", "Kan een bijeffect zijn, niet het primaire doel.", 'definition_knowledge'],
  ]],
  [10, 'E', "Risk and Control Ownership", 'MOST', "Who is the MOST appropriate risk owner for the risk of unavailability of the electronic client record system?", [
    ["The IT operations manager responsible for running the system", "Beheert de techniek (control owner), maar draagt niet de gevolgen voor de zorg.", 'role_mandate'],
    ["The CISO, who coordinates the security program", "Adviseert en coördineert, bezit het risico niet.", 'role_mandate'],
    ["The owner of the care process that depends on the system", "Juist. Wie de gevolgen draagt en budget/mandaat heeft, is risk owner."],
    ["The SaaS provider that hosts and maintains the application", "Een externe partij kan geen risico-eigenaar binnen jouw organisatie zijn.", 'role_mandate'],
  ]],
  [11, 'E', "Risk Assessment and Analysis", 'BEST', "Which approach BEST reduces bias when estimating likelihood for a risk with little historical data?", [
    ["Ask the most senior and experienced manager for an estimate", "Versterkt juist bias.", 'definition_knowledge'],
    ["Use a structured expert method such as Delphi with defined scales", "Juist. Anonieme, herhaalde schattingen met vaste schalen verminderen groepsdruk."],
    ["Use the published industry average without further adjustment", "Kan input zijn, maar negeert je eigen context.", 'definition_knowledge'],
    ["Assume the worst case to stay on the safe side", "Leidt tot overreactie en verkeerde prioriteiten.", 'definition_knowledge'],
  ]],
  [12, 'E', "Risk Treatment / Risk Response Options", 'BEST', "Implementing full disk encryption introduces the risk of losing encryption keys. This is BEST described as:", [
    ["Inherent risk", "Inherent risico is het oorspronkelijke risico vóór maatregelen.", 'definition_knowledge'],
    ["Residual risk", "Restrisico is wat overblijft van het oorspronkelijke risico.", 'definition_knowledge'],
    ["Risk transfer", "Er wordt niets overgedragen.", 'definition_knowledge'],
    ["Secondary risk", "Juist. Een nieuw risico dat door de maatregel zelf ontstaat."],
  ]],
  [13, 'E', "Emerging Risk and Threat Landscape", 'MOST', "A critical supplier uses a subcontractor for hosting. Which risk is MOST likely to be overlooked?", [
    ["Fourth-party risk at the subcontractor", "Juist. De vierde partij valt vaak buiten contract en monitoring."],
    ["The supplier's pricing risk", "Commercieel, niet het kern-securityrisico hier.", 'definition_knowledge'],
    ["The risk of internal staff turnover", "Niet gerelateerd aan deze keten.", 'definition_knowledge'],
    ["Physical security of your own office", "Niet gerelateerd.", 'definition_knowledge'],
  ]],
  [14, 'E', "Emerging Risk and Threat Landscape", 'PRIMARY', "What is the PRIMARY reason that \"harvest now, decrypt later\" is relevant for an organization today?", [
    ["Quantum computers can already break AES encryption in practice", "Onjuist; symmetrische encryptie wordt veel minder geraakt.", 'definition_knowledge'],
    ["Encrypted data stolen today may be decrypted in the future", "Juist. Data met een lange geheimhoudingsduur loopt nu al risico."],
    ["It mainly affects government and defense organizations", "Elke organisatie met langlevende gevoelige data is geraakt.", 'definition_knowledge'],
    ["It requires backups to be deleted after a shorter period", "Geen logisch verband.", 'definition_knowledge'],
  ]],
  [15, 'E', "Emerging Risk and Threat Landscape", 'FIRST', "What should an organization do FIRST to prepare for the transition to post-quantum cryptography?", [
    ["Replace all current encryption with post-quantum algorithms", "Te vroeg en onhaalbaar zonder overzicht.", 'technical_reflex'],
    ["Wait until practical quantum computers become available", "Dan is het te laat door de lange migratie en harvest-now-decrypt-later.", 'wrong_sequence'],
    ["Create an inventory of cryptographic use and sensitive data", "Juist. Je kunt alleen prioriteren wat je kent."],
    ["Increase the key length of all RSA certificates", "Helpt niet wezenlijk tegen een quantumaanval op RSA.", 'technical_reflex'],
  ]],
  [16, 'E', "Emerging Risk and Threat Landscape", 'FIRST', "Staff are entering customer data into a public generative AI tool. What should the information security manager do FIRST?", [
    ["Block access to all public AI websites at the web proxy", "Kan nodig zijn bij acute schade, maar zonder analyse leidt het tot shadow AI.", 'technical_reflex'],
    ["Assess the risk, including the data involved and business use", "Juist. Eerst begrijpen welke data en welk doel; daarna beleid en alternatief."],
    ["Discipline the employees who entered the customer data", "Lost het risico niet op en ondermijnt de meldcultuur.", 'wrong_sequence'],
    ["Purchase an enterprise AI license with data protection terms", "Een oplossing zonder analyse en zonder eisen.", 'technical_reflex'],
  ]],
  [17, 'E', "Risk and Control Ownership", 'MOST', "Who is the MOST appropriate party to be accountable for the risks of an AI application used in a business process?", [
    ["The data scientist who built it", "Uitvoerend, niet eigenaar van het businessrisico.", 'role_mandate'],
    ["The information security manager", "Adviseert en stelt kaders.", 'role_mandate'],
    ["The AI vendor", "Een externe partij kan niet accountable zijn binnen jouw organisatie.", 'role_mandate'],
    ["The business owner of the process", "Juist. Wie de gevolgen draagt en het mandaat heeft, is eigenaar."],
  ]],
  ]),
  ...bank('domain_4_incident_management', 'd4-michael1', [
  [1, 'E', "Incident Containment Methods", 'FIRST', "Ransomware is actively encrypting files on a file server. What should the information security manager ensure happens FIRST?", [
    ["A full risk assessment of the affected file server", "De gewoonte \"eerst risicoanalyse\" geldt hier niet: er is een lopend incident.", 'misread_keyword'],
    ["Updating the risk register with the new ransomware risk", "Later, na het incident.", 'misread_keyword'],
    ["Purchasing a new and more resilient backup solution", "Lost het lopende incident niet op.", 'misread_keyword'],
    ["Containment according to the incident response plan", "Juist. Bij acute schade gaat indammen voor; dit is de uitzondering op de vuistregel."],
  ]],
  ]),
  ...bank('domain_3_security_program', 'd3-michael1', [
  [1, 'E', "Information Security Control Design and Selection", 'BEST', "Which cryptographic technique BEST provides non-repudiation for an electronic contract?", [
    ["Symmetric encryption with AES", "Geeft vertrouwelijkheid; beide partijen hebben dezelfde sleutel, dus je kunt niet bewijzen wie het was.", 'technical_reflex'],
    ["A digital signature using the sender's private key", "Juist. Alleen de afzender heeft de privésleutel, dus hij kan niet ontkennen."],
    ["Hashing the contract with SHA-256", "Bewijst integriteit, maar niet wie het stuurde.", 'technical_reflex'],
    ["Encrypting the contract with the receiver's public key", "Geeft vertrouwelijkheid voor de ontvanger, geen bewijs van afzender.", 'technical_reflex'],
  ]],
  [2, 'E', "Information Security Control Design and Selection", 'MOST', "What is the MOST significant risk associated with an encryption solution for sensitive data?", [
    ["The choice of algorithm", "Moderne standaardalgoritmen zijn zelden het zwakke punt.", 'definition_knowledge'],
    ["Inadequate key management", "Juist. Verloren of gelekte sleutels maken sterke encryptie zinloos."],
    ["The performance impact", "Een praktisch nadeel, geen beveiligingsrisico.", 'definition_knowledge'],
    ["The cost of licenses", "Kosten, geen risico voor de vertrouwelijkheid.", 'definition_knowledge'],
  ]],
  [3, 'E', "Information Security Architecture", 'BEST', "Which design principle BEST supports future replacement of cryptographic algorithms?", [
    ["Crypto-agility", "Juist. Algoritmen kunnen worden vervangen zonder het systeem om te bouwen."],
    ["Security through obscurity", "Geheimhouden van het ontwerp is geen bescherming.", 'definition_knowledge'],
    ["Hard-coding approved algorithms", "Maakt vervanging juist moeilijk.", 'technical_reflex'],
    ["Using only symmetric encryption", "Niet haalbaar; sleuteluitwisseling en handtekeningen hebben asymmetrische technieken nodig.", 'technical_reflex'],
  ]],
  [4, 'E', "Information Security Control Design and Selection", 'BEST', "Which control BEST mitigates the risk of a deepfake voice call instructing an urgent payment?", [
    ["Antivirus software on all employee laptops and phones", "Beschermt niet tegen sociale manipulatie via de telefoon.", 'technical_reflex'],
    ["A verification procedure using a known callback number", "Juist. Een procescontrol die onafhankelijk van de techniek werkt."],
    ["Encrypting all voice traffic on the phone network", "Beschermt de verbinding, niet tegen een nep-beller.", 'technical_reflex'],
    ["Blocking all incoming calls from unknown numbers", "Onwerkbaar voor de business.", 'technical_reflex'],
  ]],
  ]),
];
