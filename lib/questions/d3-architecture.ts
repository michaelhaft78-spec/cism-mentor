import { bank } from './make';

/**
 * Domein 3: Information Security Architecture. Nieuw onderwerp in de CISM-examenoutline die op 3 november 2026 is ingegaan.
 * Eigen vragen in ISACA-stijl (geen officiële ISACA-vragen).
 */
export const D3_ARCHITECTURE = bank('domain_3_security_program', 'd3', [
  [61, 'B', 'Information Security Architecture', 'PRIMARY', 'Waarvan moet een information security architecture PRIMAIR worden afgeleid?', [
    ['Van de producten die de huidige leveranciers aanbieden', 'Dan bepaalt de markt de architectuur in plaats van de business.', 'technical_reflex'],
    ['Van de bedrijfseisen, de risico\'s en de risk appetite', 'Juist. Frameworks zoals SABSA beginnen bij de bedrijfseisen. Architectuur volgt uit wat de business nodig heeft en welk risico acceptabel is.'],
    ['Van de nieuwste dreigingen uit threat intelligence', 'Dreigingen zijn input voor risico, maar de basis zijn de bedrijfseisen.', 'definition_knowledge'],
    ['Van de controls in ISO 27001 Annex A en de bijbehorende richtlijnen', 'Een controlset is een hulpmiddel, geen ontwerpbasis voor de architectuur.', 'definition_knowledge'],
  ]],
  [62, 'B', 'Information Security Architecture', 'BEST', 'Welk framework is het BESTE bekend als methode om een security architecture vanuit bedrijfseisen op te bouwen?', [
    ['CVSS', 'CVSS scoort de ernst van kwetsbaarheden.', 'technical_reflex'],
    ['ITIL', 'ITIL gaat over IT service management.', 'definition_knowledge'],
    ['SABSA', 'Juist. SABSA bouwt security architecture laag voor laag op, beginnend bij de bedrijfseisen (business attributes).'],
    ['OWASP ASVS', 'ASVS is een verificatiestandaard voor applicatiebeveiliging, geen architectuurmethode.', 'technical_reflex'],
  ]],
  [63, 'B', 'Information Security Architecture', 'MOST', 'Wat is het MEEST belangrijke voordeel van een security reference architecture voor nieuwe projecten?', [
    ['Projecten hoeven zelf geen aparte risicobeoordeling meer te doen', 'Een referentiearchitectuur vervangt de risicobeoordeling niet; afwijkingen en specifieke risico\'s blijven.', 'misread_keyword'],
    ['Projecten krijgen herbruikbare, goedgekeurde bouwstenen voor security', 'Juist. Een referentiearchitectuur geeft consistente, al beoordeelde oplossingen. Dat is sneller, goedkoper en beter te beheren.'],
    ['Het securityteam hoeft nieuwe projecten niet meer te ondersteunen', 'Ondersteuning blijft nodig, zeker bij afwijkingen.', 'definition_knowledge'],
    ['Alle projecten gebruiken dezelfde leverancier', 'Een referentiearchitectuur gaat over patronen en principes, niet per se over één leverancier.', 'technical_reflex'],
  ]],
  [64, 'G', 'Information Security Architecture', 'BEST', 'Een organisatie heeft tientallen losse securitytools die elk een deel van het risico afdekken. Niemand overziet welke risico\'s goed en welke niet gedekt zijn. Wat is de BESTE volgende stap?', [
    ['Een centraal platform kopen dat de meeste tools vervangt', 'Een aankoop zonder analyse van de dekking lost het overzichtsprobleem niet op.', 'technical_reflex'],
    ['De tools met de laagste gebruiksgraad uitfaseren om licentiekosten te besparen', 'Kostenbesparing zonder te weten welk risico ze afdekken kan gaten veroorzaken.', 'misread_keyword'],
    ['Controls in kaart brengen tegen risico\'s en de doelarchitectuur', 'Juist. Eerst zichtbaar maken welke risico\'s gedekt zijn (en dubbel of niet), afgezet tegen de gewenste architectuur. Daarna pas rationaliseren.'],
    ['Elke tool laten herbeoordelen door de leverancier', 'De leverancier kijkt naar haar eigen product, niet naar het geheel.', 'definition_knowledge'],
  ]],
  [65, 'G', 'Information Security Architecture', 'FIRST', 'Een organisatie wil naar een zero trust-architectuur. Wat moet als EERSTE gebeuren?', [
    ['Alle VPN-verbindingen vervangen door een ZTNA-product', 'Een product kiezen vóór je weet wat je beschermt is een technische reflex.', 'technical_reflex'],
    ['Het interne netwerk opsplitsen in zo veel mogelijk kleine segmenten', 'Segmentatie hoort erbij, maar zonder te weten wat kritiek is segmenteer je in het wilde weg.', 'technical_reflex'],
    ['Kritieke data, applicaties en de toegangsstromen ernaartoe bepalen', 'Juist. Zero trust begint bij weten wat je beschermt (protect surface) en wie daar hoe bij moet. Daarop baseer je beleid en techniek.'],
    ['Alle medewerkers verplichten om MFA te gebruiken', 'MFA is een belangrijk onderdeel, maar niet de eerste stap in het ontwerp.', 'misread_keyword'],
  ]],
  [66, 'G', 'Information Security Architecture', 'MOST', 'Bij de architectuur van een nieuwe klantapplicatie stelt de architect voor om authenticatie in elke applicatie apart te bouwen. Welk bezwaar is vanuit security management het MEEST relevant?', [
    ['Het ontwikkelteam heeft te weinig kennis van cryptografie en protocollen', 'Kan waar zijn, maar het grotere punt is architectuur en beheer.', 'technical_reflex'],
    ['Inconsistente controls, hogere kosten en lastiger beheer en toezicht', 'Juist. Gedeelde voorzieningen (zoals centrale IAM) geven consistente controls, lagere kosten en beter overzicht. Losse oplossingen doen het omgekeerde.'],
    ['De applicatie wordt trager voor de klanten', 'Prestatie is geen securitybezwaar en is niet het kernprobleem.', 'misread_keyword'],
    ['De auditor zal elke applicatie apart willen toetsen', 'Een gevolg, maar niet het belangrijkste bedrijfsrisico.', 'definition_knowledge'],
  ]],
  [67, 'E', 'Information Security Architecture', 'BEST', 'Een organisatie draait kritieke processen op legacy-systemen die niet passen in de nieuwe securityarchitectuur en niet snel vervangen kunnen worden. Wat is de BESTE aanpak?', [
    ['De systemen versneld vervangen, ongeacht de kosten', 'Ongeacht de kosten past niet bij risicomanagement; vervanging moet een afgewogen besluit zijn.', 'misread_keyword'],
    ['Compenserende maatregelen, isolatie en een gepland migratiepad met de risk owner', 'Juist. Je beperkt het risico met compenserende controls (zoals segmentatie en monitoring), laat het restrisico formeel accepteren en plant de migratie.'],
    ['De systemen buiten de scope van de architectuur houden', 'Dan verdwijnt het risico uit beeld, maar niet uit de organisatie.', 'definition_knowledge'],
    ['Maatwerkpatches laten ontwikkelen zodat ze toch aan de nieuwe standaard voldoen', 'Vaak onmogelijk of duur, en een technische reflex zonder risicoafweging.', 'technical_reflex'],
  ]],
  [68, 'E', 'Information Security Architecture', 'MOST', 'Een organisatie gebruikt drie publieke cloudplatforms en een eigen datacenter. Elk platform heeft eigen beveiligingsinstellingen. Wat verlaagt het risico het MEEST?', [
    ['Per platform een eigen specialist met volledige vrijheid in de inrichting', 'Dat vergroot juist de verschillen tussen platforms en het overzichtsprobleem.', 'definition_knowledge'],
    ['Eén cloudplatform kiezen en de andere twee zo snel mogelijk afbouwen', 'Kan een optie zijn, maar is een groot bedrijfsbesluit dat niet alleen op security rust.', 'misread_keyword'],
    ['Een uniforme securityarchitectuur met centrale policies en monitoring', 'Juist. Gemeenschappelijke principes, policies, identiteiten en monitoring over alle platforms geven consistent risico en overzicht.'],
    ['De cloudproviders laten aantonen dat zij ISO 27001-gecertificeerd zijn', 'Certificering van de provider dekt niet de eigen configuratie (shared responsibility).', 'technical_reflex'],
  ]],
  [69, 'E', 'Information Security Architecture', 'PRIMARY', 'Na een fusie bestaan er twee securityarchitecturen naast elkaar. Het bestuur vraagt hoe ze moeten worden samengevoegd. Wat moet PRIMAIR de basis zijn voor die keuze?', [
    ['Welke architectuur technisch het meest modern is', 'Modern is niet hetzelfde als passend bij de nieuwe organisatie.', 'technical_reflex'],
    ['De architectuur van de grootste van de twee organisaties, voor snelheid', 'Grootte zegt niets over aansluiting bij de nieuwe bedrijfsdoelen.', 'definition_knowledge'],
    ['De architectuur die het goedkoopst is om te beheren', 'Kosten tellen mee, maar zijn niet de primaire basis.', 'misread_keyword'],
    ['De gezamenlijke bedrijfsstrategie, de risico\'s en de risk appetite', 'Juist. De nieuwe architectuur moet de gezamenlijke strategie ondersteunen binnen de afgesproken risk appetite. Daar volgen de technische keuzes uit.'],
  ]],
]);
