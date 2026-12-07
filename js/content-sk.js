/* CRA Hub – slovenský obsah.
 * Odkazy v obsahu sa píšu ako href="@sekcia/stranka" a app.js ich prevedie na trasy.
 * Text označený [zástupný údaj] treba nahradiť skutočnými internými kontaktmi a procesmi.
 */
window.CRA = window.CRA || { content: {} };
window.CRA.content = window.CRA.content || {};

window.CRA.content.sk = {
  ui: {
    langName: 'Slovenčina',
    strip: 'Interné · Slovak Telekom · T-Mobile Czech Republic',
    siteName: 'CRA Hub',
    siteSub: 'Akt o kybernetickej odolnosti pre zamestnancov',
    skip: 'Preskočiť na obsah',
    searchLabel: 'Hľadať',
    searchPlaceholder: 'Hľadať v CRA Hub',
    menu: 'Menu',
    home: 'Domov',
    breadcrumb: 'Navigačná cesta',
    inThisSection: 'V tejto sekcii',
    lastUpdated: 'Naposledy aktualizované',
    latestUpdate: 'Novinka',
    allNews: 'Všetky novinky',
    readMore: 'Viac o termínoch',
    statusApplies: 'Uplatňuje sa',
    statusUpcoming: 'O {n} dní',
    searchTitle: 'Vyhľadávanie',
    searchEmpty: 'Zadajte slovo alebo frázu, napríklad „router“, „24 hodín“ alebo „dovozca“.',
    searchNone: 'Pre „{q}“ sme nič nenašli. Skúste kratšie alebo iné slovo.',
    searchCount: 'Počet výsledkov pre „{q}“: {n}',
    notFoundTitle: 'Stránka sa nenašla',
    notFoundText: 'Hľadaná stránka neexistuje alebo bola presunutá.',
    prototype: '<strong>Prototyp.</strong> Interné, nezáväzné usmernenie. Kontakty a procesy označené [zástupný údaj] sú len príklady. <a href="@about">O tomto portáli</a>'
  },

  footer: {
    tagline: 'Usmernenia k Aktu o kybernetickej odolnosti pre zamestnancov Slovak Telekom a T-Mobile Czech Republic.',
    disclaimer: 'Nezáväzné interné usmernenie. Prednosť má text nariadenia (EÚ) 2024/2847 a rozhodnutia príslušných orgánov.',
    sectionsTitle: 'Sekcie',
    linksTitle: 'Užitočné odkazy',
    links: [
      { label: 'Kontakty', href: 'contact' },
      { label: 'O tomto portáli', href: 'about' },
      { label: 'Slovník pojmov', href: 'guidance/glossary' },
      { label: 'Oficiálne zdroje', href: 'guidance/resources' },
      { label: 'Text CRA na EUR-Lex', href: 'https://eur-lex.europa.eu/legal-content/SK/TXT/?uri=OJ:L_202402847', external: true }
    ],
    bottom: 'Interný prototyp pre zamestnancov Slovak Telekom a T-Mobile Czech Republic',
    version: 'Prototyp v0.1'
  },

  home: {
    eyebrow: 'Nariadenie (EÚ) 2024/2847',
    title: 'Akt o kybernetickej odolnosti (CRA)',
    text: 'Praktické usmernenia pre zamestnancov Slovak Telekom a T-Mobile Czech Republic: vzťahuje sa CRA na váš produkt, akú úlohu má Telekom a čo robiť, keď niekto zneužíva zraniteľnosť.',
    ctas: [
      { label: 'Overiť, či sa CRA uplatňuje', href: 'tools/scope-check' },
      { label: 'Zistiť úlohu Telekomu', href: 'tools/role-finder' },
      { label: 'Lehoty na nahlasovanie', href: 'reporting/deadlines' }
    ],
    startTitle: 'Začíname',
    startText: 'Päť otázok, na ktoré treba odpovedať pri každom produkte.',
    reportTitle: 'Potrebujete niečo nahlásiť?',
    reportText: 'Od 11. septembra 2026 musia výrobcovia do 24 hodín nahlasovať aktívne zneužívané zraniteľnosti a závažné incidenty.',
    reportTiles: [
      { kicker: 'Naliehavé', title: 'Zneužívaná zraniteľnosť alebo závažný incident', text: 'Ihneď kontaktujte Product Security (PSIRT) a postupujte podľa interného procesu.', href: '@reporting/internal-process' },
      { title: 'Výpočet lehôt na nahlásenie', text: 'Zadajte, kedy ste sa o udalosti dozvedeli, a získate lehoty 24 h, 72 h a záverečnej správy.', href: '@reporting/deadlines' },
      { title: 'CRA alebo NIS2?', text: 'Jedna udalosť môže vyžadovať dve samostatné hlásenia. Zistite, ktoré platia.', href: '@reporting/cra-and-nis2' },
      { title: 'Nevyhovujúci produkt tretej strany', text: 'Čo robiť, ak produkt, ktorý predávame, nespĺňa CRA.', href: '@market-surveillance/non-compliant-products' }
    ],
    rolesTitle: 'Vyberte si úlohu',
    rolesText: 'Povinnosti závisia od toho, či je Telekom výrobcom, dovozcom alebo distribútorom produktu. Jedna spoločnosť môže mať viacero úloh.',
    datesTitle: 'Kľúčové termíny a aktuálny stav',
    datesText: 'CRA sa uplatňuje postupne. Povinnosti nahlasovania už platia aj pre produkty na trhu.',
    toolsTitle: 'Interaktívne nástroje',
    toolsText: 'Odpovedzte na niekoľko otázok a získajte prvé posúdenie. Výsledok vždy potvrďte s CRA Compliance Office.',
    guidanceTitle: 'Usmernenia a zdroje',
    guidanceText: 'Oficiálne zdroje, novinky a definície.',
    guidanceTiles: [
      { title: 'Novinky', text: 'Interné novinky o zavádzaní CRA v Telekome.', href: '@guidance/news' },
      { title: 'Oficiálne zdroje', text: 'Právny text, usmernenia Európskej komisie a ENISA, národné orgány.', href: '@guidance/resources' },
      { title: 'Slovník pojmov', text: 'Krátke definície pojmov z CRA.', href: '@guidance/glossary' }
    ],
    contactTitle: 'Nájdite správny kontakt',
    contactText: 'Na koho sa obrátiť v Slovak Telekom a T-Mobile CZ.',
    contactTiles: [
      { title: 'CRA Compliance Office', text: 'Otázky k rozsahu, úlohám, zhode a dokumentácii.', href: '@contact' },
      { title: 'Product Security (PSIRT)', text: 'Nonstop pre zraniteľnosti a incidenty v našich produktoch.', href: '@contact' },
      { title: 'Orgány', text: 'NBÚ / SK-CERT na Slovensku, NÚKIB v Česku, ENISA.', href: '@market-surveillance/authorities' }
    ]
  },

  dates: [
    { date: '2024-12-10', label: 'CRA nadobúda účinnosť.' },
    { date: '2026-06-11', label: 'Uplatňujú sa pravidlá notifikácie orgánov posudzovania zhody (kapitola IV).' },
    { date: '2026-09-11', label: 'Uplatňuje sa nahlasovanie aktívne zneužívaných zraniteľností a závažných incidentov (článok 14) – aj pre produkty už na trhu.' },
    { date: '2027-12-11', label: 'Uplatňujú sa všetky ostatné povinnosti: základné požiadavky, posudzovanie zhody, označenie CE.' }
  ],

  news: [
    { date: '2026-12-07', title: 'Prototyp CRA Hub je pripravený na pripomienky', text: 'Prvá verzia interného portálu k CRA je dostupná v angličtine a slovenčine. Pripomienky posielajte na CRA Compliance Office.' },
    { date: '2026-11-20', title: 'Ostáva jeden rok: zariadenia pod značkou Telekom', text: 'Produkty predávané pod našou značkou musia od 11. decembra 2027 niesť označenie CE podľa CRA. Vlastníci produktov by mali už teraz skontrolovať zmluvy s dodávateľmi.' },
    { date: '2026-09-11', title: 'Povinnosti nahlasovania podľa CRA sa uplatňujú', text: 'Aktívne zneužívané zraniteľnosti a závažné incidenty v našich produktoch treba nahlásiť do 24 hodín. Interný proces PSIRT je pripravený.' },
    { date: '2026-06-11', title: 'Notifikované osoby: pravidlá sa uplatňujú', text: 'Členské štáty môžu notifikovať orgány posudzovania zhody. Produkty triedy II ich budú potrebovať.' }
  ],

  sections: [
    {
      id: 'getting-started', title: 'Začíname', updated: '2026-12-07',
      intro: 'Zistite, či sa CRA vzťahuje na váš produkt, akú úlohu má Telekom, do akej kategórie produkt patrí a ktoré termíny sú dôležité.',
      chooseTitle: 'Vyberte, čo potrebujete',
      extra: '<div class="callout telekom"><p class="callout-title">V Slovak Telekom a T-Mobile CZ</p><p>Pri každom produkte zaznamenajte svoje zdôvodnenie (rozsah, úloha, kategória) do produktovej dokumentácie a zdieľajte ho s CRA Compliance Office. Orgány dohľadu nad trhom sa môžu pýtať, ako sme k záveru dospeli.</p></div>'
    },
    {
      id: 'obligations', title: 'Povinnosti podľa úlohy', updated: '2026-12-07',
      intro: 'CRA ukladá povinnosti hospodárskym subjektom. Telekom môže byť pri jednom produkte výrobcom a pri inom distribútorom.',
      chooseTitle: 'Vyberte si úlohu',
      extra: '<div class="callout"><p class="callout-title">Úloha sa môže zmeniť</p><p>Distribútor alebo dovozca sa stáva výrobcom, ak predáva produkt pod vlastným menom alebo ochrannou známkou, alebo ho podstatne zmení. Ak si nie ste istí, použite <a href="@tools/role-finder">vyhľadávač úlohy</a>.</p></div>'
    },
    {
      id: 'conformity', title: 'Produkt a zhoda', updated: '2026-12-07',
      intro: 'Ako navrhnúť, zdokumentovať a preukázať, že produkt spĺňa CRA – pred uvedením na trh aj po ňom.',
      chooseTitle: 'Životný cyklus produktu'
    },
    {
      id: 'reporting', title: 'Nahlasovanie', updated: '2026-12-07',
      intro: 'Výrobcovia musia nahlasovať aktívne zneužívané zraniteľnosti a závažné incidenty. Zistite, kedy nahlasovať, ako to robiť v Telekome a aké lehoty platia.',
      chooseTitle: 'Vyberte správny postup',
      extra: '<div class="callout warn"><p class="callout-title">Deje sa niečo práve teraz?</p><p>Nečakajte. Ihneď kontaktujte Product Security (PSIRT): <strong>psirt@telekom.example</strong> · linka <strong>+421 2 0000 0000</strong> / <strong>+420 2 0000 0000</strong> [zástupný údaj]. Lehota 24 hodín začína plynúť, keď sa Telekom o udalosti dozvie.</p></div>'
    },
    {
      id: 'market-surveillance', title: 'Dohľad nad trhom', updated: '2026-12-07',
      intro: 'Národné orgány kontrolujú, či produkty na trhu spĺňajú CRA. Zistite, kto to je, čo môžu požadovať a ako Telekom reaguje.',
      chooseTitle: 'Čo potrebujete urobiť?'
    },
    {
      id: 'guidance', title: 'Usmernenia a novinky', updated: '2026-12-07',
      intro: 'Novinky, oficiálne usmernenia, právne predpisy a definície.',
      chooseTitle: 'Zdroje',
      extra: '<div class="callout"><p class="callout-title">Ktorý zdroj má prednosť?</p><p>Záväzné je samotné nariadenie. Vykonávacie a delegované akty Komisie sú záväzné po uverejnení. Usmernenia Komisie, ENISA, národných orgánov aj tento portál sú nezáväzné vysvetlenia.</p></div>'
    },
    { id: 'tools', title: 'Nástroje', nav: false, intro: '' }
  ],

  pages: [
    // ---------------- Začíname ----------------
    {
      id: 'getting-started/scope', section: 'getting-started', updated: '2026-12-07',
      title: 'Vzťahuje sa CRA na môj produkt?',
      summary: 'CRA sa vzťahuje na produkty s digitálnymi prvkami, ktoré sa pripájajú k zariadeniu alebo sieti a sprístupňujú sa na trhu EÚ.',
      keywords: 'rozsah produkt s digitálnymi prvkami pripojenie softvér hardvér SaaS výnimky',
      body: `
<p>Na rýchle posúdenie použite <a href="@tools/scope-check">kontrolu rozsahu</a>. CRA sa uplatňuje, ak sú splnené <strong>všetky tri</strong> podmienky:</p>
<ol class="steps">
  <li><strong>Ide o produkt s digitálnymi prvkami</strong>Softvér alebo hardvér vrátane riešení na diaľkové spracúvanie údajov a softvérové či hardvérové komponenty uvádzané na trh samostatne.</li>
  <li><strong>Má dátové pripojenie</strong>Jeho zamýšľaný účel alebo odôvodnene predvídateľné použitie zahŕňa priame či nepriame, logické alebo fyzické dátové pripojenie k zariadeniu alebo sieti – Wi-Fi, Ethernet, Bluetooth, USB, mobilná sieť alebo cez iné zariadenie.</li>
  <li><strong>Sprístupňuje sa na trhu EÚ</strong>Dodáva sa na distribúciu alebo použitie v rámci obchodnej činnosti – predajom, prenájmom alebo bezplatne.</li>
</ol>
<h2>Čo nepatrí do rozsahu</h2>
<ul>
  <li>Produkty upravené odvetvovými predpismi: zdravotnícke a diagnostické zdravotnícke pomôcky in vitro, motorové vozidlá, civilné letectvo a lodné vybavenie.</li>
  <li>Produkty vyvinuté výlučne na účely národnej bezpečnosti alebo obrany, prípadne na spracúvanie utajovaných skutočností.</li>
  <li>Náhradné diely vyrobené podľa rovnakých špecifikácií ako nahrádzané komponenty.</li>
  <li>Čisté služby, napríklad cloudové služby (SaaS), pokiaľ nie sú <em>riešením na diaľkové spracúvanie údajov</em> produktu – napríklad cloudový backend, bez ktorého aplikácia k routeru nefunguje.</li>
  <li>Slobodný a otvorený softvér, ktorý sa nemonetizuje (nekomerčný).</li>
</ul>
<div class="callout telekom"><p class="callout-title">V Slovak Telekom a T-Mobile CZ</p>
<p>Typické produkty v rozsahu: routery, modemy a set-top boxy pod značkou Telekom, naše zákaznícke aplikácie, inteligentné domáce zariadenia a telefóny, ktoré predávame. Naše telekomunikačné <em>služby</em> spravidla nie sú v rozsahu CRA, vzťahuje sa na ne však NIS2. Pozrite <a href="@obligations/telekom-portfolio">Produkty Telekomu a úlohy</a>.</p>
<p>Dodanie produktu inej právnickej osobe – aj inej spoločnosti skupiny Deutsche Telekom – sa môže považovať za sprístupnenie na trhu.</p></div>
`
    },
    {
      id: 'getting-started/roles', section: 'getting-started', updated: '2026-12-07',
      title: 'Akú úlohu má Telekom?',
      summary: 'Výrobca, dovozca, distribútor alebo len používateľ – úloha určuje povinnosti.',
      keywords: 'úloha hospodársky subjekt výrobca dovozca distribútor používateľ vlastná značka white label',
      body: `
<p>Na rýchle posúdenie použite <a href="@tools/role-finder">vyhľadávač úlohy</a>. Stručne:</p>
<div class="table-scroll"><table>
<thead><tr><th>Úloha</th><th>Kedy má Telekom túto úlohu</th><th>Hlavné povinnosti</th></tr></thead>
<tbody>
<tr><td><a href="@obligations/manufacturers">Výrobca</a></td><td>Produkt vyvíjame, dávame vyvinúť alebo ho predávame pod názvom či ochrannou známkou Telekomu. Aj po podstatnej zmene.</td><td>Všetky: bezpečnosť už v návrhu, posudzovanie zhody, označenie CE, riešenie zraniteľností, nahlasovanie.</td></tr>
<tr><td><a href="@obligations/importers">Dovozca</a></td><td>Ako prví uvádzame na trh EÚ produkt výrobcu mimo EÚ pod jeho značkou.</td><td>Overiť, že výrobca splnil povinnosti, uviesť naše kontaktné údaje, uchovávať dokumenty.</td></tr>
<tr><td><a href="@obligations/distributors">Distribútor</a></td><td>Predávame produkt kúpený v EÚ pod značkou výrobcu.</td><td>Kontroly s náležitou starostlivosťou, zastavenie predaja nevyhovujúcich produktov, odovzdávanie informácií.</td></tr>
<tr><td>Používateľ</td><td>Produkt používame len sami (napr. vybavenie jadrovej siete, kancelárske IT).</td><td>Žiadne povinnosti podľa CRA – CRA však využite pri obstarávaní a uplatňujte NIS2.</td></tr>
</tbody></table></div>
<div class="callout"><p class="callout-title">Vlastná značka = výrobca</p><p>Router vyrobený ODM dodávateľom, ale predávaný v krabici a pod názvom Telekom, robí z Telekomu výrobcu so všetkými povinnosťami.</p></div>
`
    },
    {
      id: 'getting-started/categories', section: 'getting-started', updated: '2026-12-07',
      title: 'Do akej kategórie produkt patrí?',
      summary: 'Bežná, dôležitá trieda I, dôležitá trieda II alebo kritická – kategória určuje postup posudzovania zhody.',
      keywords: 'kategória dôležitý trieda I trieda II kritický príloha III príloha IV router modem firewall čipová karta',
      body: `
<p>Väčšina produktov patrí do <strong>bežnej</strong> kategórie. Produkty, ktorých hlavná funkcia je uvedená v prílohe III alebo IV CRA, sú <strong>dôležité</strong> alebo <strong>kritické</strong> a vyžadujú prísnejšie posudzovanie zhody.</p>
<div class="table-scroll"><table>
<thead><tr><th>Kategória</th><th>Príklady (hlavná funkcia)</th><th>Posudzovanie zhody</th></tr></thead>
<tbody>
<tr><td><span class="badge default">Bežná</span></td><td>Set-top boxy, smart TV, mobilné aplikácie, tlačiarne, hry, väčšina IoT</td><td>Možné vlastné posúdenie (modul A)</td></tr>
<tr><td><span class="badge class1">Dôležitá trieda I</span></td><td><strong>Routery, modemy na pripojenie k internetu, prepínače</strong>; VPN produkty; systémy správy siete; SIEM; operačné systémy; prehliadače; správcovia hesiel; antimalvér; správa identít a prístupu; zavádzače systému; PKI softvér; sieťové rozhrania; bezpečnostné zariadenia inteligentnej domácnosti (zámky, kamery, alarmy, detské pestúnky); virtuálni asistenti inteligentnej domácnosti; pripojené hračky; nositeľné zariadenia na zdravie alebo pre deti; mikroprocesory a mikrokontroléry s bezpečnostnými funkciami</td><td>Modul A len pri plnom uplatnení harmonizovaných noriem, spoločných špecifikácií alebo certifikácie EÚ; inak notifikovaná osoba</td></tr>
<tr><td><span class="badge class2">Dôležitá trieda II</span></td><td>Firewally, systémy detekcie a prevencie prienikov; hypervízory a runtime kontajnerov; mikroprocesory a mikrokontroléry odolné voči neoprávnenej manipulácii</td><td>Notifikovaná osoba (modul B+C alebo H) alebo certifikácia EÚ</td></tr>
<tr><td><span class="badge critical">Kritická</span></td><td>Hardvérové zariadenia s bezpečnostnými schránkami, brány inteligentných meračov, čipové karty a bezpečné prvky</td><td>Certifikácia EÚ, ak ju vyžaduje delegovaný akt; inak ako trieda II</td></tr>
</tbody></table></div>
<div class="callout telekom"><p class="callout-title">V Slovak Telekom a T-Mobile CZ</p><p>Naše domáce routery a modemy pod značkou Telekom sú <strong>dôležité produkty triedy I</strong>. S harmonizovanými normami alebo notifikovanou osobou počítajte včas – pred decembrom 2027 bude kapacita notifikovaných osôb pravdepodobne obmedzená.</p></div>
<p>Technický opis kategórií stanovuje Komisia vo vykonávacom akte. Aktuálnu verziu nájdete v <a href="@guidance/resources">oficiálnych zdrojoch</a>.</p>
`
    },
    {
      id: 'getting-started/dates', section: 'getting-started', updated: '2026-12-07',
      title: 'Ktoré termíny platia?',
      summary: 'CRA sa uplatňuje postupne v rokoch 2024 až 2027.',
      keywords: 'termíny lehoty časová os 2027 2026 prechodné obdobie',
      body: `
<div class="table-scroll"><table>
<thead><tr><th>Dátum</th><th>Čo sa uplatňuje</th></tr></thead>
<tbody>
<tr><td>10. december 2024</td><td>CRA nadobúda účinnosť.</td></tr>
<tr><td>11. jún 2026</td><td>Pravidlá notifikácie orgánov posudzovania zhody (kapitola IV).</td></tr>
<tr><td><strong>11. september 2026</strong></td><td><strong>Povinnosti nahlasovania (článok 14)</strong> pri aktívne zneužívaných zraniteľnostiach a závažných incidentoch.</td></tr>
<tr><td><strong>11. december 2027</strong></td><td>Všetky ostatné povinnosti: základné požiadavky, posudzovanie zhody, EÚ vyhlásenie o zhode, označenie CE.</td></tr>
</tbody></table></div>
<h2>Produkty už na trhu</h2>
<ul>
  <li>Povinnosti nahlasovania sa vzťahujú na <strong>všetky</strong> produkty v rozsahu vrátane tých, ktoré boli uvedené na trh pred 11. decembrom 2027.</li>
  <li>Ostatné povinnosti sa na produkty uvedené na trh pred 11. decembrom 2027 vzťahujú, len ak sa po tomto dátume podstatne zmenia.</li>
  <li>Každý jednotlivý kus uvedený na trh od 11. decembra 2027 musí byť v súlade – model uvedený skôr neoslobodzuje nové dodávky.</li>
</ul>
<div class="callout telekom"><p class="callout-title">V Slovak Telekom a T-Mobile CZ</p><p>Zásoby zariadení dodané nám pred 11. decembrom 2027, ale predané zákazníkom neskôr: overte s CRA Compliance Office, či boli tieto kusy už uvedené na trh.</p></div>
`
    },
    {
      id: 'getting-started/related-legislation', section: 'getting-started', updated: '2026-12-07',
      title: 'Ktoré ďalšie predpisy súvisia s CRA?',
      summary: 'S CRA sa prekrýva NIS2, smernica o rádiových zariadeniach, GDPR, akt o umelej inteligencii a pravidlá zodpovednosti za výrobky.',
      keywords: 'NIS2 RED smernica o rádiových zariadeniach GDPR AI akt zodpovednosť za výrobky akt o kybernetickej bezpečnosti EUCC',
      body: `
<dl>
  <dt>Smernica NIS2 (EÚ) 2022/2555</dt>
  <dd>Vzťahuje sa na Telekom ako prevádzkovateľa elektronických komunikačných sietí a služieb. Pokrýva naše služby a interné systémy; CRA pokrýva produkty, ktoré uvádzame na trh. Slovenská transpozícia: zákon č. 69/2018 Z. z. o kybernetickej bezpečnosti v znení neskorších predpisov; česká transpozícia: zákon o kybernetickej bezpečnosti. Pozrite <a href="@reporting/cra-and-nis2">CRA alebo NIS2?</a></dd>
  <dt>Smernica o rádiových zariadeniach – delegované nariadenie (EÚ) 2022/30</dt>
  <dd>Požiadavky na kybernetickú bezpečnosť rádiových zariadení pripojených na internet (napr. Wi-Fi routery, telefóny) od 1. augusta 2025. Po plnom uplatňovaní CRA ich majú nahradiť požiadavky CRA – overte si aktuálny stav.</dd>
  <dt>Akt o kybernetickej bezpečnosti (EÚ) 2019/881</dt>
  <dd>Európske schémy certifikácie kybernetickej bezpečnosti (napr. EUCC). Certifikáty možno použiť na preukázanie zhody s CRA.</dd>
  <dt>GDPR (EÚ) 2016/679</dt>
  <dd>Bezpečnostné požiadavky CRA podporujú bezpečnosť spracúvania podľa GDPR, ale nenahrádzajú ju.</dd>
  <dt>Akt o umelej inteligencii (EÚ) 2024/1689</dt>
  <dd>Vysokorizikové systémy AI, ktoré spĺňajú základné požiadavky CRA, sa považujú za vyhovujúce požiadavkám aktu o AI na kybernetickú bezpečnosť.</dd>
  <dt>Smernica o zodpovednosti za chybné výrobky (EÚ) 2024/2853</dt>
  <dd>Softvér je výrobok. Chýbajúce bezpečnostné aktualizácie môžu spôsobiť, že výrobok je chybný.</dd>
  <dt>Nariadenie o všeobecnej bezpečnosti výrobkov (EÚ) 2023/988</dt>
  <dd>Pokrýva bezpečnostné riziká spotrebiteľských výrobkov vrátane rizík spôsobených slabinami kybernetickej bezpečnosti.</dd>
</dl>
`
    },

    // ---------------- Povinnosti ----------------
    {
      id: 'obligations/manufacturers', section: 'obligations', updated: '2026-12-07',
      title: 'Výrobca',
      summary: 'Plánovať bezpečnosť od návrhu, preukázať zhodu, podporovať produkt a nahlasovať.',
      keywords: 'výrobca povinnosti článok 13 SBOM obdobie podpory dokumentácia náležitá starostlivosť',
      body: `
<p>Výrobca vyvíja alebo vyrába produkt, prípadne si ho dáva navrhnúť alebo vyrobiť, a predáva ho pod vlastným menom alebo ochrannou známkou.</p>
<h2>Pred uvedením produktu na trh</h2>
<ul>
  <li>Navrhnite, vyviňte a vyrobte ho v súlade so <a href="@conformity/security-requirements">základnými požiadavkami na kybernetickú bezpečnosť</a>.</li>
  <li>Vykonajte a zdokumentujte <a href="@conformity/risk-and-documentation">posúdenie kybernetických rizík</a> a udržiavajte ho aktuálne.</li>
  <li>Postupujte s náležitou starostlivosťou pri komponentoch tretích strán vrátane open source.</li>
  <li>Určte <a href="@conformity/support-and-updates">obdobie podpory</a> a uveďte dátum jeho skončenia.</li>
  <li>Vypracujte technickú dokumentáciu, vykonajte <a href="@conformity/conformity-assessment">posudzovanie zhody</a>, vydajte <a href="@conformity/declaration-and-ce">EÚ vyhlásenie o zhode</a> a umiestnite označenie CE.</li>
  <li>Poskytnite informácie a návod pre používateľa (príloha II) vrátane jedného kontaktného miesta pre zraniteľnosti.</li>
</ul>
<h2>Po uvedení na trh</h2>
<ul>
  <li>Počas celého obdobia podpory účinne riešte zraniteľnosti: SBOM, testovanie, bezplatné bezpečnostné aktualizácie, koordinované zverejňovanie zraniteľností.</li>
  <li><a href="@reporting">Nahlasujte</a> aktívne zneužívané zraniteľnosti a závažné incidenty.</li>
  <li>Zraniteľnosti nájdené v integrovaných komponentoch nahláste tomu, kto ich udržiava.</li>
  <li>Technickú dokumentáciu a vyhlásenie uchovávajte 10 rokov alebo počas obdobia podpory, podľa toho, čo je dlhšie.</li>
  <li>Ak produkt nie je v súlade, prijmite nápravné opatrenia a spolupracujte s orgánmi.</li>
</ul>
<div class="callout telekom"><p class="callout-title">V Slovak Telekom a T-Mobile CZ</p>
<p>Pri zariadeniach vlastnej značky od ODM dodávateľov musí zmluva zabezpečiť: technickú dokumentáciu, SBOM, oznamovanie zraniteľností v dohodnutých hodinách, bezpečnostné aktualizácie počas celého obdobia podpory a súčinnosť pri posudzovaní zhody. Použite zmluvné doložky CRA od Obstarávania [zástupný údaj].</p></div>
`
    },
    {
      id: 'obligations/importers', section: 'obligations', updated: '2026-12-07',
      title: 'Dovozca',
      summary: 'Pred uvedením na trh EÚ overiť produkty z krajín mimo EÚ.',
      keywords: 'dovozca povinnosti článok 19 mimo EÚ',
      body: `
<p>Dovozca uvádza na trh EÚ produkt s menom alebo ochrannou známkou výrobcu usadeného mimo EÚ.</p>
<h2>Pred uvedením produktu na trh overte, že</h2>
<ul>
  <li>výrobca vykonal posudzovanie zhody a vypracoval technickú dokumentáciu;</li>
  <li>produkt má označenie CE a je k nemu priložené EÚ vyhlásenie o zhode (alebo zjednodušené vyhlásenie) a návod;</li>
  <li>sú uvedené kontaktné údaje výrobcu a kontaktné miesto pre zraniteľnosti.</li>
</ul>
<h2>Ďalej</h2>
<ul>
  <li>Na produkte, obale alebo sprievodnom dokumente uveďte meno, ochrannú známku a poštovú aj elektronickú adresu Telekomu.</li>
  <li>Produkt, o ktorom sa domnievate, že nie je v súlade, neuvádzajte na trh – informujte výrobcu a pri významnom kybernetickom riziku aj orgán dohľadu nad trhom.</li>
  <li>Keď sa dozviete o zraniteľnosti, bez zbytočného odkladu informujte výrobcu.</li>
  <li>Kópiu EÚ vyhlásenia o zhode uchovávajte 10 rokov alebo počas obdobia podpory, podľa toho, čo je dlhšie.</li>
</ul>
<div class="callout"><p class="callout-title">Vlastná značka?</p><p>Ak produkt predávame pod názvom Telekom, nie sme dovozca, ale <a href="@obligations/manufacturers">výrobca</a>.</p></div>
`
    },
    {
      id: 'obligations/distributors', section: 'obligations', updated: '2026-12-07',
      title: 'Distribútor',
      summary: 'Kontroly s náležitou starostlivosťou pred predajom a vedieť, kedy prestať.',
      keywords: 'distribútor povinnosti článok 20 predajňa e-shop maloobchod telefóny',
      body: `
<p>Distribútor sprístupňuje produkt na trhu bez toho, aby bol jeho výrobcom alebo dovozcom – typicky naše predajne, e-shop a firemný predaj značiek tretích strán.</p>
<h2>Pred sprístupnením produktu overte, že</h2>
<ul>
  <li>má označenie CE (od 11. decembra 2027);</li>
  <li>je k nemu priložené EÚ vyhlásenie o zhode (alebo zjednodušené), informácie a návod v jazyku, ktorému zákazníci rozumejú;</li>
  <li>výrobca a dovozca uviedli svoje mená a kontaktné údaje.</li>
</ul>
<h2>Zastaviť a informovať</h2>
<ul>
  <li>Nepredávajte produkt, o ktorom sa domnievate, že nie je v súlade. Informujte výrobcu a pri významnom riziku aj orgán dohľadu nad trhom.</li>
  <li>Keď sa dozviete o zraniteľnosti, bez zbytočného odkladu informujte výrobcu.</li>
  <li>Ak výrobca ukončil činnosť a nemôže plniť povinnosti, informujte orgán a podľa možnosti aj používateľov.</li>
</ul>
<div class="callout telekom"><p class="callout-title">V Slovak Telekom a T-Mobile CZ</p><p>Category management kontroluje označenie CE a dokumentáciu pri zaradení produktu do ponuky. Zamestnanci predajní a e-shopu: ak zistíte chýbajúce označenie alebo dokumenty, kontaktujte CRA Compliance Office – pozrite <a href="@market-surveillance/non-compliant-products">nevyhovujúce produkty</a>.</p></div>
`
    },
    {
      id: 'obligations/authorised-representatives', section: 'obligations', updated: '2026-12-07',
      title: 'Splnomocnený zástupca',
      summary: 'Koná za výrobcu na základe písomného splnomocnenia.',
      keywords: 'splnomocnený zástupca splnomocnenie mandát',
      body: `
<p>Výrobca môže písomným splnomocnením vymenovať splnomocneného zástupcu v EÚ. Zástupca môže napríklad:</p>
<ul>
  <li>uchovávať EÚ vyhlásenie o zhode a technickú dokumentáciu k dispozícii orgánom 10 rokov alebo počas obdobia podpory;</li>
  <li>na žiadosť poskytovať orgánom informácie a dokumentáciu;</li>
  <li>spolupracovať s orgánmi pri nápravných opatreniach.</li>
</ul>
<p>Výrobca nemôže preniesť povinnosti týkajúce sa návrhu (základné požiadavky) ani vypracovanie technickej dokumentácie.</p>
<div class="callout telekom"><p class="callout-title">V Slovak Telekom a T-Mobile CZ</p><p>Telekom bežne nekoná ako splnomocnený zástupca. Ak vás o to dodávateľ požiada, pred podpisom zapojte Legal &amp; Regulatory Affairs.</p></div>
`
    },
    {
      id: 'obligations/open-source', section: 'obligations', updated: '2026-12-07',
      title: 'Open source',
      summary: 'Používanie open-source komponentov a režim správcov open-source softvéru.',
      keywords: 'open source FOSS správca komponent náležitá starostlivosť',
      body: `
<h2>Open source v našich produktoch</h2>
<p>Keď Telekom integruje open-source komponenty do produktu, zodpovedá ako výrobca za celý produkt. Musíte:</p>
<ul>
  <li>postupovať s náležitou starostlivosťou pri výbere komponentov (údržba, známe zraniteľnosti, licencia);</li>
  <li>uviesť ich v SBOM a sledovať ich zraniteľnosti;</li>
  <li>nájdené zraniteľnosti nahlásiť správcom projektu a podľa možnosti zdieľať opravy.</li>
</ul>
<h2>Správcovia open-source softvéru</h2>
<p>Organizácie, ktoré systematicky podporujú open-source softvér určený na komerčné použitie (napr. nadácie), sú <em>správcami open-source softvéru</em>. Majú zjednodušený režim: politiku kybernetickej bezpečnosti, spoluprácu s orgánmi a nahlasovanie v rozsahu svojej účasti. Nemožno im uložiť pokutu.</p>
<h2>Mimo rozsahu</h2>
<p>Nekomerčný vývoj open source vrátane príspevkov inžinierov Telekomu do projektov, ktoré nemonetizujeme, nepatrí pod CRA.</p>
`
    },
    {
      id: 'obligations/telekom-portfolio', section: 'obligations', updated: '2026-12-07',
      title: 'Produkty Telekomu a úlohy',
      summary: 'Orientačné úlohy a kategórie typických produktov Slovak Telekom a T-Mobile CZ.',
      keywords: 'portfólio telekom router set-top box aplikácia smartfón inteligentná domácnosť firewall firemní zákazníci',
      body: `
<p>Tabuľka slúži na prvú orientáciu. Každý produkt treba posúdiť samostatne – použite <a href="@tools/scope-check">kontrolu rozsahu</a> a <a href="@tools/role-finder">vyhľadávač úlohy</a> a výsledok potvrďte s CRA Compliance Office.</p>
<div class="table-scroll"><table>
<thead><tr><th>Typ produktu</th><th>Pravdepodobná úloha</th><th>Pravdepodobná kategória</th><th>Poznámka</th></tr></thead>
<tbody>
<tr><td>Domáci router / modem pod značkou Telekom (od ODM)</td><td>Výrobca</td><td><span class="badge class1">Trieda I</span></td><td>Vlastná značka. Harmonizované normy alebo notifikovaná osoba.</td></tr>
<tr><td>TV set-top box pod značkou Telekom</td><td>Výrobca</td><td><span class="badge default">Bežná</span></td><td>Overte, či nefunguje aj ako router alebo centrála inteligentnej domácnosti.</td></tr>
<tr><td>Zákaznícke aplikácie (samoobsluha, TV, smart home)</td><td>Výrobca</td><td><span class="badge default">Bežná</span></td><td>Backend môže byť riešením na diaľkové spracúvanie údajov a patriť do rozsahu spolu s aplikáciou.</td></tr>
<tr><td>Telefóny, tablety, nositeľné zariadenia tretích strán</td><td>Distribútor (dovozca pri nákupe priamo od výrobcu mimo EÚ)</td><td>Rôzne</td><td>Nositeľné zariadenia pre deti alebo na zdravie sú trieda I.</td></tr>
<tr><td>Zariadenia inteligentnej domácnosti (kamery, zámky, alarmy)</td><td>Distribútor / dovozca, pri vlastnej značke výrobca</td><td><span class="badge class1">Trieda I</span></td><td>Bezpečnostné funkcie ich zaraďujú do triedy I.</td></tr>
<tr><td>Bezpečnostné zariadenia pre firemných zákazníkov (firewally)</td><td>Distribútor, pri vlastnej značke výrobca</td><td><span class="badge class2">Trieda II</span></td><td>Spravované služby postavené na nich sú služby (NIS2).</td></tr>
<tr><td>VPN klienti pre firemných zákazníkov</td><td>Distribútor, pri vlastnej značke výrobca</td><td><span class="badge class1">Trieda I</span></td><td></td></tr>
<tr><td>SIM karty / eSIM</td><td>Na posúdenie</td><td><span class="badge critical">Kritická?</span></td><td>Čipové karty a bezpečné prvky sú uvedené ako kritické. Právne posúdenie prebieha [zástupný údaj].</td></tr>
<tr><td>Jadrová sieť a IT používané len interne</td><td>Používateľ</td><td>–</td><td>Bez povinností podľa CRA; platí NIS2. Od dodávateľov požadujte súlad s CRA.</td></tr>
<tr><td>Čisté telekomunikačné a cloudové služby</td><td>Mimo rozsahu CRA</td><td>–</td><td>Platí NIS2.</td></tr>
</tbody></table></div>
<div class="callout warn"><p class="callout-title">Len orientačne</p><p>Táto tabuľka je príkladom pre prototyp a neprešla právnou kontrolou.</p></div>
`
    },

    // ---------------- Produkt a zhoda ----------------
    {
      id: 'conformity/security-requirements', section: 'conformity', updated: '2026-12-07',
      title: 'Základné požiadavky na kybernetickú bezpečnosť',
      summary: 'Čo musí spĺňať produkt a riešenie zraniteľností u výrobcu (príloha I).',
      keywords: 'základné požiadavky príloha I bezpečné predvolené nastavenie aktualizácie šifrovanie plocha útoku SBOM riešenie zraniteľností',
      body: `
<h2>Vlastnosti produktu (príloha I, časť I)</h2>
<p>Na základe posúdenia rizík musí produkt:</p>
<ul>
  <li>byť uvedený na trh bez známych zneužiteľných zraniteľností;</li>
  <li>mať bezpečnú predvolenú konfiguráciu s možnosťou obnovenia pôvodného stavu;</li>
  <li>umožniť odstránenie zraniteľností bezpečnostnými aktualizáciami – podľa potreby predvolene automatickými, s možnosťou odmietnutia;</li>
  <li>chrániť pred neoprávneným prístupom (autentifikácia, správa identít a prístupu) a hlásiť možný neoprávnený prístup;</li>
  <li>chrániť dôvernosť údajov, napríklad najmodernejším šifrovaním;</li>
  <li>chrániť integritu údajov, príkazov, programov a konfigurácie;</li>
  <li>spracúvať len nevyhnutné údaje (minimalizácia údajov);</li>
  <li>chrániť dostupnosť základných funkcií vrátane odolnosti voči útokom na odopretie služby;</li>
  <li>minimalizovať svoj negatívny vplyv na iné zariadenia a siete;</li>
  <li>obmedziť plochu útoku vrátane externých rozhraní;</li>
  <li>znižovať dosah incidentov mechanizmami na zmierňovanie zneužitia;</li>
  <li>zaznamenávať a monitorovať relevantnú vnútornú činnosť s možnosťou odmietnutia;</li>
  <li>umožniť používateľom bezpečne a jednoducho vymazať všetky údaje a nastavenia a podľa možnosti údaje preniesť.</li>
</ul>
<h2>Riešenie zraniteľností (príloha I, časť II)</h2>
<ul>
  <li>Identifikovať a dokumentovať komponenty a zraniteľnosti vrátane strojovo čitateľného SBOM aspoň pre závislosti najvyššej úrovne.</li>
  <li>Zraniteľnosti odstraňovať bez odkladu, bezpečnostnými aktualizáciami oddelene od funkčných, ak je to technicky možné.</li>
  <li>Pravidelne testovať a preverovať bezpečnosť.</li>
  <li>Po vydaní aktualizácie zverejniť informácie o opravených zraniteľnostiach.</li>
  <li>Mať politiku koordinovaného zverejňovania zraniteľností a kontaktnú adresu na hlásenia.</li>
  <li>Aktualizácie distribuovať bezpečne, bezplatne a s informačnými správami.</li>
</ul>
<div class="callout telekom"><p class="callout-title">V Slovak Telekom a T-Mobile CZ</p><p>Namapujte tieto požiadavky na katalóg bezpečnostných požiadaviek Deutsche Telekom a proces PSA [zástupný údaj], aby tímy neudržiavali dva zoznamy.</p></div>
`
    },
    {
      id: 'conformity/risk-and-documentation', section: 'conformity', updated: '2026-12-07',
      title: 'Posúdenie rizík a technická dokumentácia',
      summary: 'Dôkazy, ktoré ukazujú, ako produkt spĺňa požiadavky.',
      keywords: 'posúdenie rizík technická dokumentácia príloha VII',
      body: `
<h2>Posúdenie kybernetických rizík</h2>
<p>Posúďte riziká vo fázach plánovania, návrhu, vývoja, výroby, dodania a údržby. Zohľadnite zamýšľaný účel, odôvodnene predvídateľné použitie, prevádzkové prostredie a chránené aktíva. Vysvetlite, ako sa uplatňuje každá základná požiadavka – alebo prečo sa neuplatňuje.</p>
<h2>Technická dokumentácia (príloha VII)</h2>
<ul>
  <li>Všeobecný opis: účel, verzie softvéru, fotografie alebo ilustrácie, informácie pre používateľa.</li>
  <li>Procesy návrhu, vývoja, výroby a riešenia zraniteľností vrátane SBOM a politiky zverejňovania zraniteľností.</li>
  <li>Posúdenie kybernetických rizík.</li>
  <li>Informácie použité na určenie obdobia podpory.</li>
  <li>Uplatnené harmonizované normy, spoločné špecifikácie alebo certifikačné schémy.</li>
  <li>Protokoly o skúškach.</li>
  <li>Kópia EÚ vyhlásenia o zhode.</li>
</ul>
<p>Dokumentáciu udržiavajte aktuálnu počas obdobia podpory a najmenej 10 rokov od uvedenia na trh.</p>
<div class="callout telekom"><p class="callout-title">V Slovak Telekom a T-Mobile CZ</p><p>Technický spis CRA ukladajte do úložiska produktovej dokumentácie [zástupný údaj]. Pri ODM produktoch dodá väčšinu obsahu dodávateľ – vlastník produktu kontroluje úplnosť.</p></div>
`
    },
    {
      id: 'conformity/support-and-updates', section: 'conformity', updated: '2026-12-07',
      title: 'Obdobie podpory a bezpečnostné aktualizácie',
      summary: 'Vo väčšine prípadov aspoň päť rokov riešenia zraniteľností.',
      keywords: 'obdobie podpory 5 rokov 10 rokov bezpečnostné aktualizácie koniec podpory',
      body: `
<ul>
  <li>Obdobie podpory musí zodpovedať očakávanej dobe používania produktu a trvať <strong>najmenej päť rokov</strong> – okrem prípadov, keď sa očakáva kratšie používanie.</li>
  <li>Dátum skončenia (aspoň mesiac a rok) musí byť jasne uvedený pri kúpe.</li>
  <li>Každá bezpečnostná aktualizácia musí zostať dostupná najmenej 10 rokov od vydania alebo do konca obdobia podpory, ak je dlhšie.</li>
  <li>Bezpečnostné aktualizácie musia byť bezplatné.</li>
</ul>
<div class="callout telekom"><p class="callout-title">V Slovak Telekom a T-Mobile CZ</p><p>Routery a set-top boxy zostávajú u zákazníkov často mnoho rokov. Zosúlaďte deklarované obdobie podpory s očakávanou dobou prenájmu a záväzkom dodávateľa k aktualizáciám a uveďte ho na stránke produktu a v e-shope.</p></div>
`
    },
    {
      id: 'conformity/conformity-assessment', section: 'conformity', updated: '2026-12-07',
      title: 'Výber postupu posudzovania zhody',
      summary: 'Vlastné posúdenie alebo notifikovaná osoba – podľa kategórie produktu.',
      keywords: 'posudzovanie zhody modul A B C H notifikovaná osoba harmonizované normy EUCC certifikácia',
      body: `
<div class="table-scroll"><table>
<thead><tr><th>Kategória</th><th>Možné postupy</th></tr></thead>
<tbody>
<tr><td><span class="badge default">Bežná</span></td><td>Modul A – vnútorná kontrola (vlastné posúdenie)</td></tr>
<tr><td><span class="badge class1">Trieda I</span></td><td>Modul A <em>len ak</em> sa v plnom rozsahu uplatnia harmonizované normy, spoločné špecifikácie alebo certifikácia EÚ (aspoň „pokročilá“). Inak modul B+C alebo H.</td></tr>
<tr><td><span class="badge class2">Trieda II</span></td><td>Modul B+C (EÚ skúška typu + vnútorná kontrola výroby), modul H (úplné zabezpečenie kvality) alebo certifikácia EÚ (aspoň „pokročilá“).</td></tr>
<tr><td><span class="badge critical">Kritická</span></td><td>Certifikácia EÚ, ak ju vyžaduje delegovaný akt; inak ako trieda II.</td></tr>
</tbody></table></div>
<h2>Normy a predpoklad zhody</h2>
<p>Pri produktoch, ktoré spĺňajú harmonizované normy uverejnené v Úradnom vestníku, sa predpokladá súlad s príslušnými požiadavkami. Európske normalizačné organizácie (CEN, CENELEC, ETSI) ich pripravujú. Kým nebudú k dispozícii, zdokumentujte, ako každú požiadavku spĺňate priamo.</p>
<h2>Notifikované osoby</h2>
<p>Notifikované osoby sú uvedené v databáze NANDO Európskej komisie. Rezervujte si ich včas.</p>
`
    },
    {
      id: 'conformity/declaration-and-ce', section: 'conformity', updated: '2026-12-07',
      title: 'EÚ vyhlásenie o zhode a označenie CE',
      summary: 'Formálne vyhlásenie výrobcu, že produkt spĺňa CRA.',
      keywords: 'vyhlásenie o zhode označenie CE príloha V príloha VI',
      body: `
<h2>EÚ vyhlásenie o zhode</h2>
<p>Vyhlásenie (príloha V) potvrdzuje splnenie základných požiadaviek. K produktu možno priložiť zjednodušené vyhlásenie (príloha VI) s odkazom na úplné znenie. Ak sa uplatňuje viac predpisov EÚ, vydajte jedno vyhlásenie pokrývajúce všetky.</p>
<h2>Označenie CE</h2>
<ul>
  <li>Umiestnite ho viditeľne, čitateľne a neodstrániteľne na produkt, alebo na obal a vyhlásenie, ak to nie je možné.</li>
  <li>Pri softvéri ho uveďte vo vyhlásení alebo na webovej stránke sprevádzajúcej produkt.</li>
  <li>Ak sa zúčastnila notifikovaná osoba, pripojte jej identifikačné číslo.</li>
</ul>
<p>Označenie CE je vyhlásenie výrobcu o súlade – nie záruka, že produkt nemá zraniteľnosti.</p>
`
    },
    {
      id: 'conformity/after-market', section: 'conformity', updated: '2026-12-07',
      title: 'Po uvedení na trh',
      summary: 'Povinnosti trvajú počas celého obdobia podpory.',
      keywords: 'po uvedení na trh monitorovanie podstatná zmena koniec podpory',
      body: `
<ul>
  <li>Počas obdobia podpory sledujte a odstraňujte zraniteľnosti a dodávajte bezpečnostné aktualizácie.</li>
  <li><a href="@reporting">Nahlasujte</a> aktívne zneužívané zraniteľnosti a závažné incidenty.</li>
  <li>Posúďte každú zmenu: podstatná zmena môže vyžadovať nové posudzovanie zhody.</li>
  <li>Technickú dokumentáciu a vyhlásenie udržiavajte aktuálne a dostupné.</li>
  <li>Informujte používateľov, keď sa blíži koniec obdobia podpory.</li>
  <li>Ak sa ukáže, že produkt nie je v súlade, prijmite nápravné opatrenia – až po stiahnutie z trhu alebo od používateľov.</li>
</ul>
<div class="callout"><p class="callout-title">Čo je podstatná zmena?</p><p>Zmena po uvedení na trh, ktorá ovplyvňuje súlad so základnými požiadavkami alebo mení zamýšľaný účel. Bezpečnostné aktualizácie, ktoré len znižujú riziko, spravidla nie sú podstatnou zmenou.</p></div>
`
    },

    // ---------------- Nahlasovanie ----------------
    {
      id: 'reporting/do-i-need-to-report', section: 'reporting', updated: '2026-12-07',
      title: 'Musím podať hlásenie podľa CRA?',
      summary: 'Výrobcovia nahlasujú aktívne zneužívané zraniteľnosti a závažné incidenty týkajúce sa ich produktov.',
      keywords: 'aktívne zneužívaná zraniteľnosť závažný incident hlásenie článok 14 dobrovoľné',
      body: `
<h2>Povinné hlásenia (výrobcovia)</h2>
<dl>
  <dt>Aktívne zneužívaná zraniteľnosť</dt>
  <dd>Existujú spoľahlivé dôkazy, že škodlivý aktér zneužil zraniteľnosť v našom produkte bez povolenia vlastníka systému.</dd>
  <dt>Závažný incident</dt>
  <dd>Incident ovplyvňujúci bezpečnosť nášho produktu, ktorý a) ovplyvňuje alebo môže ovplyvniť jeho schopnosť chrániť dostupnosť, pravosť, integritu alebo dôvernosť citlivých alebo dôležitých údajov či funkcií, alebo b) viedol alebo môže viesť k zavedeniu či spusteniu škodlivého kódu v produkte alebo v systémoch používateľov.</dd>
</dl>
<p>Hlásenia sa podávajú cez jednotnú platformu EÚ na podávanie správ, ktorú prevádzkuje ENISA, CSIRT určenému ako koordinátor v členskom štáte hlavnej prevádzkarne výrobcu – na Slovensku pre Slovak Telekom, v Česku pre T-Mobile CZ.</p>
<h2>Nie je povinné hlásenie</h2>
<ul>
  <li>Zraniteľnosť bez dôkazov o zneužití – odstráňte ju v rámci bežného riešenia zraniteľností.</li>
  <li>Produkty, pri ktorých je Telekom len dovozcom alebo distribútorom – namiesto toho informujte výrobcu.</li>
</ul>
<p>Zraniteľnosti, incidenty a kybernetické hrozby môže dobrovoľne nahlásiť ktokoľvek.</p>
<div class="callout telekom"><p class="callout-title">Nie ste si istí?</p><p>Aj tak to nahláste PSIRT. O tom, či je potrebné hlásenie podľa CRA, rozhoduje PSIRT – nie ten, kto udalosť zistí. Pozrite <a href="@reporting/internal-process">ako nahlasovať v Telekome</a>.</p></div>
`
    },
    {
      id: 'reporting/internal-process', section: 'reporting', updated: '2026-12-07',
      title: 'Ako nahlasovať v Telekome',
      summary: 'Interný proces od zistenia po záverečnú správu.',
      keywords: 'interný proces PSIRT eskalácia hlásenie Telekom linka',
      body: `
<div class="callout warn"><p class="callout-title">Navrhovaný proces – prototyp</p><p>Úlohy a kontakty nižšie sú zástupné údaje, kým proces nebude schválený.</p></div>
<ol class="steps">
  <li><strong>Okamžite eskalujte</strong>Ktokoľvek sa dozvie o možnom zneužití zraniteľnosti alebo bezpečnostnom incidente v produkte Telekomu (od zákazníkov, dodávateľov, výskumníkov, SOC alebo z médií), kontaktuje PSIRT: <strong>psirt@telekom.example</strong>, linka +421 2 0000 0000 / +420 2 0000 0000 [zástupný údaj]. Nečakajte na istotu.</li>
  <li><strong>Triáž (PSIRT, v priebehu hodín)</strong>Je produkt v rozsahu CRA? Je Telekom výrobcom? Je zraniteľnosť aktívne zneužívaná alebo je incident závažný? PSIRT zaznamená čas, kedy sa Telekom o udalosti dozvedel.</li>
  <li><strong>Včasné varovanie – do 24 hodín</strong>CRA Compliance Office podá včasné varovanie cez jednotnú platformu s podkladmi od PSIRT a vlastníka produktu.</li>
  <li><strong>Oznámenie – do 72 hodín</strong>Údaje o produkte, zraniteľnosti alebo incidente a o opatreniach prijatých alebo dostupných používateľom.</li>
  <li><strong>Informujte používateľov</strong>Vlastník produktu a Komunikácia informujú dotknutých zákazníkov a podľa potreby verejnosť o probléme a o tom, čo môžu urobiť.</li>
  <li><strong>Záverečná správa</strong>Do 14 dní od sprístupnenia opravy (zraniteľnosť) alebo do jedného mesiaca od oznámenia (incident).</li>
  <li><strong>Súbežne overte NIS2</strong>Ak sú zasiahnuté aj naše služby alebo sieť, tím Security Operations overí nahlasovanie podľa NIS2. Pozrite <a href="@reporting/cra-and-nis2">CRA alebo NIS2?</a></li>
</ol>
<div class="callout telekom"><p class="callout-title">Produkty tretích strán</p><p>Ak sme dovozca alebo distribútor, PSIRT bez zbytočného odkladu informuje výrobcu a pri významnom riziku aj orgán dohľadu nad trhom.</p></div>
`
    },
    {
      id: 'reporting/deadlines', section: 'reporting', updated: '2026-12-07',
      title: 'Lehoty a požadované informácie',
      summary: '24 hodín – 72 hodín – 14 dní alebo jeden mesiac. Vypočítajte si lehoty.',
      keywords: 'lehoty 24 hodín 72 hodín 14 dní jeden mesiac včasné varovanie oznámenie záverečná správa kalkulačka',
      body: `
<div class="deadline-chips"><div><strong>24 h</strong><span>Včasné varovanie</span></div><div><strong>72 h</strong><span>Oznámenie</span></div><div><strong>14 dní</strong><span>Záverečná správa – zraniteľnosť, od sprístupnenia opravy</span></div><div><strong>1 mesiac</strong><span>Záverečná správa – incident, od oznámenia</span></div></div>
<p>Lehota začína plynúť, keď sa výrobca <strong>dozvie</strong> o udalosti – nie keď sa skončí vyšetrovanie. Lehoty sa počítajú v kalendárnych hodinách vrátane víkendov a sviatkov.</p>
<div data-tool="deadline-calculator"></div>
<h2>Čo uviesť</h2>
<details><summary>Aktívne zneužívaná zraniteľnosť</summary><div>
<ul>
<li><strong>Včasné varovanie (24 h):</strong> že k zneužitiu došlo a členské štáty, kde je produkt dostupný, ak sú známe.</li>
<li><strong>Oznámenie (72 h):</strong> informácie o produkte, všeobecná povaha zneužitia a zraniteľnosti, prijaté nápravné alebo zmierňujúce opatrenia a opatrenia pre používateľov, citlivosť informácií.</li>
<li><strong>Záverečná správa (14 dní od opravy):</strong> opis vrátane závažnosti a dosahu, informácie o škodlivom aktérovi, ak sú dostupné, a podrobnosti o bezpečnostnej aktualizácii alebo iných opatreniach.</li>
</ul></div></details>
<details><summary>Závažný incident</summary><div>
<ul>
<li><strong>Včasné varovanie (24 h):</strong> či je podozrenie, že incident spôsobilo protiprávne alebo škodlivé konanie, a dotknuté členské štáty, ak sú známe.</li>
<li><strong>Oznámenie (72 h):</strong> povaha incidentu, prvotné posúdenie, prijaté nápravné opatrenia a opatrenia pre používateľov, citlivosť informácií.</li>
<li><strong>Záverečná správa (1 mesiac od oznámenia):</strong> podrobný opis vrátane závažnosti a dosahu, typ hrozby alebo základná príčina, uplatnené a prebiehajúce zmierňujúce opatrenia.</li>
</ul></div></details>
`
    },
    {
      id: 'reporting/cra-and-nis2', section: 'reporting', updated: '2026-12-07',
      title: 'CRA alebo NIS2?',
      summary: 'Jedna udalosť môže vyžadovať dve samostatné hlásenia.',
      keywords: 'NIS2 významný incident základný subjekt obe hlásenia',
      body: `
<p>Telekom má povinnosti podľa oboch režimov. Lehoty sú podobné, ale spúšťače a adresáti sa líšia.</p>
<div class="table-scroll"><table>
<thead><tr><th></th><th>CRA</th><th>NIS2</th></tr></thead>
<tbody>
<tr><td>Úloha Telekomu</td><td>Výrobca produktu</td><td>Základný subjekt (elektronické komunikácie)</td></tr>
<tr><td>Spúšťač</td><td>Aktívne zneužívaná zraniteľnosť alebo závažný incident týkajúci sa <em>produktu</em></td><td>Významný incident ovplyvňujúci naše <em>služby</em> alebo sieť</td></tr>
<tr><td>Lehoty</td><td>24 h · 72 h · 14 dní / 1 mesiac</td><td>24 h · 72 h · 1 mesiac</td></tr>
<tr><td>Kam</td><td>Jednotná platforma EÚ → CSIRT koordinátor</td><td>Národný CSIRT / orgán (SK: NBÚ, CZ: NÚKIB)</td></tr>
</tbody></table></div>
<div class="callout telekom"><p class="callout-title">Príklad</p><p>Útočníci zneužijú zraniteľnosť v našich routeroch pod značkou Telekom a použijú ich na narušenie našej širokopásmovej služby. Môže ísť o hlásenie podľa CRA (zneužívaná zraniteľnosť v našom produkte) <em>aj</em> o hlásenie podľa NIS2 (významný incident ovplyvňujúci našu službu). PSIRT a Security Operations koordinujú obe.</p></div>
`
    },
    {
      id: 'reporting/reporting-faq', section: 'reporting', updated: '2026-12-07',
      title: 'Otázky a odpovede k nahlasovaniu',
      summary: 'Časté otázky o hláseniach podľa CRA.',
      keywords: 'FAQ otázky víkend neúplné informácie staré produkty komponent',
      body: `
<details><summary>Nahlasujeme aj pri produktoch predaných pred 11. decembrom 2027?</summary><div><p>Áno. Povinnosti nahlasovania sa od 11. septembra 2026 vzťahujú na všetky produkty v rozsahu na trhu bez ohľadu na to, kedy boli uvedené na trh.</p></div></details>
<details><summary>Kedy presne začína plynúť lehota 24 hodín?</summary><div><p>Keď sa Telekom ako výrobca dozvie o aktívne zneužívanej zraniteľnosti alebo závažnom incidente – zvyčajne keď má PSIRT spoľahlivé informácie, nie až po skončení vyšetrovania.</p></div></details>
<details><summary>Čo ak po 24 hodinách ešte nevieme všetko?</summary><div><p>Nahláste, čo viete. Včasné varovanie je zámerne stručné; podrobnosti nasledujú v oznámení a záverečnej správe.</p></div></details>
<details><summary>Zraniteľnosť je v komponente tretej strany. Nahlasujeme aj tak?</summary><div><p>Áno, ak je aktívne zneužívaná v našom produkte. Informujte aj správcu komponentu.</p></div></details>
<details><summary>Počítajú sa víkendy a sviatky?</summary><div><p>Áno. Lehoty sa počítajú v kalendárnych hodinách. PSIRT a CRA Compliance Office majú pohotovostný rozpis [zástupný údaj].</p></div></details>
<details><summary>Musíme informovať zákazníkov?</summary><div><p>Áno. Výrobca musí po tom, čo sa o udalosti dozvie, informovať dotknutých používateľov – a podľa potreby verejnosť – o probléme a o opatreniach, ktoré môžu prijať.</p></div></details>
`
    },

    // ---------------- Dohľad nad trhom ----------------
    {
      id: 'market-surveillance/authorities', section: 'market-surveillance', updated: '2026-12-07',
      title: 'Orgány na Slovensku a v Česku',
      summary: 'Kto dohliada na CRA a prijíma hlásenia.',
      keywords: 'orgány NBÚ SK-CERT NÚKIB ENISA orgán dohľadu nad trhom CSIRT',
      body: `
<div class="table-scroll"><table>
<thead><tr><th></th><th>Slovensko (Slovak Telekom)</th><th>Česko (T-Mobile CZ)</th></tr></thead>
<tbody>
<tr><td>Dohľad nad trhom</td><td>Národný bezpečnostný úrad (NBÚ)</td><td>Na potvrdenie – predpokladá sa NÚKIB [zástupný údaj]</td></tr>
<tr><td>CSIRT koordinátor pre hlásenia podľa CRA</td><td>SK-CERT (NBÚ)</td><td>Na potvrdenie – predpokladá sa NÚKIB [zástupný údaj]</td></tr>
<tr><td>Oficiálne usmernenia</td><td><a href="https://cra.nbu.gov.sk/" target="_blank" rel="noopener">cra.nbu.gov.sk</a></td><td><a href="https://nukib.gov.cz/" target="_blank" rel="noopener">nukib.gov.cz</a></td></tr>
</tbody></table></div>
<p>Na úrovni EÚ prevádzkuje jednotnú platformu na podávanie správ ENISA a dohľad nad trhom koordinuje Komisia.</p>
<div class="callout telekom"><p class="callout-title">Komunikácia s orgánmi</p><p>S orgánmi vo veciach CRA komunikujú len Legal &amp; Regulatory Affairs a CRA Compliance Office. Akúkoľvek žiadosť, ktorú dostanete, im ihneď postúpte.</p></div>
`
    },
    {
      id: 'market-surveillance/inspections', section: 'market-surveillance', updated: '2026-12-07',
      title: 'Žiadosti a kontroly',
      summary: 'Čo môžu orgány požadovať a ako Telekom reaguje.',
      keywords: 'kontrola žiadosť dokumentácia hodnotenie sweep',
      body: `
<p>Orgány dohľadu nad trhom môžu:</p>
<ul>
  <li>požadovať EÚ vyhlásenie o zhode, technickú dokumentáciu a ďalšie informácie;</li>
  <li>hodnotiť produkt vrátane skúšania vzoriek;</li>
  <li>vykonávať koordinované kontroly („sweeps“) v celej EÚ;</li>
  <li>vyžadovať nápravné opatrenia, obmedziť, stiahnuť produkty z trhu alebo od používateľov.</li>
</ul>
<h2>Keď príde žiadosť</h2>
<ol class="steps">
  <li><strong>Postúpte ju</strong>Ihneď ju pošlite Legal &amp; Regulatory Affairs a CRA Compliance Office. Neodpovedajte sami.</li>
  <li><strong>Zhromaždite dokumenty</strong>Vlastník produktu poskytne technický spis a vyhlásenie v internej lehote.</li>
  <li><strong>Odpovedzte</strong>Legal &amp; Regulatory Affairs odpovie v lehote určenej orgánom.</li>
</ol>
`
    },
    {
      id: 'market-surveillance/measures-and-penalties', section: 'market-surveillance', updated: '2026-12-07',
      title: 'Nápravné opatrenia a sankcie',
      summary: 'Od nápravných opatrení po pokuty do 15 miliónov eur alebo 2,5 % obratu.',
      keywords: 'sankcie pokuty nápravné opatrenia stiahnutie z trhu',
      body: `
<h2>Nápravné opatrenia</h2>
<p>Ak produkt nie je v súlade, orgán vyzve hospodársky subjekt, aby ho v stanovenej lehote uviedol do súladu, stiahol z trhu alebo od používateľov. Ak sa tak nestane, orgán môže produkt obmedziť alebo zakázať.</p>
<h2>Maximálne pokuty</h2>
<div class="table-scroll"><table>
<thead><tr><th>Porušenie</th><th>Do výšky</th></tr></thead>
<tbody>
<tr><td>Základné požiadavky, povinnosti výrobcu (čl. 13 a 14)</td><td>15 miliónov eur alebo 2,5 % celosvetového ročného obratu, podľa toho, čo je vyššie</td></tr>
<tr><td>Ostatné povinnosti</td><td>10 miliónov eur alebo 2 %</td></tr>
<tr><td>Nesprávne, neúplné alebo zavádzajúce informácie orgánom</td><td>5 miliónov eur alebo 1 %</td></tr>
</tbody></table></div>
<p>Konkrétne sankcie v týchto medziach stanovuje každý členský štát vo vnútroštátnom práve.</p>
`
    },
    {
      id: 'market-surveillance/non-compliant-products', section: 'market-surveillance', updated: '2026-12-07',
      title: 'Zistili ste nevyhovujúci produkt?',
      summary: 'Čo robiť, ak produkt, ktorý predávame alebo používame, nemusí spĺňať CRA.',
      keywords: 'nevyhovujúci produkt chýbajúce CE zastavenie predaja',
      body: `
<p>Znaky nesúladu: chýbajúce označenie CE (od 11. decembra 2027), chýbajúce EÚ vyhlásenie o zhode, neuvedené obdobie podpory, chýbajúce kontaktné miesto pre zraniteľnosti alebo známe neopravené zneužiteľné zraniteľnosti.</p>
<ol class="steps">
  <li><strong>Informujte CRA Compliance Office</strong>Uveďte názov produktu, dodávateľa, kde sa predáva a čo ste zistili.</li>
  <li><strong>Zastavte, ak dostanete pokyn</strong>Category management môže počas preverovania zastaviť predaj.</li>
  <li><strong>Informujte výrobcu</strong>CRA Compliance Office kontaktuje výrobcu alebo dodávateľa.</li>
  <li><strong>Informujte orgán</strong>Pri významnom kybernetickom riziku informuje Legal &amp; Regulatory Affairs orgán dohľadu nad trhom.</li>
</ol>
`
    },

    // ---------------- Usmernenia ----------------
    {
      id: 'guidance/news', section: 'guidance', updated: '2026-12-07',
      title: 'Novinky',
      summary: 'Interné novinky o zavádzaní CRA.',
      keywords: 'novinky aktuality',
      body: '<div data-news></div>'
    },
    {
      id: 'guidance/resources', section: 'guidance', updated: '2026-12-07',
      title: 'Oficiálne zdroje',
      summary: 'Právny text, oficiálne usmernenia a národné orgány.',
      keywords: 'EUR-Lex ENISA Komisia NBÚ NÚKIB normy zdroje odkazy',
      body: `
<h2>Právny text</h2>
<ul>
  <li><a href="https://eur-lex.europa.eu/legal-content/SK/TXT/?uri=OJ:L_202402847" target="_blank" rel="noopener">Nariadenie (EÚ) 2024/2847 – Akt o kybernetickej odolnosti (EUR-Lex)</a></li>
</ul>
<h2>Európska komisia a ENISA</h2>
<ul>
  <li><a href="https://digital-strategy.ec.europa.eu/sk/policies/cyber-resilience-act" target="_blank" rel="noopener">Európska komisia – Akt o kybernetickej odolnosti</a></li>
  <li><a href="https://www.enisa.europa.eu/" target="_blank" rel="noopener">ENISA – Agentúra EÚ pre kybernetickú bezpečnosť</a></li>
  <li><a href="https://webgate.ec.europa.eu/single-market-compliance-space/notified-bodies" target="_blank" rel="noopener">NANDO – databáza notifikovaných osôb</a></li>
</ul>
<h2>Národné orgány</h2>
<ul>
  <li><a href="https://cra.nbu.gov.sk/" target="_blank" rel="noopener">NBÚ – usmernenia k CRA (Slovensko)</a></li>
  <li><a href="https://www.sk-cert.sk/" target="_blank" rel="noopener">SK-CERT</a></li>
  <li><a href="https://nukib.gov.cz/" target="_blank" rel="noopener">NÚKIB (Česko)</a></li>
</ul>
<h2>Interné</h2>
<ul>
  <li>Katalóg bezpečnostných požiadaviek Deutsche Telekom [zástupný údaj]</li>
  <li>Zmluvné doložky CRA pre dodávateľov – Obstarávanie [zástupný údaj]</li>
  <li>E-learning k CRA [zástupný údaj]</li>
</ul>
`
    },
    {
      id: 'guidance/glossary', section: 'guidance', updated: '2026-12-07',
      title: 'Slovník pojmov',
      summary: 'Krátke definície pojmov z CRA.',
      keywords: 'slovník definície pojmy',
      body: `
<dl>
  <dt>Produkt s digitálnymi prvkami</dt><dd>Softvér alebo hardvér a riešenia na diaľkové spracúvanie údajov k nemu vrátane komponentov uvádzaných na trh samostatne.</dd>
  <dt>Diaľkové spracúvanie údajov</dt><dd>Spracúvanie údajov na diaľku navrhnuté výrobcom alebo pre neho, bez ktorého by produkt nemohol vykonávať niektorú zo svojich funkcií.</dd>
  <dt>Sprístupnenie na trhu</dt><dd>Každá dodávka produktu na distribúciu alebo použitie v EÚ v rámci obchodnej činnosti, odplatne alebo bezodplatne.</dd>
  <dt>Uvedenie na trh</dt><dd>Prvé sprístupnenie produktu na trhu EÚ.</dd>
  <dt>Hospodársky subjekt</dt><dd>Výrobca, splnomocnený zástupca, dovozca, distribútor alebo iná osoba, na ktorú sa vzťahujú povinnosti podľa CRA.</dd>
  <dt>Podstatná zmena</dt><dd>Zmena po uvedení na trh, ktorá ovplyvňuje súlad so základnými požiadavkami alebo mení zamýšľaný účel.</dd>
  <dt>Aktívne zneužívaná zraniteľnosť</dt><dd>Zraniteľnosť, pri ktorej existujú spoľahlivé dôkazy, že ju škodlivý aktér zneužil bez povolenia vlastníka.</dd>
  <dt>Závažný incident</dt><dd>Incident, ktorý ovplyvňuje schopnosť produktu chrániť údaje alebo funkcie, alebo vedie k spusteniu škodlivého kódu.</dd>
  <dt>Obdobie podpory</dt><dd>Obdobie, počas ktorého musí výrobca účinne riešiť zraniteľnosti – spravidla najmenej päť rokov.</dd>
  <dt>SBOM</dt><dd>Softvérový zoznam materiálov – formálny záznam komponentov produktu a ich vzťahov v dodávateľskom reťazci.</dd>
  <dt>Notifikovaná osoba</dt><dd>Nezávislý orgán posudzovania zhody, ktorý notifikoval členský štát.</dd>
  <dt>Harmonizovaná norma</dt><dd>Európska norma, ktorej odkaz je uverejnený v Úradnom vestníku; jej dodržanie zakladá predpoklad zhody.</dd>
  <dt>CSIRT koordinátor</dt><dd>Národný tím reakcie na počítačové bezpečnostné incidenty, ktorý prijíma hlásenia podľa CRA cez jednotnú platformu.</dd>
  <dt>Jednotná platforma na podávanie správ</dt><dd>Platforma EÚ prevádzkovaná agentúrou ENISA na podávanie hlásení podľa CRA.</dd>
  <dt>PSIRT</dt><dd>Product Security Incident Response Team – tím Telekomu, ktorý rieši zraniteľnosti a incidenty v našich produktoch.</dd>
</dl>
`
    },

    // ---------------- Nástroje ----------------
    {
      id: 'tools/scope-check', section: 'tools', updated: '2026-12-07',
      title: 'Kontrola rozsahu a kategórie',
      summary: 'Pomocou niekoľkých otázok zistíte, či sa CRA vzťahuje na produkt a do akej kategórie patrí.',
      keywords: 'nástroj sprievodca dotazník rozsah kategória',
      body: '<div data-tool="scope-check"></div><p>Súvislosti: <a href="@getting-started/scope">Vzťahuje sa CRA na môj produkt?</a> · <a href="@getting-started/categories">Kategórie produktov</a></p>'
    },
    {
      id: 'tools/role-finder', section: 'tools', updated: '2026-12-07',
      title: 'Vyhľadávač úlohy',
      summary: 'Zistite, či je Telekom výrobcom, dovozcom alebo distribútorom produktu.',
      keywords: 'nástroj sprievodca úloha výrobca dovozca distribútor',
      body: '<div data-tool="role-finder"></div><p>Súvislosti: <a href="@getting-started/roles">Akú úlohu má Telekom?</a> · <a href="@obligations/telekom-portfolio">Produkty Telekomu a úlohy</a></p>'
    },
    {
      id: 'tools/deadline-calculator', section: 'tools', updated: '2026-12-07',
      title: 'Kalkulačka lehôt na nahlásenie',
      summary: 'Zadajte, kedy sa Telekom o udalosti dozvedel, a získate lehoty podľa CRA.',
      keywords: 'nástroj kalkulačka lehoty 24 72',
      body: '<div data-tool="deadline-calculator"></div><p>Súvislosti: <a href="@reporting/deadlines">Lehoty a požadované informácie</a> · <a href="@reporting/internal-process">Ako nahlasovať v Telekome</a></p>'
    },

    // ---------------- Samostatné stránky ----------------
    {
      id: 'contact', updated: '2026-12-07',
      title: 'Kontakty',
      summary: 'Na koho sa obrátiť vo veciach CRA v Slovak Telekom a T-Mobile CZ.',
      keywords: 'kontakt e-mail telefón PSIRT compliance právne obstarávanie',
      body: `
<div class="callout warn"><p class="callout-title">Zástupné údaje</p><p>Všetky kontakty na tejto stránke sú príklady pre prototyp.</p></div>
<div class="table-scroll"><table>
<thead><tr><th>Tím</th><th>Témy</th><th>Kontakt</th></tr></thead>
<tbody>
<tr><td><strong>Product Security (PSIRT)</strong></td><td>Zneužívané zraniteľnosti, incidenty – nonstop</td><td>psirt@telekom.example<br>SK +421 2 0000 0000<br>CZ +420 2 0000 0000</td></tr>
<tr><td><strong>CRA Compliance Office</strong></td><td>Rozsah, úlohy, kategórie, zhoda, dokumentácia</td><td>cra@telekom.example</td></tr>
<tr><td><strong>Legal &amp; Regulatory Affairs</strong></td><td>Žiadosti orgánov, zmluvy, výklad</td><td>legal-cra@telekom.example</td></tr>
<tr><td><strong>Obstarávanie – bezpečnosť dodávateľov</strong></td><td>Doložky CRA v zmluvách s dodávateľmi</td><td>supplier-security@telekom.example</td></tr>
<tr><td><strong>Security Operations</strong></td><td>Incidenty podľa NIS2 ovplyvňujúce služby a sieť</td><td>soc@telekom.example</td></tr>
</tbody></table></div>
<p>Pripomienky k portálu: <a href="mailto:cra@telekom.example?subject=CRA%20Hub%20pripomienky">cra@telekom.example</a></p>
`
    },
    {
      id: 'about', updated: '2026-12-07',
      title: 'O tomto portáli',
      summary: 'Čo je CRA Hub a ako ho používať.',
      keywords: 'o portáli prototyp upozornenie',
      body: `
<p>CRA Hub je interný portál s usmerneniami pre zamestnancov Slovak Telekom a T-Mobile Czech Republic, ktorí pracujú na produktoch dotknutých Aktom EÚ o kybernetickej odolnosti – vlastníkov produktov, inžinierov, bezpečnosť, obstarávanie, predaj a právne tímy.</p>
<p>Vysvetľuje nariadenie zrozumiteľným jazykom a dopĺňa, ako ho uplatňuje Telekom: naše typické úlohy, produkty a interné procesy.</p>
<h2>Stav</h2>
<p>Ide o <strong>prototyp</strong>. Kontakty a procesy označené [zástupný údaj] sú príklady a obsah ešte neprešiel právnou kontrolou. Slovenský text by mal skontrolovať rodený hovorca.</p>
<h2>Nezáväznosť</h2>
<p>Text nariadenia (EÚ) 2024/2847, akty Komisie a rozhodnutia príslušných orgánov majú prednosť pred týmto portálom.</p>
<h2>Poďakovanie</h2>
<p>Štruktúra vychádza z prístupu verejných usmernení k CRA Národného bezpečnostného úradu (<a href="https://cra.nbu.gov.sk/" target="_blank" rel="noopener">cra.nbu.gov.sk</a>), ktorý je organizovaný podľa úloh. Tento portál nie je prepojený s NBÚ ani ním schválený.</p>
`
    }
  ],

  tools: {
    common: {
      step: 'Otázka {n} z najviac {total}',
      back: 'Späť',
      restart: 'Začať znova',
      result: 'Výsledok',
      next: 'Ďalšie kroky',
      yourAnswers: 'Vaše odpovede',
      disclaimer: 'Len prvá orientácia. Výsledok potvrďte s CRA Compliance Office a zaznamenajte ho do produktovej dokumentácie.',
      badges: { default: 'Bežná kategória', class1: 'Dôležitý – trieda I', class2: 'Dôležitý – trieda II', critical: 'Kritický', out: 'Mimo rozsahu', check: 'Na preverenie', manufacturer: 'Výrobca', importer: 'Dovozca', distributor: 'Distribútor', user: 'Používateľ' }
    },

    scope: {
      start: 'pde',
      nodes: {
        pde: {
          q: 'Ide o produkt s digitálnymi prvkami?',
          help: 'Softvér alebo hardvér vrátane riešení na diaľkové spracúvanie údajov, prípadne samostatne predávaný softvérový či hardvérový komponent. Príklady: router, mobilná aplikácia, firmvér set-top boxu, IoT senzor.',
          options: [
            { label: 'Áno – je to softvér, hardvér alebo oboje', next: 'connect' },
            { label: 'Nie – je to len služba alebo nemá digitálne prvky', next: 'out_pde' },
            { label: 'Neviem', next: 'unsure' }
          ]
        },
        connect: {
          q: 'Zahŕňa jeho zamýšľané alebo predvídateľné použitie dátové pripojenie k zariadeniu alebo sieti?',
          help: 'Priame či nepriame, logické alebo fyzické: Wi-Fi, Ethernet, Bluetooth, USB, mobilná sieť alebo cez iné zariadenie. Aj USB port na aktualizácie sa počíta.',
          options: [
            { label: 'Áno', next: 'market' },
            { label: 'Nie – nikdy sa k ničomu nepripája', next: 'out_connect' }
          ]
        },
        market: {
          q: 'Ako sa bude produkt dodávať?',
          options: [
            { label: 'Predaj, prenájom alebo poskytnutie zákazníkom či iným spoločnostiam v EÚ', hint: 'Odplatne aj bezodplatne – vrátane iných spoločností skupiny Deutsche Telekom.', next: 'excluded' },
            { label: 'Používa sa len v rámci našej spoločnosti', hint: 'Nikdy sa nedodáva nikomu inému.', next: 'internal' },
            { label: 'Zverejnený ako nekomerčný open source', hint: 'Nijako sa nemonetizuje.', next: 'oss' }
          ]
        },
        excluded: {
          q: 'Vzťahuje sa naň niektorý z týchto osobitných režimov?',
          options: [
            { label: 'Zdravotnícka alebo diagnostická zdravotnícka pomôcka in vitro', next: 'out_sector' },
            { label: 'Motorové vozidlo alebo komponent vozidla podliehajúci typovému schváleniu', next: 'out_sector' },
            { label: 'Civilné letectvo alebo lodné vybavenie', next: 'out_sector' },
            { label: 'Výlučne na národnú bezpečnosť, obranu alebo utajované skutočnosti', next: 'out_sector' },
            { label: 'Nič z uvedeného', next: 'category' }
          ]
        },
        category: {
          q: 'Ktorý opis najlepšie zodpovedá hlavnej funkcii produktu?',
          help: 'Vyberte prvý, ktorý platí.',
          options: [
            { label: 'Čipová karta, bezpečný prvok, hardvérová bezpečnostná schránka alebo brána inteligentného merača', next: 'critical' },
            { label: 'Firewall, detekcia/prevencia prienikov, hypervízor alebo runtime kontajnerov', hint: 'Aj mikroprocesory či mikrokontroléry odolné voči neoprávnenej manipulácii.', next: 'class2' },
            { label: 'Router, modem na pripojenie k internetu alebo sieťový prepínač', next: 'class1' },
            { label: 'VPN, správa siete, SIEM, PKI softvér alebo sieťové rozhranie', next: 'class1' },
            { label: 'Operačný systém, prehliadač, správca hesiel, antimalvér, správa identít a prístupu alebo zavádzač systému', next: 'class1' },
            { label: 'Bezpečnostné zariadenie inteligentnej domácnosti, asistent inteligentnej domácnosti, pripojená hračka alebo nositeľné zariadenie na zdravie či pre deti', hint: 'Napr. zámok dverí, bezpečnostná kamera, detská pestúnka, alarm.', next: 'class1' },
            { label: 'Mikroprocesor, mikrokontrolér, ASIC alebo FPGA s bezpečnostnými funkciami', next: 'class1' },
            { label: 'Nič z uvedeného', hint: 'Napr. set-top box, mobilná aplikácia, smart TV, tlačiareň, hra.', next: 'default' }
          ]
        },
        default: {
          result: true, tone: 'in', badge: 'default', title: 'V rozsahu – bežná kategória',
          text: '<p>Je možné vlastné posúdenie (modul A, vnútorná kontrola). Pred uvádzaním kusov na trh od 11. decembra 2027 však musíte splniť všetky základné požiadavky, vypracovať technickú dokumentáciu, vydať EÚ vyhlásenie o zhode a umiestniť označenie CE.</p><p><strong>Povinnosti nahlasovania sa už uplatňujú.</strong></p>',
          links: [{ label: 'Základné požiadavky na kybernetickú bezpečnosť', href: 'conformity/security-requirements' }, { label: 'Postupy posudzovania zhody', href: 'conformity/conformity-assessment' }, { label: 'Zistiť úlohu Telekomu', href: 'tools/role-finder' }]
        },
        class1: {
          result: true, tone: 'in', badge: 'class1', title: 'V rozsahu – dôležitý produkt triedy I',
          text: '<p>Vlastné posúdenie (modul A) je možné <strong>len ak</strong> v plnom rozsahu uplatníte harmonizované normy, spoločné špecifikácie alebo európsku schému certifikácie kybernetickej bezpečnosti (aspoň „pokročilá“). Inak musí byť zapojená notifikovaná osoba (modul B+C alebo H).</p><p>Do tejto kategórie patria routery a modemy pod značkou Telekom. <strong>Povinnosti nahlasovania sa už uplatňujú.</strong></p>',
          links: [{ label: 'Postupy posudzovania zhody', href: 'conformity/conformity-assessment' }, { label: 'Kategórie produktov', href: 'getting-started/categories' }, { label: 'Zistiť úlohu Telekomu', href: 'tools/role-finder' }]
        },
        class2: {
          result: true, tone: 'in', badge: 'class2', title: 'V rozsahu – dôležitý produkt triedy II',
          text: '<p>Posúdenie treťou stranou je povinné: EÚ skúška typu (modul B+C), úplné zabezpečenie kvality (modul H) alebo európska schéma certifikácie kybernetickej bezpečnosti na úrovni aspoň „pokročilá“.</p><p><strong>Povinnosti nahlasovania sa už uplatňujú.</strong></p>',
          links: [{ label: 'Postupy posudzovania zhody', href: 'conformity/conformity-assessment' }, { label: 'Zistiť úlohu Telekomu', href: 'tools/role-finder' }]
        },
        critical: {
          result: true, tone: 'in', badge: 'critical', title: 'V rozsahu – kritický produkt',
          text: '<p>Delegovaný akt Komisie môže vyžadovať európsky certifikát kybernetickej bezpečnosti. Dovtedy platia postupy ako pri triede II (modul B+C alebo H).</p><p>Pri SIM kartách a eSIM prebieha právne posúdenie – kontaktujte CRA Compliance Office.</p>',
          links: [{ label: 'Postupy posudzovania zhody', href: 'conformity/conformity-assessment' }, { label: 'Kontakty', href: 'contact' }]
        },
        out_pde: {
          result: true, tone: 'out', badge: 'out', title: 'Pravdepodobne mimo CRA',
          text: '<p>CRA sa vzťahuje na produkty s digitálnymi prvkami. Čistá služba – napríklad telekomunikačná alebo cloudová služba bez dodaného softvéru či hardvéru – spravidla nie je v rozsahu. Na službu sa však môže vzťahovať NIS2.</p><p>Výnimka: ak je služba riešením na diaľkové spracúvanie údajov produktu (produkt bez nej nefunguje), je v rozsahu spolu s produktom.</p>',
          links: [{ label: 'CRA alebo NIS2?', href: 'reporting/cra-and-nis2' }]
        },
        out_connect: {
          result: true, tone: 'out', badge: 'out', title: 'Pravdepodobne mimo CRA',
          text: '<p>Produkty bez akéhokoľvek dátového pripojenia nepatria pod CRA. Skontrolujte servisné porty, ladiace rozhrania a mechanizmy aktualizácie – aj tie sa počítajú ako pripojenie.</p>',
          links: [{ label: 'Vzťahuje sa CRA na môj produkt?', href: 'getting-started/scope' }]
        },
        internal: {
          result: true, tone: 'out', badge: 'out', title: 'Nesprístupňuje sa na trhu',
          text: '<p>Softvér alebo zariadenia používané len v našej spoločnosti sa nesprístupňujú na trhu, takže povinnosti podľa CRA sa spravidla neuplatňujú. Telekom je <em>používateľ</em>: nakupujte produkty v súlade s CRA a uplatňujte riadenie rizík podľa NIS2.</p><p>Ak ho neskôr dodáte zákazníkom alebo inej spoločnosti skupiny, kontrolu zopakujte.</p>',
          links: [{ label: 'Akú úlohu má Telekom?', href: 'getting-started/roles' }]
        },
        oss: {
          result: true, tone: 'out', badge: 'out', title: 'Nekomerčný open source nepatrí pod CRA',
          text: '<p>Ak sa softvér monetizuje – napríklad platenými funkciami alebo integráciou do produktu, ktorý predávame – môže byť v rozsahu. Keď Telekom integruje open source do vlastného produktu, zodpovedá za neho ako výrobca.</p>',
          links: [{ label: 'Open source', href: 'obligations/open-source' }]
        },
        out_sector: {
          result: true, tone: 'out', badge: 'out', title: 'Upravené odvetvovými predpismi',
          text: '<p>Na tieto produkty sa vzťahujú vlastné predpisy EÚ, ktoré už obsahujú požiadavky na kybernetickú bezpečnosť. Potvrďte to s CRA Compliance Office, pretože niektoré produkty môžu byť v rozsahu čiastočne.</p>',
          links: [{ label: 'Kontakty', href: 'contact' }]
        },
        unsure: {
          result: true, tone: 'check', badge: 'check', title: 'Treba preveriť',
          text: '<p>Pošlite krátky opis produktu CRA Compliance Office. Kým nedostanete odpoveď, považujte produkt za potenciálne v rozsahu – najmä pri nahlasovaní.</p>',
          links: [{ label: 'Vzťahuje sa CRA na môj produkt?', href: 'getting-started/scope' }, { label: 'Kontakty', href: 'contact' }]
        }
      }
    },

    role: {
      start: 'supply',
      nodes: {
        supply: {
          q: 'Bude Telekom dodávať produkt niekomu mimo svojej právnickej osoby?',
          help: 'Zákazníkom, obchodným partnerom alebo iným spoločnostiam skupiny – predajom, prenájmom alebo bezplatne.',
          options: [
            { label: 'Áno', next: 'origin' },
            { label: 'Nie – používame ho len sami', next: 'user' }
          ]
        },
        origin: {
          q: 'Kto produkt vyvíja a pod akým menom sa predáva?',
          options: [
            { label: 'Vyvíja ho Telekom (interne alebo cez dodávateľa) pod názvom Telekom', next: 'manufacturer' },
            { label: 'Vyrába ho tretia strana, ale predáva sa pod názvom alebo ochrannou známkou Telekom', hint: 'Produkt typu white label / ODM.', next: 'manufacturer_brand' },
            { label: 'Vyrába ho tretia strana a predáva sa pod jej značkou', next: 'modify' }
          ]
        },
        modify: {
          q: 'Mení Telekom produkt spôsobom, ktorý ovplyvňuje jeho kybernetickú bezpečnosť alebo zamýšľaný účel?',
          help: 'Napríklad vlastný firmvér, pridané funkcie alebo zmeny bezpečnostných nastavení nad rámec toho, čo výrobca umožňuje.',
          options: [
            { label: 'Áno – podstatne ho meníme', next: 'manufacturer_mod' },
            { label: 'Nie – dodávame ho tak, ako ho výrobca zamýšľal', hint: 'Konfigurácia v rámci možností výrobcu je v poriadku.', next: 'source' }
          ]
        },
        source: {
          q: 'Kde je výrobca usadený a od koho nakupujeme?',
          options: [
            { label: 'Mimo EÚ – a Telekom ho ako prvý uvádza na trh EÚ', next: 'importer' },
            { label: 'V EÚ, alebo nakupujeme od dovozcu či distribútora v EÚ', next: 'distributor' },
            { label: 'Neviem', next: 'unsure' }
          ]
        },
        manufacturer: {
          result: true, tone: 'in', badge: 'manufacturer', title: 'Telekom je výrobca',
          text: '<p>Telekom má všetky povinnosti: základné požiadavky, posúdenie rizík, technickú dokumentáciu, posudzovanie zhody, EÚ vyhlásenie o zhode, označenie CE, riešenie zraniteľností počas obdobia podpory a nahlasovanie.</p>',
          links: [{ label: 'Povinnosti výrobcu', href: 'obligations/manufacturers' }, { label: 'Kontrola rozsahu a kategórie', href: 'tools/scope-check' }]
        },
        manufacturer_brand: {
          result: true, tone: 'in', badge: 'manufacturer', title: 'Telekom je výrobca (vlastná značka)',
          text: '<p>Uvedenie produktu na trh pod vlastným menom alebo ochrannou známkou vás robí výrobcom, aj keď ho navrhol a vyrobil dodávateľ.</p><p>Zabezpečte, aby zmluva s dodávateľom poskytla Telekomu technickú dokumentáciu, SBOM, oznamovanie zraniteľností a bezpečnostné aktualizácie počas celého obdobia podpory.</p>',
          links: [{ label: 'Povinnosti výrobcu', href: 'obligations/manufacturers' }, { label: 'Produkty Telekomu a úlohy', href: 'obligations/telekom-portfolio' }]
        },
        manufacturer_mod: {
          result: true, tone: 'in', badge: 'manufacturer', title: 'Telekom sa stáva výrobcom zmeneného produktu',
          text: '<p>Podstatná zmena robí z Telekomu výrobcu dotknutej časti – alebo celého produktu, ak zmena ovplyvňuje produkt ako celok. Zdokumentujte, čo sa zmenilo, a podľa potreby zopakujte posudzovanie zhody.</p>',
          links: [{ label: 'Po uvedení na trh', href: 'conformity/after-market' }, { label: 'Povinnosti výrobcu', href: 'obligations/manufacturers' }]
        },
        importer: {
          result: true, tone: 'in', badge: 'importer', title: 'Telekom je dovozca',
          text: '<p>Pred uvedením produktu na trh overte posudzovanie zhody, technickú dokumentáciu, označenie CE, vyhlásenie a návod. Uveďte meno a adresu Telekomu. Informujte výrobcu o zraniteľnostiach a vyhlásenie uchovávajte 10 rokov.</p>',
          links: [{ label: 'Povinnosti dovozcu', href: 'obligations/importers' }]
        },
        distributor: {
          result: true, tone: 'in', badge: 'distributor', title: 'Telekom je distribútor',
          text: '<p>Pred predajom skontrolujte označenie CE, vyhlásenie a informácie. Nepredávajte produkty, o ktorých sa domnievate, že nie sú v súlade, informujte výrobcu o zraniteľnostiach a pri významnom riziku informujte orgán.</p>',
          links: [{ label: 'Povinnosti distribútora', href: 'obligations/distributors' }, { label: 'Nevyhovujúce produkty', href: 'market-surveillance/non-compliant-products' }]
        },
        user: {
          result: true, tone: 'out', badge: 'user', title: 'Telekom je používateľ, nie hospodársky subjekt',
          text: '<p>Povinnosti podľa CRA sa na Telekom pri tomto produkte nevzťahujú. CRA využite pri obstarávaní: od 11. decembra 2027 požadujte označenie CE, deklarované obdobie podpory, SBOM a kontakt pre zraniteľnosti. Uplatňujú sa povinnosti NIS2 v dodávateľskom reťazci.</p>',
          links: [{ label: 'CRA alebo NIS2?', href: 'reporting/cra-and-nis2' }]
        },
        unsure: {
          result: true, tone: 'check', badge: 'check', title: 'Treba preveriť',
          text: '<p>Požiadajte Obstarávanie o údaje o dodávateľskom reťazci (výrobca, krajina, dodávateľ) a kontaktujte CRA Compliance Office.</p>',
          links: [{ label: 'Kontakty', href: 'contact' }]
        }
      }
    },

    deadline: {
      title: 'Vypočítajte si lehoty',
      intro: 'Zadajte, kedy sa Telekom o udalosti dozvedel. Lehoty sa počítajú vo vašom miestnom čase.',
      typeLabel: 'Čo sa stalo?',
      typeVuln: 'Aktívne zneužívaná zraniteľnosť',
      typeIncident: 'Závažný incident',
      awareLabel: 'Telekom sa o udalosti dozvedel',
      awareHint: 'Okamih, keď má výrobca spoľahlivé informácie.',
      fixLabel: 'Oprava alebo zmiernenie dostupné (nepovinné)',
      fixHint: 'Potrebné na výpočet lehoty záverečnej správy.',
      notifLabel: 'Oznámenie podané (nepovinné)',
      notifHint: 'Ak je prázdne, použije sa lehota 72 hodín.',
      needAware: 'Zadajte dátum a čas, kedy sa Telekom o udalosti dozvedel.',
      resultVuln: 'Lehoty – aktívne zneužívaná zraniteľnosť',
      resultIncident: 'Lehoty – závažný incident',
      rowInternal: 'Eskalácia na PSIRT',
      rowInternalNote: 'Interný krok – nečakajte.',
      immediately: 'Okamžite',
      rowEarly: 'Včasné varovanie',
      rowEarlyNoteVuln: '24 hodín: že k zneužitiu došlo a dotknuté členské štáty.',
      rowEarlyNoteInc: '24 hodín: podozrenie na škodlivú príčinu a dotknuté členské štáty.',
      rowNotif: 'Oznámenie',
      rowNotifNoteVuln: '72 hodín: produkt, povaha zneužitia, prijaté opatrenia a opatrenia pre používateľov.',
      rowNotifNoteInc: '72 hodín: povaha incidentu, prvotné posúdenie, opatrenia.',
      rowFinal: 'Záverečná správa',
      rowFinalNoteVuln: '14 dní od sprístupnenia opravy alebo zmiernenia.',
      rowFinalPendingVuln: 'Po sprístupnení opravy + 14 dní',
      rowFinalNoteInc: 'Jeden mesiac od oznámenia.',
      rowUsers: 'Informovať dotknutých používateľov',
      rowUsersNote: 'O probléme a opatreniach, ktoré môžu prijať.',
      rowUsersWhen: 'Čo najskôr po zistení',
      overdue: 'Po lehote',
      copy: 'Kopírovať lehoty',
      copied: 'Skopírované do schránky.',
      disclaimer: 'Počíta sa v kalendárnych hodinách vrátane víkendov a sviatkov. Oficiálny čas zistenia potvrdzuje PSIRT.'
    }
  }
};
