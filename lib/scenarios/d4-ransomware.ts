import type { Scenario } from './types';

/**
 * D4-scenario: ransomware op drie servers. Loopt de incident-levenscyclus door
 * (triage → containment → escalatie → herstelvolgorde → eradication → losgeld → post-incident review)
 * en raakt precies Michaels blind spots: te snel technisch, FIRST missen, geen business-blik.
 */
export const D4_RANSOMWARE: Scenario = {
  id: 'd4-ransomware-3-servers',
  domain: 'domain_4_incident_management',
  diagram: 'ir-first',
  image: { src: '/scenarios/d4-ransomware/00-start.webp', alt: 'Drie medewerkers bekijken rode bestandspictogrammen terwijl een collega telefoneert.' },
  endImage: { src: '/scenarios/d4-ransomware/08-afsluiting.webp', alt: 'Vrachtwagens verlaten het depot. Boven het gebouw staat een turquoise netwerk met een extra ring rond één knooppunt.' },
  title: 'Ransomware op drie servers',
  summary: 'Maandagochtend, orderverwerking ligt stil. Jij leidt de respons als information security manager.',
  role:
    'Je bent information security manager (ISM) bij Vandijk Logistiek, een middelgrote vervoerder met 600 medewerkers. ' +
    'Er is een goedgekeurd incident response plan (IRP), een business impact analysis (BIA) van vorig jaar en een ' +
    'crisisteam onder leiding van de COO. Je rapporteert aan de CIO.',
  intro:
    'Maandag 07:40. De servicedesk belt: drie medewerkers van de planning zien bestanden met de extensie .lockd op ' +
    'de gedeelde schijf en kunnen ze niet openen. Meer weet de servicedesk nog niet.',
  takeaway:
    'De rode draad van ISACA bij incidenten: volg het plan, beperk eerst de schade (containment), laat de business ' +
    'beslissen op basis van impact, ruim pas op als je de oorzaak kent (eradication) en sluit af met lessen die het ' +
    'programma verbeteren. De technische fix is nooit stap één.',
  steps: [
    {
      id: 'triage',
      image: { src: '/scenarios/d4-ransomware/01-triage.webp', alt: 'In de gang ziet de beveiligingsmanager één oranje stip op de netwerkkaart van haar tablet.' },
      phase: 'triage',
      time: 'Maandag 07:40',
      situation:
        'Je hebt alleen de melding van de servicedesk: vreemde extensies op de gedeelde schijf. Nog niemand heeft ' +
        'bevestigd wat er aan de hand is of hoe groot het is.',
      keyword: 'FIRST',
      question: 'Wat doe je als EERSTE?',
      topic: 'Incident Triage',
      skill: 'first',
      lesson:
        'Voordat je reageert, stel je vast óf het een incident is en hoe ernstig (triage/classificatie volgens het ' +
        'IRP). De ernst bepaalt de escalatie en de respons; zonder classificatie reageer je te zwaar of te licht.',
      options: [
        {
          text: 'Laat het IRT de melding verifiëren en de ernst bepalen volgens het IRP.',
          points: 3,
          why:
            'Juist. Eerst vaststellen wat er speelt en hoe ernstig het is. De classificatie in het IRP bepaalt wie je ' +
            'inschakelt en hoe snel. Dat is de procesmatige stap die ISACA bij een eerste, onbevestigde melding wil zien.',
          consequence:
            'Binnen 15 minuten is het bevestigd: ransomware op drie fileservers, waaronder de server met de ' +
            'orderverwerking. Het IRT stuft het op als ernst "kritiek".',
        },
        {
          text: 'Haal direct het hele bedrijfsnetwerk van internet en zet alle servers uit.',
          points: 0,
          error_type: 'technical_reflex',
          why:
            'Te zwaar en te vroeg. Je weet nog niet wat er speelt. Alles uitzetten legt de hele business stil, vernietigt ' +
            'vluchtig bewijs in het geheugen en is niet in verhouding tot een nog onbevestigde melding.',
          consequence:
            'Het hele bedrijf ligt plat, ook afdelingen die niets met de melding te maken hadden. De COO wil weten ' +
            'waarom er niemand is geraadpleegd.',
        },
        {
          text: 'Laat de beheerder de bestanden terugzetten vanaf de back-up van zondagnacht.',
          points: 0,
          error_type: 'technical_reflex',
          why:
            'Technische reflex. Herstel zonder te weten wat er aan de hand is: de malware zit er mogelijk nog en ' +
            'versleutelt de teruggezette bestanden opnieuw. Bovendien verdwijnt bewijs.',
          consequence: 'De teruggezette bestanden zijn binnen een uur opnieuw versleuteld. De back-up van zondag is nu ook aangetast.',
        },
        {
          text: 'Informeer de directie dat het bedrijf getroffen is door een cyberaanval.',
          points: 1,
          error_type: 'misread_keyword',
          why:
            'Informeren hoort erbij, maar niet als EERSTE en niet met een onbevestigde conclusie. Eerst verifiëren en ' +
            'classificeren; de classificatie bepaalt daarna wie je wanneer escaleert.',
          consequence:
            'De directie schrikt en vraagt hoe groot het is. Dat kun je nog niet zeggen, dus het IRT verifieert alsnog. ' +
            'Er is een half uur verloren.',
        },
      ],
    },
    {
      id: 'containment',
      image: { src: '/scenarios/d4-ransomware/02-containment.webp', alt: 'Drie servers gloeien rood. Een oranje lijn loopt richting een vierde server.' },
      phase: 'containment',
      time: 'Maandag 08:00',
      situation:
        'Bevestigd: ransomware op drie fileservers, waaronder de orderverwerking. De monitoring laat zien dat een ' +
        'vierde server verbinding zoekt met dezelfde servers. De versleuteling loopt nog.',
      keyword: 'FIRST',
      question: 'Wat moet er nu als EERSTE gebeuren?',
      topic: 'Containment vs Eradication',
      skill: 'first',
      lesson:
        'Bij een bevestigd, actief incident is containment de eerste prioriteit: voorkom verdere schade en ' +
        'verspreiding. Oorzaak zoeken (eradication) en herstel (recovery) komen pas daarna.',
      options: [
        {
          text: 'Onderzoek eerst via welk account of welke mail de aanvaller is binnengekomen.',
          points: 0,
          error_type: 'misread_keyword',
          why:
            'Root cause-analyse hoort bij eradication en komt na containment. Terwijl je zoekt, versleutelt de malware ' +
            'verder en kan de vierde server worden geraakt. De vraag is EERSTE.',
          consequence: 'Tijdens het onderzoek wordt ook de vierde server versleuteld: de klantenadministratie.',
        },
        {
          text: 'Isoleer de drie getroffen servers en de verdachte vierde server van het netwerk.',
          points: 3,
          why:
            'Juist. Containment: de schade stoppen en verspreiding voorkomen, zonder de servers uit te zetten of te ' +
            'wissen. Zo blijft bewijs bewaard en blijft de rest van het bedrijf draaien.',
          consequence: 'De versleuteling stopt bij drie servers. De vierde server blijft schoon. De rest van het bedrijf werkt door.',
        },
        {
          text: 'Wis de drie servers en installeer ze opnieuw vanaf een schone image.',
          points: 0,
          error_type: 'technical_reflex',
          why:
            'Dat is eradication en recovery in één keer, zonder containment en zonder bewijs. Je weet niet hoe de ' +
            'aanvaller binnenkwam, dus die kan zo terugkomen. Forensisch bewijs is weg.',
          consequence: 'De servers zijn schoon, maar al het bewijs is weg. Twee uur later meldt de vierde server dezelfde extensies.',
        },
        {
          text: 'Roep het crisisteam bijeen om te besluiten welke servers van het netwerk moeten.',
          points: 1,
          error_type: 'misread_keyword',
          why:
            'Escalatie is nodig, maar een vergadering afwachten terwijl de versleuteling loopt kost schade. Een goed ' +
            'IRP geeft het IRT het mandaat om direct te isoleren. Containment gaat hier voor.',
          consequence: 'Het crisisteam is pas om 09:15 compleet. Intussen is ook de vierde server versleuteld.',
        },
      ],
    },
    {
      id: 'escalation',
      image: { src: '/scenarios/d4-ransomware/03-escalatie.webp', alt: 'Chauffeurs wachten naast stilstaande vrachtwagens terwijl een manager op het kantoor af loopt.' },
      phase: 'escalation',
      time: 'Maandag 08:30',
      situation:
        'De getroffen servers zijn geïsoleerd. De orderverwerking ligt stil: vrachtwagens kunnen niet worden ' +
        'ingepland en klanten bellen al. De CIO vraagt wat jij nu gaat doen.',
      keyword: 'MOST',
      question: 'Wat is nu het MEEST belangrijk?',
      topic: 'Escalation & Communication',
      skill: 'business',
      lesson:
        'Escaleer volgens de escalatieprocedure naar senior management/crisisteam, in termen van business impact. ' +
        'Zij nemen de zakelijke besluiten (klanten, toezichthouder, losgeld). Meldplichten (bv. NIS2: vroegtijdige ' +
        'waarschuwing binnen 24 uur) beoordeel je met legal/compliance; je meldt niet op eigen houtje.',
      options: [
        {
          text: 'Escaleer naar het crisisteam en beschrijf de business impact.',
          points: 3,
          why:
            'Juist. De ISM vertaalt het incident naar business impact, zodat management kan beslissen. ISACA kijkt ' +
            'altijd naar het management- en businessperspectief, niet naar de techniek.',
          consequence:
            'De COO activeert het crisisteam. Legal beoordeelt de meldplicht, communicatie bereidt een klantbericht voor.',
        },
        {
          text: 'Meld het incident zelf direct bij de toezichthouder, want onder NIS2 geldt een meldplicht.',
          points: 1,
          error_type: 'definition_knowledge',
          why:
            'De meldplicht is echt, maar het is niet aan de ISM alleen om te melden. Of en wat je meldt beoordeel je met ' +
            'legal/compliance en management, binnen de termijn (vroegtijdige waarschuwing binnen 24 uur).',
          consequence:
            'De melding gaat de deur uit met onvolledige informatie. Legal is niet blij en moet een correctie sturen.',
        },
        {
          text: 'Laat het IT-team in stilte doorwerken tot er meer bekend is, zodat er geen onrust ontstaat.',
          points: 0,
          error_type: 'technical_reflex',
          why:
            'Incidenten stil houden is een klassieke fout. Management moet zakelijke beslissingen kunnen nemen en ' +
            'wettelijke termijnen lopen al. Het IRP schrijft escalatie voor bij ernst "kritiek".',
          consequence: 'Om 11:00 hoort de CEO het van een boze klant. Het vertrouwen in de securityfunctie krijgt een flinke deuk.',
        },
        {
          text: 'Stuur alle medewerkers een technische uitleg over ransomware en hoe het werkt.',
          points: 0,
          error_type: 'other',
          why:
            'Communicatie naar medewerkers hoort later en via de afgesproken lijn, kort en praktisch ("niet ' +
            'inloggen op X, meld verdachte mail"). Een technische uitleg helpt nu niemand.',
          consequence: 'De mail lekt naar een vakblad. Het crisisteam is nog niet eens bij elkaar geweest.',
        },
      ],
    },
    {
      id: 'recovery-priority',
      image: { src: '/scenarios/d4-ransomware/04-herstelvolgorde.webp', alt: 'Drie afdelingsvertegenwoordigers wijzen naar hun stukken terwijl de voorzitter luistert.' },
      phase: 'recovery',
      time: 'Maandag 10:00',
      situation:
        'Het crisisteam wil weten in welke volgorde de drie servers terug moeten komen: orderverwerking, HR-dossiers ' +
        'en het archief van de juridische afdeling. Elke afdeling vindt zichzelf het belangrijkst.',
      keyword: 'BEST',
      question: 'Wat is de BESTE basis voor de herstelvolgorde?',
      topic: 'BIA (RTO/RPO)',
      skill: 'business',
      lesson:
        'De herstelvolgorde volgt uit de BIA: de kritikaliteit van bedrijfsprocessen en hun RTO/RPO, vooraf door de ' +
        'business vastgesteld. Niet uit technisch gemak en niet uit wie het hardst roept.',
      options: [
        {
          text: 'De server die technisch het snelst terug te zetten is, zodat er snel iets werkt.',
          points: 0,
          error_type: 'technical_reflex',
          why:
            'Technisch gemak zegt niets over businesswaarde. Je kunt snel het archief terug hebben terwijl de ' +
            'orderverwerking, die per uur geld kost, plat blijft.',
          consequence: 'Het archief draait om 12:00. De orderverwerking nog steeds niet. Klanten lopen weg.',
        },
        {
          text: 'De prioriteiten en RTO\'s uit de business impact analysis.',
          points: 3,
          why:
            'Juist. De BIA legt vooraf vast welke processen het meest kritiek zijn en hoe snel ze terug moeten (RTO), ' +
            'en hoeveel dataverlies acceptabel is (RPO). Daarmee kiest de business, niet IT.',
          consequence:
            'Volgens de BIA heeft orderverwerking een RTO van 8 uur, HR 3 dagen, archief 2 weken. Orderverwerking gaat eerst.',
        },
        {
          text: 'Het oordeel van de IT-beheerders, want zij kennen de systemen het best.',
          points: 0,
          error_type: 'technical_reflex',
          why:
            'IT kent de systemen, maar niet de bedrijfsimpact. Prioriteit is een business-besluit dat in de BIA is vastgelegd.',
          consequence: 'IT kiest de HR-server, omdat die het kleinst is. De COO grijpt in en draait het om.',
        },
        {
          text: 'De afdeling met de meeste medewerkers eerst, omdat daar de meeste mensen stilzitten.',
          points: 1,
          error_type: 'definition_knowledge',
          why:
            'Er zit een businessgedachte in, maar aantal medewerkers is niet hetzelfde als impact. De BIA weegt ' +
            'financiële, contractuele en wettelijke impact per proces.',
          consequence: 'Toevallig is dat de planning, dus het pakt redelijk uit. Maar de keuze was niet onderbouwd.',
        },
      ],
    },
    {
      id: 'eradication',
      image: { src: '/scenarios/d4-ransomware/05-eradication.webp', alt: 'Een beheerder houdt een back-upschijf klaar. Twee analisten bekijken een oplichtend spoor.' },
      phase: 'eradication',
      time: 'Maandag 13:00',
      situation:
        'De back-ups van vrijdag blijken offline bewaard en intact. De beheerder staat te popelen: "Ik kan de ' +
        'orderserver binnen twee uur terugzetten." Het forensisch team heeft nog niet vastgesteld hoe de aanvaller binnenkwam.',
      keyword: 'FIRST',
      question: 'Wat moet er gebeuren VOORDAT de orderserver wordt teruggezet?',
      topic: 'Containment vs Eradication',
      skill: 'lifecycle',
      lesson:
        'Eradication vóór recovery: eerst de oorzaak vinden en wegnemen (bv. gecompromitteerd account, open ' +
        'kwetsbaarheid, achtergelaten malware), en bewijs veiligstellen. Anders zet je terug in een omgeving waar de ' +
        'aanvaller nog in zit.',
      options: [
        {
          text: 'Niets, de back-up is schoon. Terugzetten heeft nu de hoogste prioriteit.',
          points: 0,
          error_type: 'technical_reflex',
          why:
            'Een schone back-up helpt niet als de aanvaller nog toegang heeft. Zonder eradication versleutelt die ' +
            'de teruggezette server gewoon opnieuw.',
          consequence: 'De orderserver draait om 15:00. Om 22:00 is hij opnieuw versleuteld, samen met de back-upserver.',
        },
        {
          text: 'Een nieuwe EDR-tool aanschaffen en uitrollen op alle servers.',
          points: 0,
          error_type: 'technical_reflex',
          why:
            'Een tool kopen is een technische reflex en lost de bekende oorzaak niet op. Een aankoop hoort bij de ' +
            'verbetermaatregelen na de post-incident review, onderbouwd met een business case.',
          consequence: 'De inkoop duurt weken. Intussen ligt de orderverwerking stil, want er is nog steeds niets hersteld.',
        },
        {
          text: 'Bewijs veiligstellen, de oorzaak vinden en die wegnemen.',
          points: 3,
          why:
            'Juist. Dit is eradication: oorzaak vinden en verwijderen (bv. het gestolen beheeraccount blokkeren en ' +
            'achterdeurtjes opruimen) en daarna pas herstellen. Bewijs gaat eerst veilig, voor een eventuele aangifte of verzekering.',
          consequence:
            'Om 16:00 is het lek gevonden: een beheeraccount zonder MFA, buitgemaakt via phishing. Het account is ' +
            'geblokkeerd, twee achterdeurtjes zijn verwijderd. Om 19:00 draait de orderverwerking weer.',
        },
        {
          text: 'Wachten tot het crisisteam formeel toestemming geeft om te herstellen.',
          points: 1,
          error_type: 'misread_keyword',
          why:
            'Akkoord van de business op het moment van herstel is goed, maar het beantwoordt de vraag niet: wat moet ' +
            'er inhoudelijk gebeuren vóór herstel? Dat is eradication.',
          consequence: 'Het crisisteam geeft om 14:00 akkoord, maar vraagt meteen: "Weten we zeker dat de aanvaller eruit is?" Dat weet niemand.',
        },
      ],
    },
    {
      id: 'ransom',
      image: { src: '/scenarios/d4-ransomware/06-losgeld.webp', alt: 'De directeur bekijkt een rood oplichtend bericht. Tussen hem en de beveiligingsmanager ligt een gesloten dossier.' },
      phase: 'escalation',
      time: 'Maandag 15:00',
      situation:
        'De aanvallers mailen de CEO: €400.000 in bitcoin, anders publiceren ze de HR-dossiers. De CEO vraagt jou: ' +
        '"Moeten we betalen?"',
      keyword: 'BEST',
      question: 'Wat is het BESTE antwoord van de ISM?',
      topic: 'Role of the ISM',
      skill: 'role',
      lesson:
        'Grote zakelijke besluiten (zoals losgeld) neemt senior management. De ISM adviseert: opties, risico\'s, ' +
        'kosten en juridische kaders (sancties, meldplicht, verzekering, geen garantie op sleutel of verwijdering). ' +
        'De ISM beslist niet zelf en roept geen eigen beleid uit.',
      options: [
        {
          text: 'Nee. Wij betalen nooit losgeld; dat besluit neem ik als ISM.',
          points: 1,
          error_type: 'other',
          why:
            'Inhoudelijk vaak verdedigbaar, maar de ISM beslist hier niet. Losgeld is een zakelijk besluit met ' +
            'juridische, financiële en reputatiegevolgen. Dat ligt bij senior management.',
          consequence: 'De CEO bedankt je, maar wil eerst legal en de verzekeraar spreken. Jij bent niet de beslisser.',
        },
        {
          text: 'Ja, betalen is goedkoper dan dagen stilstand, en de verzekering dekt het waarschijnlijk.',
          points: 0,
          error_type: 'other',
          why:
            'Je slaat de risicoafweging over: geen garantie dat data wordt verwijderd, mogelijk sanctierecht, je wordt ' +
            'een herhaald doelwit. En ook hier is het niet jouw besluit.',
          consequence: 'Er wordt betaald. Drie maanden later staan de HR-dossiers alsnog online, en de groep meldt zich opnieuw.',
        },
        {
          text: 'Zet opties, risico\'s en juridische kaders op een rij voor het crisisteam.',
          points: 3,
          why:
            'Juist. De ISM levert de informatie voor een risicogebaseerd besluit; management beslist. Dit is ' +
            'governance in de praktijk: de juiste beslisser, goed geïnformeerd.',
          consequence:
            'Met legal, de verzekeraar en de politie besluit het crisisteam niet te betalen. De betrokken medewerkers ' +
            'worden geïnformeerd en de Autoriteit Persoonsgegevens krijgt een melding.',
        },
        {
          text: 'Laat het IT-team inschatten of de aanvallers de data echt hebben.',
          points: 0,
          error_type: 'technical_reflex',
          why:
            'Dat is één nuttig gegeven, maar het beantwoordt de vraag niet. Of je betaalt is een zakelijk besluit, geen ' +
            'technische inschatting.',
          consequence: 'IT ziet dat er 4 GB is weggesluisd. Het besluit ligt er nog steeds.',
        },
      ],
    },
    {
      id: 'pir',
      image: { src: '/scenarios/d4-ransomware/07-pir.webp', alt: 'Een medewerker bespreekt een tijdlijn op het bord. Een collega kijkt opzij en buiten rijden weer vrachtwagens.' },
      phase: 'review',
      time: 'Twee weken later',
      situation:
        'Alles draait weer. De CIO wil het incident sluiten: "Iedereen is moe, laten we door." Jij hebt een post-incident review (PIR) gepland.',
      keyword: 'PRIMARY',
      question: 'Wat is het PRIMAIRE doel van de post-incident review?',
      topic: 'Post-Incident Review',
      skill: 'lifecycle',
      lesson:
        'Het doel van de PIR is leren en verbeteren: wat ging goed en fout, wat was de oorzaak, en welke ' +
        'aanpassingen in IRP, controls en risicobeoordeling nodig zijn. Geen schuldvraag. De uitkomsten gaan naar ' +
        'management en het risicoregister.',
      options: [
        {
          text: 'Vaststellen wie de phishingmail heeft geopend, zodat er maatregelen tegen die persoon komen.',
          points: 0,
          error_type: 'other',
          why:
            'Een PIR is geen schuldvraag. Zoeken naar een schuldige maakt mensen voorzichtig met melden, terwijl ' +
            'snelle meldingen juist de schade beperken. De oorzaak zat ook in een beheeraccount zonder MFA.',
          consequence: 'De medewerker krijgt een waarschuwing. Het volgende kwartaal daalt het aantal phishingmeldingen met de helft.',
        },
        {
          text: 'Lessen trekken en vertalen naar verbeteringen in het IRP, de controls en de risicobeoordeling.',
          points: 3,
          why:
            'Juist. De PIR sluit de cirkel: lessons learned voeden het securityprogramma. Bijvoorbeeld MFA op alle ' +
            'beheeraccounts, een snellere escalatielijn en een bijgewerkte BIA, met eigenaar en deadline.',
          consequence:
            'Het rapport gaat naar het crisisteam: MFA op beheeraccounts binnen 30 dagen, IRP-mandaat voor isolatie ' +
            'verduidelijkt, en ransomware staat hoger in het risicoregister.',
        },
        {
          text: 'Een lijst maken van nieuwe securitytools die dit in de toekomst voorkomen.',
          points: 1,
          error_type: 'technical_reflex',
          why:
            'Verbeteringen kunnen tools zijn, maar dat is niet het doel van de PIR. Het doel is leren over proces, ' +
            'mensen en techniek, en dat vertalen naar risicogebaseerde verbeteringen.',
          consequence: 'De lijst kost €180.000. Management vraagt welk risico daarmee daalt en hoeveel. Dat staat er niet in.',
        },
        {
          text: 'Het incident formeel sluiten en de kosten van de stilstand vastleggen voor de verzekeraar.',
          points: 0,
          error_type: 'misread_keyword',
          why:
            'Administratief afronden is nodig, maar is niet het doel van de PIR. Zonder lessen herhaalt hetzelfde ' +
            'incident zich.',
          consequence: 'Het dossier is netjes. Vier maanden later komt dezelfde groep binnen via een ander beheeraccount zonder MFA.',
        },
      ],
    },
  ],
};
