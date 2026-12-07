import { bank } from './make';

/**
 * Domein 1: Enterprise Architecture. Nieuw onderwerp in de CISM-examenoutline die op 3 november 2026 is ingegaan.
 * Eigen vragen in ISACA-stijl (geen officiële ISACA-vragen).
 */
export const D1_ARCHITECTURE = bank('domain_1_governance', 'd1', [
  [61, 'B', 'Enterprise Architecture', 'PRIMARY', 'Wat is PRIMAIR het doel van enterprise architecture (EA) voor een organisatie?', [
    ['Een volledig en actueel overzicht van alle servers, applicaties en netwerkcomponenten', 'Dat is een CMDB of technische inventaris. EA gaat veel breder: van bedrijfsprocessen tot technologie.', 'technical_reflex'],
    ['Bedrijfsstrategie, processen, informatie en technologie in samenhang ontwerpen', 'Juist. EA beschrijft hoe business, data, applicaties en technologie samenhangen, zodat veranderingen de bedrijfsdoelen dienen.'],
    ['Vastleggen welke leveranciers de organisatie voor IT mag gebruiken', 'Leveranciersbeleid kan een gevolg van EA zijn, maar is niet het doel.', 'definition_knowledge'],
    ['Aan de auditor aantonen dat IT volgens een erkend framework werkt', 'EA is geen compliance-instrument. Het doel is samenhang met de bedrijfsstrategie.', 'misread_keyword'],
  ]],
  [62, 'B', 'Enterprise Architecture', 'BEST', 'Waarom is het BESTE dat de information security manager betrokken is bij enterprise architecture?', [
    ['Zodat security al in het ontwerp van processen en systemen wordt meegenomen', 'Juist. Wie security in de architectuur verankert, voorkomt dure correcties achteraf en krijgt consistente maatregelen (security by design).'],
    ['Zodat security een vetorecht krijgt over alle IT-investeringen en projecten', 'Security adviseert over risico; de business beslist. Een veto past niet bij die rol.', 'definition_knowledge'],
    ['Zodat de security manager de technische tekeningen kan goedkeuren', 'Te technisch en te smal. Het gaat om de samenhang met bedrijfsdoelen en risico.', 'technical_reflex'],
    ['Omdat ISO 27001 voorschrijft dat security de architectuur beheert', 'ISO 27001 schrijft dat niet voor; EA is meestal een eigen functie.', 'definition_knowledge'],
  ]],
  [63, 'G', 'Enterprise Architecture', 'MOST', 'Een organisatie heeft een actueel enterprise architecture-model met alle bedrijfsprocessen, applicaties en hun afhankelijkheden. Waarvoor is dit voor de information security manager het MEEST waardevol?', [
    ['Om te bepalen welke firewallregels nodig zijn tussen de applicaties', 'Dat is een technisch detail op ontwerpniveau, niet de grootste waarde voor de security manager.', 'technical_reflex'],
    ['Om de licentiekosten van de beveiligingstools te verlagen', 'Mogelijk een bijeffect, maar niet het doel van EA voor security.', 'misread_keyword'],
    ['Kritieke assets en afhankelijkheden zien als basis voor risicobeoordeling', 'Juist. EA laat zien welke systemen welke kritieke processen dragen. Dat maakt risicobeoordeling, BIA en prioritering veel beter.'],
    ['Om de auditor een volledig en actueel overzicht van de IT-omgeving te geven', 'Audit kan het gebruiken, maar de grootste waarde ligt in betere risicobeslissingen.', 'definition_knowledge'],
  ]],
  [64, 'G', 'Enterprise Architecture', 'FIRST', 'De organisatie richt een architecture review board op die grote IT-veranderingen toetst. De information security manager wordt gevraagd daarin plaats te nemen. Wat moet de security manager als EERSTE regelen?', [
    ['Een technische checklist opstellen waaraan elk ontwerp moet voldoen', 'Een checklist kan later helpen, maar eerst moet duidelijk zijn op basis van welke principes en welk risicokader getoetst wordt.', 'technical_reflex'],
    ['Securityprincipes en de risk appetite opnemen in het toetsingskader', 'Juist. Zonder vastgelegde principes en risk appetite wordt elke toetsing een persoonlijke mening in plaats van een governancebesluit.'],
    ['Dat security elk ontwerp kan tegenhouden dat niet volledig veilig is', 'Volledig veilig bestaat niet, en blokkeren is niet de rol. Het gaat om risico binnen de appetite.', 'definition_knowledge'],
    ['Dat alle projecten vóór de review eerst een pentest laten uitvoeren', 'Een pentest in de ontwerpfase is te vroeg en te technisch. Eerst het kader.', 'technical_reflex'],
  ]],
  [65, 'E', 'Enterprise Architecture', 'BEST', 'Een bedrijfsonderdeel wil een nieuw platform kopen dat afwijkt van de vastgestelde enterprise architecture en van de securitystandaarden. Het levert wel een groot commercieel voordeel op. Wat is de BESTE aanpak van de information security manager?', [
    ['De aankoop tegenhouden, omdat de vastgestelde architectuur voor iedereen bindend is', 'Te star. Afwijkingen kunnen zakelijk gerechtvaardigd zijn; het gaat om een bewust risicobesluit.', 'definition_knowledge'],
    ['Akkoord gaan, omdat het commerciële voordeel zwaarder weegt', 'Dan wordt het risico niet beoordeeld en niet door de juiste persoon geaccepteerd.', 'misread_keyword'],
    ['Het platform eerst technisch laten testen door het securityteam', 'Een test zegt iets over het platform, maar niet over de afwijking van architectuur en het risicobesluit.', 'technical_reflex'],
    ['Het risico van de afwijking beoordelen en via een exception laten besluiten', 'Juist. Een afwijking van de architectuur loopt via een formele exception: risico in beeld, besluit door de risk owner, met voorwaarden en einddatum.'],
  ]],
  [66, 'E', 'Enterprise Architecture', 'MOST', 'De securityarchitectuur wordt los van de enterprise architecture ontwikkeld door het securityteam. Wat is het MEEST waarschijnlijke gevolg?', [
    ['Maatregelen sluiten slecht aan op bedrijfsprocessen en worden duur of omzeild', 'Juist. Zonder koppeling aan EA ontstaan maatregelen die niet passen bij hoe de business werkt: hogere kosten, minder draagvlak en omzeiling.'],
    ['Het securityteam krijgt te weinig technische kennis van de systemen en processen', 'Het probleem is niet kennis, maar gebrek aan afstemming met de business.', 'technical_reflex'],
    ['De auditor zal de securityarchitectuur niet accepteren', 'Mogelijk, maar het echte gevolg zit in de bedrijfsvoering en kosten.', 'misread_keyword'],
    ['De beveiliging wordt sterker, omdat specialisten het ontwerp maken', 'Sterker op papier, maar zonder business alignment levert het minder risicoreductie per euro op.', 'definition_knowledge'],
  ]],
  [67, 'E', 'Enterprise Architecture', 'FIRST', 'Het bestuur besluit tot een digitale transformatie waarbij veel processen naar de cloud gaan. De enterprise architect maakt een doelarchitectuur. Wat moet de information security manager als EERSTE doen?', [
    ['Een cloud security-tool selecteren die bij de doelarchitectuur past', 'Tooling komt pas na de eisen. Dit is een technische reflex.', 'technical_reflex'],
    ['Met de business de securityeisen en risk appetite voor de doelarchitectuur bepalen', 'Juist. Eerst de bedrijfseisen en de risk appetite, zodat security als ontwerpprincipe in de doelarchitectuur komt.'],
    ['De huidige on-premises controls één-op-één naar de nieuwe cloudomgeving vertalen', 'Cloud vraagt andere verantwoordelijkheden (shared responsibility). Kopiëren mist de nieuwe risico\'s.', 'definition_knowledge'],
    ['Wachten tot de doelarchitectuur klaar is en die dan grondig beoordelen', 'Te laat. Security moet vanaf het begin meedoen, niet achteraf toetsen.', 'misread_keyword'],
  ]],
]);
