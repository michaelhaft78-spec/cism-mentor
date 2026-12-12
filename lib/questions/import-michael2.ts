// Geïmporteerd uit new.csv met scripts/import-questions.ts. Niet met de hand bijwerken: opnieuw importeren.
import { bank } from './make';

export const IMPORT_MICHAEL2 = [
  ...bank('domain_3_security_program', 'd3-michael2', [
  [1, 'B', "Information Asset Identification and Classification", 'PRIMARY', "What is the PRIMARY purpose of classifying information assets?", [
    ["To ensure every document carries a visible label", "Een label is een middel, geen doel. Het gaat om de bescherming die erbij hoort.", 'definition_knowledge'],
    ["To determine which security tools need to be purchased", "Tools volgen uit de bescherming die nodig is, niet andersom.", 'technical_reflex'],
    ["To apply protection in proportion to value and sensitivity", "Juist. Classificatie maakt proportionele bescherming mogelijk: niet alles even zwaar beveiligen, wel het belangrijkste."],
    ["To meet the documentation requirements of external audit", "Audit kan ernaar vragen, maar dat is een bijeffect en niet het PRIMAIRE doel.", 'misread_keyword'],
  ]],
  [2, 'E', "Information Asset Identification and Classification", 'FIRST', "An organization wants to start a data classification program. What should the information security manager do FIRST?", [
    ["Identify the information assets and their business owners", "Juist. Je kunt niet classificeren wat je niet kent, en de eigenaar bepaalt de classificatie."],
    ["Deploy a data loss prevention tool to discover sensitive data", "DLP kan helpen bij het vinden van data, maar zonder eigenaren en schema weet je niet waar je naar zoekt.", 'technical_reflex'],
    ["Assign classification levels to all files on the shared drives", "Labelen zonder schema en eigenaren is te vroeg, en de securitymanager classificeert niet zelf.", 'wrong_sequence'],
    ["Write detailed handling procedures for each classification level", "Procedures volgen pas als het schema en de assets bekend zijn.", 'wrong_sequence'],
  ]],
  [3, 'E', "Information Asset Identification and Classification", 'MOST', "Who is MOST appropriate to determine the classification of patient data in an electronic health record system?", [
    ["The IT manager who administers the database", "De IT-manager is custodian: beheert de data, maar bepaalt de classificatie niet.", 'role_mandate'],
    ["The information security manager who owns the policy", "Stelt het schema op en adviseert, maar classificeert niet de data van een ander.", 'role_mandate'],
    ["The privacy officer who monitors legal compliance", "Houdt toezicht en adviseert over de AVG, maar is geen eigenaar van de data.", 'role_mandate'],
    ["The business owner responsible for the care process", "Juist. De data-eigenaar kent de waarde en de gevolgen, en heeft het mandaat om te beslissen."],
  ]],
  [4, 'G', "Information Asset Identification and Classification", 'BEST', "A data owner classifies all department data as \"highly confidential\" to be safe. What is the BEST response of the information security manager?", [
    ["Accept the classification because the data owner has the final decision", "De eigenaar beslist, maar zonder advies over de gevolgen doe je je werk als adviseur niet.", 'role_mandate'],
    ["Discuss the cost and workability impact of overclassifying with the owner", "Juist. Overclassificatie maakt bescherming duur en onwerkbaar, waardoor mensen regels gaan omzeilen. Adviseer de eigenaar, beslis niet zelf."],
    ["Lower the classification to the standard level for the department", "De securitymanager heeft geen mandaat om de classificatie zelf te wijzigen.", 'role_mandate'],
    ["Implement the strongest available encryption for all of that data", "Verhoogt de kosten en lost het werkelijke probleem (verkeerde classificatie) niet op.", 'technical_reflex'],
  ]],
  [5, 'B', "Information Security Architecture", 'PRIMARY', "What is the PRIMARY benefit of an information security architecture?", [
    ["It describes the configuration of every firewall and server", "Dat is detailontwerp. Architectuur gaat over samenhang en principes.", 'technical_reflex'],
    ["It ensures controls are consistent and aligned with business needs", "Juist. Een architectuur zorgt dat maatregelen samenhangen en passen bij wat de business nodig heeft."],
    ["It replaces the need for a separate security policy", "Beleid geeft richting, architectuur vertaalt die naar ontwerp. Ze vullen elkaar aan.", 'definition_knowledge'],
    ["It guarantees that the organization will pass external audits", "Een architectuur geeft geen garantie op een auditresultaat.", 'definition_knowledge'],
  ]],
  [6, 'E', "Information Security Architecture", 'BEST', "Several business units have bought their own security tools, resulting in overlap and gaps. What is the BEST way for the information security manager to address this?", [
    ["Centralize all security purchases under the IT department immediately", "Kan een uitkomst zijn, maar zonder gezamenlijk kader verschuif je het probleem alleen naar IT.", 'wrong_sequence'],
    ["Replace all tools with a single integrated security platform", "Een technische oplossing zonder analyse van wat de units nodig hebben.", 'technical_reflex'],
    ["Ask internal audit to report the overlap to senior management", "Audit toetst. Het oplossen is aan management en security.", 'role_mandate'],
    ["Define a security architecture with standards and reusable services", "Juist. Een architectuur geeft gemeenschappelijke principes en bouwstenen, zodat units niet elk een eigen oplossing kopen."],
  ]],
  [7, 'E', "Information Security Architecture", 'FIRST', "A new technology changes how the organization connects to its suppliers. What should the information security manager do FIRST regarding the security architecture?", [
    ["Install additional firewalls at every supplier connection point", "Een maatregel kiezen voordat je weet wat de verandering betekent.", 'technical_reflex'],
    ["Ask all suppliers to provide their latest ISO 27001 certificate", "Nuttig voor leveranciersbeheer, maar het zegt niets over de impact van deze verandering.", 'wrong_sequence'],
    ["Assess the impact of the change on the current architecture and risks", "Juist. De architectuur moet meebewegen met veranderingen in het technologielandschap. Begin met de impact."],
    ["Wait for the next annual review cycle of the architecture", "Wachten laat een gat tussen de nieuwe situatie en de architectuur.", 'wrong_sequence'],
  ]],
  [8, 'B', "Information Security Awareness and Training", 'PRIMARY', "What is the PRIMARY goal of a security awareness program?", [
    ["To change behavior so that employees reduce security risk", "Juist. Kennis alleen is niet genoeg. Het gaat erom dat mensen zich anders gaan gedragen."],
    ["To ensure all employees pass an annual security quiz", "Een quiz meet kennis, geen gedrag.", 'definition_knowledge'],
    ["To meet the training requirements of ISO 27001", "Compliance is een bijeffect, niet het PRIMAIRE doel.", 'misread_keyword'],
    ["To inform employees about the latest technical threats", "Te technisch. Gedrag staat centraal, niet kennis van dreigingen.", 'technical_reflex'],
  ]],
  [9, 'E', "Information Security Awareness and Training", 'BEST', "Phishing simulations show the same departments failing repeatedly despite annual training. What is the BEST next step?", [
    ["Increase the frequency of the general annual training for all staff", "Meer van hetzelfde voor iedereen pakt de oorzaak in die afdelingen niet aan.", 'tradeoff'],
    ["Report the employees who failed to their managers for discipline", "Straffen ondermijnt de meldcultuur en verandert het gedrag zelden.", 'tradeoff'],
    ["Analyze the root causes and tailor training to those departments", "Juist. Zoek uit waarom het daar misgaat (werkdruk, rol, soort e-mail) en richt de training daarop."],
    ["Implement a stricter e-mail filter to block all phishing messages", "Goed als aanvulling, maar geen filter houdt alles tegen. Het gedragsprobleem blijft.", 'technical_reflex'],
  ]],
  [10, 'G', "Information Security Awareness and Training", 'BEST', "Which metric BEST indicates the effectiveness of a security awareness program?", [
    ["Percentage of employees who completed the online training module", "Meet deelname, niet het effect op gedrag.", 'definition_knowledge'],
    ["Trend in reported suspicious e-mails versus phishing simulation clicks", "Juist. Meet gedrag: meer meldingen en minder klikken laten zien dat het programma werkt."],
    ["Number of awareness posters and newsletters published per quarter", "Meet de output van het programma, niet het effect.", 'definition_knowledge'],
    ["Average score of employees on the end-of-module knowledge test", "Meet kennis, geen gedrag.", 'definition_knowledge'],
  ]],
  [11, 'E', "Information Security Awareness and Training", 'MOST', "A hospital wants to introduce security awareness training for nursing staff. Which approach is MOST likely to be effective?", [
    ["A mandatory one-hour e-learning about general security policies", "Algemeen en eenmalig. Het sluit niet aan bij het werk op de afdeling.", 'tradeoff'],
    ["A detailed technical session about how malware infects systems", "Te technisch voor deze doelgroep en niet gericht op gedrag.", 'technical_reflex'],
    ["A signed statement that staff have read the security policy", "Een handtekening bewijst geen gedrag.", 'definition_knowledge'],
    ["Short role-based scenarios that reflect situations on the ward", "Juist. Kort, herkenbaar en gericht op de eigen rol: dat verandert gedrag het best."],
  ]],
  [12, 'B', "Information Security Program Metrics, Communications, and Reporting", 'PRIMARY', "What is the PRIMARY purpose of security metrics reported to senior management?", [
    ["To demonstrate how busy the security team has been", "Activiteit zegt niets over risico en helpt het management niet te beslissen.", 'definition_knowledge'],
    ["To show the number of blocked attacks per month", "Technische activiteit zegt weinig over het risico voor de organisatie.", 'technical_reflex'],
    ["To justify an increase in the security budget", "Kan een gevolg zijn, maar is niet het PRIMAIRE doel.", 'misread_keyword'],
    ["To support decisions on risk and program direction", "Juist. Metrics zijn er om management te helpen beslissen over risico en koers."],
  ]],
  [13, 'E', "Information Security Program Metrics, Communications, and Reporting", 'BEST', "The board says the monthly security report is too technical to act on. What is the BEST way to improve it?", [
    ["Add a glossary that explains the technical terms used", "Maakt het rapport leesbaarder, maar het blijft geen sturingsinformatie.", 'tradeoff'],
    ["Translate the metrics into business risk and trends against appetite", "Juist. Het bestuur stuurt op risico ten opzichte van de risk appetite. Vertaal de cijfers daarnaar."],
    ["Reduce the report to a single overall security score", "Te veel versimpeling. Een score zonder context ondersteunt geen besluit.", 'tradeoff'],
    ["Send the report less frequently to reduce the board's workload", "Lost het probleem met de inhoud niet op.", 'misread_keyword'],
  ]],
  [14, 'G', "Information Security Program Metrics, Communications, and Reporting", 'MOST', "Which characteristic is MOST important for a security metric?", [
    ["It can be collected automatically from security tools", "Handig, maar niet het belangrijkste kenmerk.", 'technical_reflex'],
    ["It is comparable with the industry benchmark figures", "Vergelijkbaarheid helpt, maar relevantie gaat voor.", 'definition_knowledge'],
    ["It is relevant to a decision that management must make", "Juist. Een metric waar niemand een besluit op neemt, is ruis."],
    ["It shows a positive trend that reassures stakeholders", "Metrics moeten eerlijk zijn, niet geruststellen.", 'misread_keyword'],
  ]],
  [15, 'E', "Information Security Program Metrics, Communications, and Reporting", 'FIRST', "Senior management asks the information security manager to develop metrics for the security program. What should be done FIRST?", [
    ["Determine what information stakeholders need for their decisions", "Juist. Begin bij de vraag: welke besluiten moeten worden genomen en welke informatie hoort daarbij?"],
    ["Select a dashboard tool that can visualize the security data", "Een tool kiezen voordat je weet wat je wilt laten zien.", 'technical_reflex'],
    ["Collect all data that the current security tools already produce", "Data verzamelen zonder doel levert veel cijfers en weinig inzicht op.", 'wrong_sequence'],
    ["Copy the metrics used by a comparable organization in the sector", "Een andere organisatie heeft andere doelen en risico's. Eerst je eigen behoefte bepalen.", 'wrong_sequence'],
  ]],
  ]),
  ...bank('domain_1_governance', 'd1-michael2', [
  [1, 'B', "Enterprise Architecture", 'PRIMARY', "What is the PRIMARY purpose of enterprise architecture?", [
    ["To document the technical configuration of all IT systems", "Te smal. EA gaat over de samenhang tussen business, informatie en technologie.", 'technical_reflex'],
    ["To align business processes, information and technology with strategy", "Juist. EA verbindt strategie met processen, informatie en techniek, zodat veranderingen samenhangen."],
    ["To select the vendors that will supply the IT infrastructure", "Leverancierskeuze kan volgen uit EA, maar is niet het doel.", 'definition_knowledge'],
    ["To replace the information security strategy of the organization", "EA vervangt de securitystrategie niet. Ze moeten op elkaar aansluiten.", 'definition_knowledge'],
  ]],
  [2, 'E', "Enterprise Architecture", 'BEST', "The enterprise architecture team is designing a new target architecture. What is the BEST way for the information security manager to be involved?", [
    ["Review the final design and approve it before implementation", "Te laat. Aanpassingen kosten dan veel tijd en geld.", 'wrong_sequence'],
    ["Take ownership of the architecture to ensure it is secure", "Het EA-team is eigenaar. Security levert de inbreng voor het securitydomein.", 'role_mandate'],
    ["Wait for the projects and test their security before go-live", "Te laat. Testen achteraf vervangt geen ontwerp.", 'wrong_sequence'],
    ["Contribute security principles and requirements from the start", "Juist. Security by design: vanaf het begin meedenken voorkomt dure correcties achteraf."],
  ]],
  [3, 'G', "Enterprise Architecture", 'MOST', "Which outcome is MOST likely when the security architecture is not aligned with the enterprise architecture?", [
    ["Inconsistent controls and costly redesign of solutions later", "Juist. Zonder afstemming ontstaan losse oplossingen die later duur moeten worden aangepast."],
    ["An immediate increase in the number of security incidents", "Niet per se direct. Het effect is vooral inconsistentie en hogere kosten.", 'definition_knowledge'],
    ["Automatic failure of the next ISO 27001 certification audit", "Er is geen automatisch verband met een certificeringsaudit.", 'definition_knowledge'],
    ["A complete stop of all ongoing IT projects in the organization", "Overdreven. Projecten lopen meestal gewoon door, maar met losse oplossingen.", 'definition_knowledge'],
  ]],
  [4, 'E', "Enterprise Architecture", 'FIRST', "During an architecture review, the information security manager finds that a planned integration platform conflicts with the security principles. What should be done FIRST?", [
    ["Block the project until the platform fully meets all principles", "De securitymanager heeft geen mandaat om te blokkeren. Dat besluit ligt bij management.", 'role_mandate'],
    ["Accept the conflict because the architecture team owns the design", "Zwijgen is geen advies. Het risico moet zichtbaar worden voor de eigenaar.", 'role_mandate'],
    ["Assess the risk of the deviation and present options to the owner", "Juist. Eerst het risico van de afwijking bepalen. Daarna kiest de eigenaar met jouw advies."],
    ["Change the security principles so the platform is compliant", "Principes aanpassen aan één project ondermijnt de hele architectuur.", 'tradeoff'],
  ]],
  ]),
];
