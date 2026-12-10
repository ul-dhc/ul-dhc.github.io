const ICONS = {
  flower: `<circle cx="12" cy="12" r="2.4"/><path d="M12 9.6c0-2.4-1.6-4-3.6-4.4 1 1.8.6 3.4 1.4 4.4M12 9.6c0-2.4 1.6-4 3.6-4.4-1 1.8-.6 3.4-1.4 4.4M12 14.4c0 2.4-1.6 4-3.6 4.4 1-1.8.6-3.4 1.4-4.4M12 14.4c0 2.4 1.6 4 3.6 4.4-1-1.8-.6-3.4 1.4-4.4M9.6 12c-2.4 0-4-1.6-4.4-3.6 1.8 1 3.4.6 4.4 1.4M14.4 12c2.4 0 4 1.6 4.4 3.6-1.8-1-3.4-.6-4.4-1.4"/>`,
  pattern: `<path d="M4 7c2 0 2 3 4 3s2-3 4-3 2 3 4 3 2-3 4-3"/><path d="M4 13c2 0 2 3 4 3s2-3 4-3 2 3 4 3 2-3 4-3"/>`,
  mic: `<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3M9 21h6"/>`,
  waveform: `<path d="M3 12h2m3-6v12m3-9v6m3-8v10m3-6v2m3 1h2" stroke-linecap="round"/>`,
  pen: `<path d="M4 20l1-4.2L15.8 5a1.6 1.6 0 0 1 2.3 0l0.9.9a1.6 1.6 0 0 1 0 2.3L8.2 19 4 20Z"/><path d="M13.5 6.5l4 4"/>`,
  people: `<circle cx="8.5" cy="8" r="2.6"/><circle cx="16" cy="9" r="2.1"/><path d="M3.5 19c.6-3 2.6-4.8 5-4.8s4.4 1.8 5 4.8"/><path d="M14.5 14.6c2 .3 3.5 1.9 4 4.4"/>`,
  book: `<path d="M12 6.5c-1.6-1.2-3.6-1.7-6-1.7v13c2.4 0 4.4.5 6 1.7 1.6-1.2 3.6-1.7 6-1.7v-13c-2.4 0-4.4.5-6 1.7Z"/><path d="M12 6.5v13"/>`,
  document: `<path d="M7 3.5h7l4 4V20a.7.7 0 0 1-.7.7H7.7A.7.7 0 0 1 7 20V4.2A.7.7 0 0 1 7 3.5Z"/><path d="M14 3.5V8h4M9.5 12h5M9.5 15.2h5"/>`,
  nodes: `<circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7.7 7.1L11 16M16.3 7.1L13 16M8 6h8"/>`,
  brackets: `<path d="M9 4c-2.3 0-3 1-3 3v2c0 1.3-.5 2-1.5 2.5C5.5 12 6 12.7 6 14v2c0 2 .7 3 3 3M15 4c2.3 0 3 1 3 3v2c0 1.3.5 2 1.5 2.5-1 .5-1.5 1.2-1.5 2.5v2c0 2-.7 3-3 3"/>`,
  landmark: `<path d="M4 20h16M5 20V10.5M9 20V10.5M15 20V10.5M19 20V10.5M3.5 10.5L12 5l8.5 5.5H3.5Z"/>`,
  scan: `<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" stroke-linecap="round"/><path d="M4 12h16"/>`,
  globe: `<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.4 2.2 3.6 5 3.6 8s-1.2 5.8-3.6 8c-2.4-2.2-3.6-5-3.6-8s1.2-5.8 3.6-8Z"/>`,
  building: `<rect x="5" y="4" width="7" height="16"/><rect x="13" y="9" width="6" height="11"/><path d="M7.5 7.5h2M7.5 11h2M7.5 14.5h2M15.5 12.5h2M15.5 16h2"/>`,
  translate: `<circle cx="9" cy="9" r="6.2"/><circle cx="16.5" cy="16.5" r="4.8"/><path d="M9 6.2v5.6M6.5 9h5"/>`,
  database: `<ellipse cx="12" cy="6" rx="7" ry="2.6"/><path d="M5 6v6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6M5 12v6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-6"/>`,
  cpu: `<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3"/>`,
  layers: `<path d="M12 3.5l8 4.5-8 4.5-8-4.5 8-4.5Z"/><path d="M4 12l8 4.5 8-4.5M4 15.5l8 4.5 8-4.5"/>`,
  link: `<circle cx="8.5" cy="8.5" r="3.2"/><circle cx="15.5" cy="15.5" r="3.2"/><path d="M10.8 10.8l2.4 2.4"/>`,
  map: `<path d="M9 4l-5 2v14l5-2 6 2 5-2V4l-5 2-6-2Z"/><path d="M9 4v14M15 6v14"/>`,
  cap: `<path d="M12 4L2 9l10 5 10-5-10-5Z"/><path d="M6 11.5V16c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4.5"/><path d="M22 9v6"/>`,
  sparkle: `<path d="M12 3l1.5 5L18 9.5 13.5 11 12 16l-1.5-5L5 9.5 9.5 8 12 3Z"/><path d="M19 15l.8 2.3L22 18l-2.2.7L19 21l-.8-2.3L16 18l2.2-.7L19 15Z"/>`,
  flag: `<path d="M6 3v18"/><path d="M6 4h11l-2.5 3.5L17 11H6"/>`,
  flask: `<path d="M10 3h4M10 3v5.5L5.8 17a1.5 1.5 0 0 0 1.3 2.3h9.8a1.5 1.5 0 0 0 1.3-2.3L14 8.5V3"/><path d="M8.5 14.5h7"/>`,
  unlock: `<rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8.5 11V8a3.5 3.5 0 0 1 6.6-1.6"/>`,
  headphones: `<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.3"/><rect x="17" y="14" width="4" height="6" rx="1.3"/>`,
  handwriting: `<path d="M4 7h9M4 12h6" stroke-linecap="round"/><path d="M14 16l1-3.3 6-6 2.3 2.3-6 6L14 16Z"/>`,
  archive: `<rect x="3.5" y="7" width="17" height="4" rx="1"/><path d="M5 11v7a1.4 1.4 0 0 0 1.4 1.4h11.2A1.4 1.4 0 0 0 19 18v-7"/><path d="M10 14.5h4"/>`,
  clock: `<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>`,
  transform: `<path d="M4 8h13M17 8l-3-3M17 8l-3 3"/><path d="M20 16H7M7 16l3 3M7 16l3-3"/>`,
  corpus: `<path d="M6 4.5h9l3 3V19a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1Z"/><path d="M8.5 10h7M8.5 13.5h7M8.5 17h4.5"/>`,
  dictionary: `<path d="M6 4h11a1.5 1.5 0 0 1 1.5 1.5V20H7.5A1.5 1.5 0 0 1 6 18.5V4Z"/><path d="M6 17h12.5"/><path d="M9.5 8h5"/>`,
  dice: `<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.2"/><circle cx="15.5" cy="8.5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="8.5" cy="15.5" r="1.2"/><circle cx="15.5" cy="15.5" r="1.2"/>`
};

function svgIcon(name){
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
}

const TERMS = [
  { id:2, icon:'dice',     en:'Research games',                               lv:'Zinātnes spēles', shortEn:'Research', shortLv:'Zinātnes' },
  { id:3, icon:'flask',    en:'Citizen science',                  lv:'Sabiedriskā zinātne' },
  { id:4, icon:'nodes',    en:'Language technologies',            lv:'Valodu tehnoloģijas',
    shortEn:'LangTech', shortLv:'Valodu tehn.' },
  { id:5, icon:'map',      en:'Networks and maps',                lv:'Tīkli un kartes' },
  { id:6, icon:'clock',    en:'Internet history',                 lv:'Interneta vēsture' },
  { id:7, icon:'pen',      en:'Life writing and digital',         lv:'Dzīves pierakstīšana',
    shortEn:'Life writing', shortLv:'Dzīves pierakstīšana' },
  { id:8, icon:'flower',   en:'Digital folkloristics',            lv:'Digitālā folkloristika',
    shortEn:'Folkloristics', shortLv:'Folkloristika' },
  { id:9, icon:'building', en:'DH infrastructure',                lv:'DH infrastruktūra' }
];

const STR = {
  en:{
    navAbout:'About us',
    navResources:'Digital resources and tools',
    navProjects:'Projects',
    navTeam:'Team',navChronicle:'Chronicle',
    navContact:'Contacts',
    eyebrow:'University of Latvia',
    headline:'UL Digital<br>Humanities<br>Centre',
    tagline:'Inspiring humanities digitally.',
    lede:'We bring together humanities research and digital methods to deepen understanding of culture and language.',
    learnMore:'Learn more',
    contactUs:'Contact us',
    boardTitle:'Find the pairs',
    moves:'Moves',
    winFlag:'These are some of the fields we work in – researching, experimenting, and collaborating.',
    playAgain:'Play again',
    showAll:'Skip the game',
    tryAgain:'Not a match. Try again!',
    matchFound:'Match found!',
    matchDesc:'perfect!',
    resourceEyebrow:'Open resources',
    resourceTitle:'Digital resources and tools',
    teikasTitle:'Legends',
    teikasDesc:'A digital resource for searching, analysing and mapping Latvian folk legends.',
    openTool:'Open tool',
    openResourceDev:'Open resource (in development)',
    airaDesc:'A tool for transcribing handwriting and describing images with the help of artificial intelligence.',
    dhDesc:'A platform for news, resources and projects in digital humanities in Latvia.',
    researchGamesDesc:'A brand-new digital platform where research and datasets become interactive games.',
    viewSite:'Visit site',
    projectsCopy:'We create research projects, digital resources and collaborative networks in Latvia and internationally.',
    projectsLink:'Discover our work',
    privacy:'Privacy policy'
    ,aboutEyebrow:'About us',
    aboutTitle:'Research, education and collaboration',
    aboutCopy:'The Digital Humanities Centre of the Faculty of Humanities at the University of Latvia (UL DHC), established in February 2025, is a dynamic unit for the strategic development of digital humanities at the University of Latvia and in Latvia. The Centre aims to strengthen this interdisciplinary field through research, education, the development of digital infrastructure, and international collaboration. The Centre is led by Associate Professor Sanita Reinsone.',
    focusResearch:'Research',
    focusResearchCopy:'International research and development projects in digital cultural heritage, digital folkloristics, life writing, language technologies and artificial intelligence, as well as the study of digital transformation processes, including the history of the internet in Latvia, and other topics related to digital humanities.',
    focusEducation:'Education',
    focusEducationCopy:'A digital humanities study course offered in various bachelor’s programs at the Faculty of Humanities, organization of the Baltic Summer School of Digital Humanities, and participation in the development of international study courses and educational materials.',
    focusInfrastructure:'Digital infrastructure for the humanities',
    focusInfrastructureCopy:'Creation and development of resources in cooperation with partners, provision of consultations, and diverse international collaboration, including participation in DARIAH-EU and CLARIN-LV.',
    focusCommunity:'DH communication and collaboration',
    focusCommunityCopy:'Organization of events, promotion of collaboration within and beyond the University of Latvia, implementation of digital public humanities initiatives, and strengthening the visibility of digital humanities, including coordination of the Latvian digital humanities collaboration platform digitalhumanities.lv.',
    projectsEyebrow:'Current projects',
    aisterDesc:'An international Erasmus+ project developing AI and civic engagement solutions for cultural heritage preservation, with a special focus on Ukraine.',
    openDesc:'Open knowledge ecosystems and AI solutions strengthening citizen science and access to language and cultural heritage.',
    digilateDesc:'Language resources and AI solutions supporting the sustainability of Latvian in the digital environment.',
    namsDesc:'Research on Latvian identity and knowledge strategies as resources for societal resilience.',
    readMore:'Read more',
    featuredResources:'Resources and tools',
    teamEyebrow:'The LU DHC team',
    sanitaRole:'Associate Professor, Head of LU DHC',
    ilzeRole:'Senior Expert',
    luizeRole:'Research Assistant, PhD Researcher',
    viestursRole:'Research Assistant, PhD Researcher',
    haraldsRole:'PhD Researcher',
    externalStaff:'External staff member',
    onLeave:'(absence)',
    vladislavsRole:'Research Assistant, MA Student',
    indraRole:'Research Assistant, MA Student',
    edeiteRole:'Research Assistant, Master’s Student',
    simonaRole:'Laboratory Assistant, Bachelor’s Student',
    researchInterests:'Research interests',
    profile:'Profile',
    luProfile:'UL profile',
    sanitaInterests:'Digital participatory methods, digital folkloristics and cultural heritage, digital humanities infrastructures, research games, digital archives and life-writing practices.',
    ilzeInterests:'Digital archives, digitisation, NLP, autobiographical materials, narrative research, and relationships between art and politics.',
    luizeInterests:'Digital archiving and academic publishing, data visualisation, open science, life writing and digital folklore.',
    viestursInterests:'ICT in everyday life, oral history and data visualisation.',
    haraldsInterests:'Digital humanities, data management, research infrastructure, life writing and literary studies.',
    edeiteInterests:'Latgalian language history, sociolinguistics and standardisation, digital humanities and folklore archives.',
    simonaInterests:'Data visualisation, digitisation, legends and folk tales.',
    vladislavsInterests:'Digital history, quantitative and computational methods, historical statistics, corpus analysis and digitisation of historical sources.',
    indraInterests:'History and standardisation of the Latgalian language, experimental phonetics, digital humanities, folklore archives and dialectology.',
    contactTitle:'Let’s connect',
    address:'Visvalža Street 4a–207, Riga, Latvia, LV–1050',
    footerText:'UL Digital Humanities Centre, 2026'
  },
  lv:{
    navAbout:'Par mums',
    navResources:'Digitālie resursi un rīki',
    navProjects:'Projekti',
    navTeam:'Komanda',navChronicle:'Hronika',
    navContact:'Kontakti',
    eyebrow:'Latvijas Universitāte',
    headline:'LU Digitālo<br>humanitāro<br>zinātņu centrs',
    tagline:'Saviļņo humanitārās zinātnes digitāli.',
    lede:'Apvienojam humanitāro zinātņu pētniecību un digitālās metodes, lai padziļinātu izpratni par kultūru un valodu.',
    learnMore:'Uzzināt vairāk',
    contactUs:'Sazināties ar mums',
    boardTitle:'Savieno pārus',
    moves:'Gājieni',
    winFlag:'Šīs ir dažas no jomām, kurās mēs darbojamies – pētot, eksperimentējot un sadarbojoties.',
    playAgain:'Spēlēt vēlreiz',
    showAll:'Izlaist spēli',
    tryAgain:'Nav pāris. Mēģini vēlreiz!',
    matchFound:'Pāris atrasts!',
    matchDesc:'lieliski!',
    resourceEyebrow:'Atvērtie resursi',
    resourceTitle:'Digitālie resursi un rīki',
    teikasTitle:'Teikas',
    teikasDesc:'Digitāls resurss latviešu tautas teiku meklēšanai, analīzei un kartēšanai.',
    openTool:'Atvērt rīku',
    openResourceDev:'Atvērt resursu (izstrādē)',
    airaDesc:'Rīks rokraksta atšifrēšanai un attēlu aprakstīšanai ar mākslīgā intelekta palīdzību.',
    dhDesc:'Platforma ziņām, resursiem un projektiem digitālajās humanitārajās zinātnēs Latvijā.',
    researchGamesDesc:'Pavisam jauna digitālā platforma, kur pētījumi un datu kopas pārtop interaktīvās spēlēs.',
    viewSite:'Apskatīt vietni',
    projectsCopy:'Veidojam pētniecības projektus, digitālos resursus un sadarbības tīklus Latvijā un starptautiski.',
    projectsLink:'Uzzināt par mūsu darbu',
    privacy:'Privātuma politika'
    ,aboutEyebrow:'Par mums',
    aboutTitle:'Pētniecība, izglītība un sadarbība',
    aboutCopy:'Latvijas Universitātes Humanitāro zinātņu fakultātes Digitālo humanitāro zinātņu centrs (LU DHC), dibināts 2025. gada februārī, ir dinamiska vienība stratēģiskai digitālo humanitāro zinātņu attīstībai Latvijas Universitātē un Latvijā. Centra mērķis ir stiprināt šo starpdisciplināro jomu, darbojoties pētniecībā, izglītībā, digitālās infrastruktūras attīstībā, kā arī īstenojot starptautisko sadarbību.',
    focusResearch:'Pētniecība',
    focusResearchCopy:'Starptautiski pētniecības un attīstības projekti digitālā kultūras mantojuma, digitālās folkloristikas, dzīves pierakstīšanas, valodu tehnoloģiju un mākslīgā intelekta jomās, kā arī digitālās transformācijas procesu, tostarp interneta vēstures izpēte Latvijā, kā arī citas tēmas saistībā ar digitālajām humanitārajām zinātnēm.',
    focusEducation:'Izglītība',
    focusEducationCopy:'Digitālo humanitāro zinātņu studiju kurss dažādās LU HZF bakalaura studiju programmās, Baltijas Digitālo humanitāro zinātņu vasaras skolas organizēšana un dalība starptautisko studiju kursu un mācību materiālu izstrādē.',
    focusInfrastructure:'Humanitāro zinātņu digitālā infrastruktūra',
    focusInfrastructureCopy:'Resursu veidošana un attīstīšana sadarbībā ar partneriem, konsultāciju sniegšana, kā arī daudzveidīga starptautiskā sadarbība, tostarp iesaiste DARIAH-EU un CLARIN-LV.',
    focusCommunity:'DH komunikācija un sadarbība',
    focusCommunityCopy:'Pasākumu organizēšana, sadarbības veicināšana LU un ārpus tās, digitālās sabiedriskās zinātnes iniciatīvu īstenošana, kā arī digitālo humanitāro zinātņu atpazīstamības stiprināšana, tostarp koordinējot Latvijas digitālo humanitāro zinātņu sadarbības platformu digitalhumanities.lv.',
    projectsEyebrow:'Aktuālie projekti',
    aisterDesc:'Starptautisks Erasmus+ projekts mākslīgā intelekta un sabiedriskās līdzdalības risinājumiem kultūras mantojuma saglabāšanā, īpaši Ukrainā.',
    openDesc:'Atvērtu zināšanu ekosistēmas un MI risinājumi sabiedriskās zinātnes, valodu un kultūras mantojuma pieejamības stiprināšanai.',
    digilateDesc:'Valodas resursi un mākslīgā intelekta risinājumi latviešu valodas ilgtspējai digitālajā vidē.',
    namsDesc:'Pētījums par latvisko identitāti un zināšanu stratēģijām kā sabiedrības noturības resursu.',
    readMore:'Lasīt vairāk',
    featuredResources:'Resursi un rīki',
    teamEyebrow:'LU DHC komanda',
    sanitaRole:'asociētā tenūrprofesore, LU DHC vadītāja',
    ilzeRole:'vecākā eksperte',
    luizeRole:'zinātniskā asistenta p. i., doktorantūras pētniece',
    viestursRole:'zinātniskā asistenta p. i., doktorantūras pētnieks',
    haraldsRole:'doktorantūras pētnieks',
    externalStaff:'Ārējais darbinieks',
    onLeave:'(prombūtnē)',
    vladislavsRole:'zinātniskais asistents (p.i.), maģistrantūras students',
    indraRole:'zinātniskā asistente (p.i.), maģistrantūras studente',
    edeiteRole:'zinātniskā asistenta p. i., maģistrantūras studente',
    simonaRole:'laborante, bakalaura studente',
    researchInterests:'Pētnieciskās intereses',
    profile:'Profils',
    luProfile:'LU profils',
    sanitaInterests:'Digitālās līdzdalības metodes, digitālā folkloristika un kultūras mantojums, digitālās humanitāro zinātņu infrastruktūras, zinātnes spēles, digitālie arhīvi un dzīves pierakstīšanas prakses.',
    ilzeInterests:'Digitālie arhīvi, digitalizēšana, NLP, autobiogrāfiskie materiāli, naratīvu pētniecība, mākslas un politikas attiecības.',
    luizeInterests:'Digitālā arhivēšana un akadēmiskā izdevniecība, datu vizualizācija, atvērtā zinātne, dzīves rakstība un digitālā folklora.',
    viestursInterests:'IKT tehnoloģijas ikdienas dzīvē, mutvārdu vēsture un datu vizualizēšana.',
    haraldsInterests:'Digitālās humanitārās zinātnes, datu pārvaldība, pētniecības infrastruktūra, dzīves rakstīšana un literatūrzinātne.',
    edeiteInterests:'Latgaliešu valodas vēsture, sociolingvistika un normēšana, digitālās humanitārās zinātnes un folkloras arhīvi.',
    simonaInterests:'Datu vizualizācija, digitalizēšana un teikas.',
    vladislavsInterests:'Digitālā vēsture, kvantitatīvās un skaitļošanas metodes, vēsturiskā statistika, korpusu analīze un vēstures avotu digitalizēšana.',
    indraInterests:'Latgaliešu valodas vēsture un normēšana, eksperimentālā fonētika, digitālās humanitārās zinātnes, folkloras arhīvi, dialektoloģija.',
    contactTitle:'Sazināsimies',
    address:'Visvalža iela 4a–207, Rīga, LV–1050',
    footerText:'LU Digitālo humanitāro zinātņu centrs, 2026'
  }
};

let lang = 'lv';
let theme = 'light';
let deck = [];
let flipped = [];
let matchedCount = 0;
let moves = 0;
let lockBoard = false;
let revealTimer = null;
let isFinishing = false;

function shuffledCopy(items){
  const shuffled = [...items];
  for(let i=shuffled.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [shuffled[i],shuffled[j]] = [shuffled[j],shuffled[i]];
  }
  return shuffled;
}

function buildDeck(){
  const cards = [];
  TERMS.forEach(t=>{
    cards.push({ pairId:t.id, icon:t.icon, term:t });
    cards.push({ pairId:t.id, icon:t.icon, term:t });
  });
  return shuffledCopy(cards);
}

function renderBoard(){
  const board = document.getElementById('board');
  board.innerHTML = '';
  deck.forEach((c, idx)=>{
    const label = c.term[lang];
    const shortKey = lang === 'en' ? 'shortEn' : 'shortLv';
    const shortLabel = c.term[shortKey] || label;
    const el = document.createElement('button');
    el.className = 'card';
    el.type = 'button';
    el.dataset.index = idx;
    el.dataset.pair = c.pairId;
    el.dataset.color = TERMS.findIndex(t => t.id === c.pairId);
    el.setAttribute('aria-label', lang === 'lv' ? `Paslēpta kartīte ${idx + 1}` : `Hidden card ${idx + 1}`);
    el.innerHTML = `
      <span class="card-inner">
        <span class="card-face card-back">ULDHC</span>
        <span class="card-face card-front">
          ${svgIcon(c.icon)}
          <span class="term-label full-label">${label}</span>
          <span class="term-label short-label">${shortLabel}</span>
        </span>
      </span>`;
    el.addEventListener('click', ()=> onCardClick(idx, el));
    board.appendChild(el);
  });
}

function onCardClick(idx, el){
  if(lockBoard) return;
  if(el.classList.contains('flipped') || el.classList.contains('matched')) return;
  if(flipped.length === 2) return;

  el.classList.add('flipped');
  el.setAttribute('aria-label', deck[idx].term[lang]);
  flipped.push({ idx, el });
  document.getElementById('statusMsg').textContent = '';
  document.getElementById('statusMsg').classList.remove('wrong','success');

  if(flipped.length === 2){
    moves++;
    document.getElementById('movesCount').textContent = moves;
    lockBoard = true;
    const [a,b] = flipped;
    const cardA = deck[a.idx], cardB = deck[b.idx];
    if(cardA.pairId === cardB.pairId){
      setTimeout(()=>{
        a.el.classList.add('matched');
        b.el.classList.add('matched');
        flipped = [];
        lockBoard = false;
        matchedCount++;
        showMatchInfo(cardA.term);
        if(matchedCount === TERMS.length) setTimeout(showWin, 500);
      }, 120);
    } else {
      const msg = document.getElementById('statusMsg');
      msg.textContent = STR[lang].tryAgain;
      msg.classList.add('wrong');
      a.el.classList.add('wrong'); b.el.classList.add('wrong');
      setTimeout(()=>{
        a.el.classList.remove('flipped','wrong');
        b.el.classList.remove('flipped','wrong');
        a.el.setAttribute('aria-label', lang === 'lv' ? `Paslēpta kartīte ${a.idx + 1}` : `Hidden card ${a.idx + 1}`);
        b.el.setAttribute('aria-label', lang === 'lv' ? `Paslēpta kartīte ${b.idx + 1}` : `Hidden card ${b.idx + 1}`);
        flipped = [];
        lockBoard = false;
      }, 760);
    }
  }
}

function showMatchInfo(term){
  const msg = document.getElementById('statusMsg');
  msg.textContent = `${term[lang]} – ${STR[lang].matchDesc}`;
  msg.classList.remove('wrong');
  msg.classList.add('success');
}

const COLOR_VARS = ['blue','pink','purple','lilac','cyan','amber','green','coral'];

function showWin(){
  if(isFinishing || !document.getElementById('winPanel').hidden) return;
  isFinishing = true;
  lockBoard = true;
  const board = document.getElementById('board');
  const sourceCards = [...board.querySelectorAll('.card')];
  const sourceRects = sourceCards.map(card => card.getBoundingClientRect());
  document.getElementById('statusMsg').textContent = '';
  const winPanel = document.getElementById('winPanel');
  const grid = document.getElementById('winGrid');
  grid.innerHTML = '';
  shuffledCopy(TERMS).forEach((t, index)=>{
    const colorName = COLOR_VARS[TERMS.findIndex(term => term.id === t.id)];
    const item = document.createElement('div');
    item.className = 'win-item';
    item.dataset.pair = t.id;
    item.style.setProperty('--arrival-delay', `${index * 65}ms`);
    item.style.setProperty('--pc', `var(--accent-${colorName})`);
    item.style.setProperty('--pc-soft', `var(--accent-${colorName}-soft)`);
    item.innerHTML = `${svgIcon(t.icon)}<span>${t[lang]}</span>`;
    grid.appendChild(item);
  });
  document.querySelector('.board-header').hidden = true;
  document.querySelector('.game-meta').hidden = true;
  document.getElementById('showAllBtn').hidden = true;
  board.style.display = 'none';
  winPanel.hidden = false;
  winPanel.classList.remove('has-arrived');
  winPanel.classList.add('is-arriving');

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced){
    winPanel.classList.remove('is-arriving');
    winPanel.classList.add('has-arrived');
    isFinishing = false;
    return;
  }

  const targets = new Map([...grid.querySelectorAll('.win-item')].map(item => [Number(item.dataset.pair), item.getBoundingClientRect()]));
  sourceCards.forEach((card, index)=>{
    const term = deck[index].term;
    const termIndex = TERMS.findIndex(t => t.id === term.id);
    const colorName = COLOR_VARS[termIndex];
    const start = sourceRects[index];
    const target = targets.get(term.id);
    const ghost = document.createElement('div');
    ghost.className = 'transition-card';
    ghost.style.setProperty('--tc', `var(--accent-${colorName})`);
    ghost.style.setProperty('--tc-soft', `var(--accent-${colorName}-soft)`);
    Object.assign(ghost.style, { left:`${start.left}px`, top:`${start.top}px`, width:`${start.width}px`, height:`${start.height}px` });
    ghost.innerHTML = `${svgIcon(term.icon)}<span>${term[lang]}</span>`;
    document.body.appendChild(ghost);
    const dx = target.left - start.left;
    const dy = target.top - start.top;
    const sx = target.width / start.width;
    const sy = target.height / start.height;
    ghost.animate([
      { transform:'translate3d(0,0,0) scale(1)', opacity:1, filter:'blur(0)' },
      { transform:`translate3d(${dx * .18}px,${dy * .18 - 16}px,0) scale(1.035)`, opacity:1, offset:.28 },
      { transform:`translate3d(${dx}px,${dy}px,0) scale(${sx},${sy})`, opacity:.08, filter:'blur(4px)' }
    ], { duration:1100, delay:(index % 4) * 45 + Math.floor(index / 4) * 28, easing:'cubic-bezier(.22,.72,.28,1)', fill:'forwards' });
    setTimeout(()=>ghost.remove(), 1450);
  });

  setTimeout(()=>{
    winPanel.classList.remove('is-arriving');
    winPanel.classList.add('has-arrived');
    isFinishing = false;
  }, 900);
}

function resetGame(){
  clearTimeout(revealTimer);
  revealTimer = null;
  deck = buildDeck();
  flipped = [];
  matchedCount = 0;
  moves = 0;
  lockBoard = false;
  isFinishing = false;
  document.getElementById('movesCount').textContent = 0;
  document.getElementById('statusMsg').textContent = '';
  document.getElementById('statusMsg').classList.remove('wrong','success');
  document.querySelector('.board-header').hidden = false;
  document.querySelector('.game-meta').hidden = false;
  document.getElementById('showAllBtn').hidden = false;
  document.getElementById('winPanel').hidden = true;
  document.getElementById('winPanel').classList.remove('is-arriving','has-arrived');
  document.getElementById('board').style.display = 'grid';
  renderBoard();
}

function applyLang(){
  document.documentElement.lang = lang;
  document.body.dataset.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.dataset.i18n;
    el.innerHTML = STR[lang][key];
  });
  document.getElementById('langToggle').textContent = lang === 'en' ? 'LV' : 'EN';
  document.getElementById('resourcesNavLink').href = '#resources';
  document.querySelectorAll('.localized-link').forEach(link => {
    link.href = link.dataset[`${lang}Href`];
  });
  if(window.lucide) lucide.createIcons();
  updateLogo();
  resetGame();
}

function updateLogo(){
  const logo = document.getElementById('brandLogo');
  const aboutLogo = document.getElementById('aboutLogo');
  const langKey = lang === 'en' ? 'en' : 'lv';
  const shade = theme === 'dark' ? 'white' : 'black';
  logo.src = `assets/official-lu-${langKey}-${shade}.png`;
  aboutLogo.src = `assets/dhc-logo-${langKey}-${shade}.png`;
  aboutLogo.alt = lang === 'en' ? 'UL Digital Humanities Centre' : 'LU Digitālo humanitāro zinātņu centrs';
}

function applyTheme(){
  document.body.classList.toggle('theme-dark', theme==='dark');
  document.body.classList.toggle('theme-light', theme==='light');
  updateLogo();
}

function buildNetBg(){
  const g = document.querySelector('.net-dots');
  const colors = ['var(--accent-purple)','var(--accent-lilac)','var(--accent-blue)','var(--accent-pink)'];
  const cols = 16, rows = 16, cellW = 800/cols, cellH = 800/rows;
  const pts = [];
  for(let r=0;r<rows;r++){
    for(let c=0;c<cols;c++){
      if(Math.random() > 0.7) continue;
      const jitterX = (Math.random()-0.5) * cellW * 0.85;
      const jitterY = (Math.random()-0.5) * cellH * 0.85;
      pts.push({
        x: c*cellW + cellW/2 + jitterX,
        y: r*cellH + cellH/2 + jitterY,
        r: 0.7 + Math.random()*1.3,
        o: 0.16 + Math.random()*0.2,
        c: colors[Math.floor(Math.random()*colors.length)]
      });
    }
  }

  const edgeKeys = new Set();
  const edges = [];
  pts.forEach((p,i)=>{
    const distances = pts
      .map((q,j)=> j===i ? null : { j, d:(p.x-q.x)**2 + (p.y-q.y)**2 })
      .filter(Boolean)
      .sort((a,b)=> a.d-b.d)
      .slice(0,2);
    distances.forEach(({j,d})=>{
      if(d > 95*95) return;
      const key = i<j ? `${i}-${j}` : `${j}-${i}`;
      if(edgeKeys.has(key)) return;
      edgeKeys.add(key);
      edges.push({ a:p, b:pts[j] });
    });
  });

  let html = '';
  edges.forEach(({a,b})=>{
    const dur = (16 + Math.random()*22).toFixed(1);
    const delay = (-Math.random()*dur).toFixed(1);
    const peak = (Math.max(a.o,b.o) * 0.6).toFixed(2);
    html += `<line data-c x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" style="color:${a.c};--peak:${peak};animation-duration:${dur}s;animation-delay:${delay}s"/>`;
  });
  pts.forEach(p=>{
    html += `<circle data-c cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.r.toFixed(2)}" style="color:${p.c};opacity:${p.o.toFixed(2)}"/>`;
  });
  g.innerHTML = html;
}

document.getElementById('langToggle').addEventListener('click', ()=>{
  lang = lang === 'en' ? 'lv' : 'en';
  applyLang();
  history.replaceState(null, '', lang === 'lv' ? '#lv' : '#en');
});
document.getElementById('themeToggle').addEventListener('click', ()=>{
  theme = theme === 'dark' ? 'light' : 'dark';
  applyTheme();
});
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', ()=>{
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', ()=>{
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('playAgainBtn').addEventListener('click', resetGame);
document.getElementById('showAllBtn').addEventListener('click', ()=>{
  if(lockBoard) return;
  lockBoard = true;
  document.querySelectorAll('.card').forEach((card, index)=>{
    card.querySelector('.card-inner').style.transitionDelay = `${index * 105}ms`;
    card.classList.add('flipped','matched');
    card.setAttribute('aria-label', deck[index].term[lang]);
  });
  revealTimer = setTimeout(()=>{
    document.querySelectorAll('.card').forEach(card => { card.querySelector('.card-inner').style.transitionDelay = ''; });
    showWin();
  }, 2400);
});

const fontScales = [0.92, 1, 1.14];
let fontScaleIndex = Number(localStorage.getItem('dhc-font-scale') || 1);
function applyFontScale(){
  fontScaleIndex = Math.max(0, Math.min(fontScales.length - 1, fontScaleIndex));
  document.documentElement.style.setProperty('--font-scale', fontScales[fontScaleIndex]);
  document.getElementById('fontDecrease').disabled = fontScaleIndex === 0;
  document.getElementById('fontIncrease').disabled = fontScaleIndex === fontScales.length - 1;
  localStorage.setItem('dhc-font-scale', fontScaleIndex);
}
document.getElementById('fontDecrease').addEventListener('click', ()=>{ fontScaleIndex--; applyFontScale(); });
document.getElementById('fontIncrease').addEventListener('click', ()=>{ fontScaleIndex++; applyFontScale(); });

const hash = window.location.hash.replace('#','').toLowerCase();
const requestedLanguage = new URLSearchParams(window.location.search).get('lang') || hash;
if(requestedLanguage === 'en'){
  lang = 'en';
} else if(requestedLanguage === 'lv'){
  lang = 'lv';
}

function buildResourceDotArt(){
  const patterns = {
    'visual-teikas':[24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39],
    'visual-aira':[3,4,11,12,19,20,27,28,35,36,43,44,51,52,59,60],
    'visual-dh':[0,7,9,14,18,21,27,28,35,36,42,45,49,54,56,63],
    'visual-games':[1,6,10,13,17,18,19,20,21,22,24,25,27,28,30,31,32,33,34,35,36,37,38,39,40,42,45,47,48,55,57,62]
  };
  document.querySelectorAll('.resource-dot-art').forEach(art=>{
    const type = Object.keys(patterns).find(name=>art.classList.contains(name));
    const accents = new Set(patterns[type] || []);
    const fragment = document.createDocumentFragment();
    const dotCount = 64;
    for(let index=0;index<dotCount;index++){
      const dot = document.createElement('span');
      if(accents.has(index)) dot.className = 'is-accent';
      fragment.appendChild(dot);
    }
    art.replaceChildren(fragment);
  });
}

buildNetBg();
buildResourceDotArt();
applyFontScale();
applyTheme();
applyLang();
