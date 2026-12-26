// Every string, figure and piece of data on the site lives here.
// Fonte unica: testi, servizi, FAQ, articoli, progetti e dati di MTR Design.

export const SITE = {
  name: 'MTR Design',
  fullName: 'Maria Teresa Rogani',
  role: 'Full-Stack Web Developer & Product Designer',
  email: 'info@mtrdesign.me',
  phoneDisplay: '379 360 3321',
  whatsapp: '393793603321',
  vat: '02136780430',
  location: 'Macerata, Marche',
  education: ['Diploma Grafica Pubblicitaria', 'Laurea in Tecniche della Comunicazione Visiva, Accademia di Belle Arti di Macerata'],
}

export const WHATSAPP_URL = `https://wa.me/${SITE.whatsapp}`

export const PHOTOS = {
  monolith: { src: '/images/monolith.webp', alt: 'Casa in cemento a vista con una lunga finestra scura su un cortile di ciottoli grigi' },
  cantilever: { src: '/images/cantilever.webp', alt: 'Casa in cemento a sbalzo al crepuscolo, illuminata dall’interno' },
  courtyard: { src: '/images/courtyard.webp', alt: 'Cortile in cemento con un acero e una vasca nera riflettente' },
  pavilion: { src: '/images/pavilion.webp', alt: 'Padiglione con un tetto sottile su colonne snelle' },
  stair: { src: '/images/stair.webp', alt: 'Scala in cemento illuminata da una fessura di luce' },
  stack: { src: '/images/stack.webp', alt: 'Volumi in cemento sfalsati con terrazze piantumate' },
  timber: { src: '/images/timber.webp', alt: 'Casa con tetto a due falde rivestita in legno scuro' },
  gallery: { src: '/images/gallery.webp', alt: 'Galleria vuota e luminosa con una panca' },
  lobby: { src: '/images/lobby.webp', alt: 'Atrio con parete curva e lunga reception in travertino' },
  studio: { src: '/images/studio.webp', alt: 'Scrivania di studio con disegni e campioni vicino a finestre alte' },
  aboutBanner: { src: '/images/chi-sono-banner.webp', alt: 'Banner a tutta larghezza con il collage grafico di MTR Design: M. Teresa Rogani, skill, design e codice per il web, lavori scelti, stack, note e GitHub' },
  dewlab: { src: '/images/dewlab.webp', alt: 'Home page del sito Dewlab, e-commerce di skincare' },
  dewlabShop: { src: '/images/dewlab-shop.webp', alt: 'Catalogo del sito Dewlab con ricerca, filtri e griglia dei prodotti' },
  dewlabQuiz: { src: '/images/dewlab-quiz.webp', alt: 'Quiz della pelle del sito Dewlab con la prima domanda e le risposte' },
  sage: { src: '/images/sage.webp', alt: 'Home page dell’invito di matrimonio digitale Sage, con i nomi Soria e Antoine sullo sfondo della cascata' },
  sageVenues: { src: '/images/sage-venues.webp', alt: 'Sezione del sito Sage con orari, indirizzi e link Mappa di cerimonia e ricevimento' },
  sageStory: { src: '/images/sage-story.webp', alt: 'Pagina La nostra storia del sito Sage, con il titolo Come è iniziato tutto' },
  sageRsvp: { src: '/images/sage-rsvp.webp', alt: 'Modulo RSVP del sito Sage con nome, email, presenza, numero di ospiti ed esigenze alimentari' },
  stackd: { src: '/images/stackd.webp', alt: 'Home page del sito Stackd, con il logo, il locale illustrato e il pulsante Trova un locale su sfondo rosso ketchup' },
  stackdLocations: { src: '/images/stackd-locations.webp', alt: 'Pagina Locali del sito Stackd con ricerca, filtri, elenco dei locali e mappa illustrata' },
  stackdMenu: { src: '/images/stackd-menu.webp', alt: 'Pagina Menu del sito Stackd con filtri a chip, ricerca e schede dei burger' },
  stackdBuild: { src: '/images/stackd-build.webp', alt: 'Pagina Crea un burger del sito Stackd con illustrazione del burger e scelta di pane e proteina' },
  cramly: { src: '/images/cramly-home.webp', alt: 'Home page di Cramly con il titolo Assistente di studio, il robot incappucciato e il pulsante Carica un file' },
  cramlyApp: { src: '/images/cramly-app.webp', alt: 'Libreria di Cramly con statistiche, ricerca, filtri per materia e tre documenti di esempio' },
  cramlyChat: { src: '/images/cramly-chat.webp', alt: 'Pagina Chiedi a Cramly con la chat, le domande suggerite e il pannello con riassunto e punti chiave' },
  cramlyFlashcards: { src: '/images/cramly-flashcards.webp', alt: 'Pagina Flashcard di Cramly con la domanda Cosa produce la mitosi e i pulsanti di valutazione' },
  cramlyQuiz: { src: '/images/cramly-quiz.webp', alt: 'Pagina Quiz di pratica di Cramly con il quiz Divisione cellulare: mitosi e meiosi' },
  raster: { src: '/images/raster.webp', alt: 'Home page del sito RASTER/27, conferenza immaginaria su pixel, tipografia, interfacce e sistemi' },
  rasterProgram: { src: '/images/rasterProgram.webp', alt: 'Sezione Percorsi del sito RASTER/27 con le quattro tracce Render, Interfaccia, Artigianato e Sistemi' },
  rasterPass: { src: '/images/rasterPass.webp', alt: 'Sezione pass e capienza del sito RASTER/27 con 488 pass venduti su 640' },
  pixelforge: { src: '/images/pixelforge.png', alt: 'Home page di PixelForge, convertitore di immagini con IA' },
  workshop: { src: '/images/workshop.webp', alt: 'Modelli in cartone e legno su un tavolo da lavoro' },
} as const

export type PhotoKey = keyof typeof PHOTOS

// ---------------------------------------------------------------------------
// Navigazione

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/chi-sono', label: 'Chi sono' },
  { to: '/servizi', label: 'Servizi' },
  { to: '/demo', label: 'Demo' },
  { to: '/app', label: 'App' },
  { to: '/blog', label: 'Blog / News' },
] as const

// ---------------------------------------------------------------------------
// Progetti selezionati

export type Project = {
  slug: string
  index: string
  name: string
  category: string
  /** Optional live site link; shows the project as a live example. Add the real URL here when the shop is online. */
  href?: string
  /** Slug del prototipo in PROTOTYPES (src/data/prototypes.ts), se il progetto è un prototipo: i link portano alla scheda interna. */
  prototypeSlug?: string
  tone: 'signal' | 'flare' | 'ash'
  cover: PhotoKey
  gallery: PhotoKey[]
}

export const PROJECTS: Project[] = [
  { slug: 'dewlab', index: '01', name: 'Dewlab', category: 'E-commerce', tone: 'signal', cover: 'dewlab', gallery: ['dewlab', 'dewlabShop', 'dewlabQuiz'], href: 'https://dewlab-skincare-shop-l6ltq9.freebuff.site/', prototypeSlug: 'devlab' },
  { slug: 'sage', index: '02', name: 'Sage', category: 'Sito web', tone: 'flare', cover: 'sage', gallery: ['sageVenues', 'sageStory', 'sageRsvp'], href: 'https://mtrdesgn.lovable.app/', prototypeSlug: 'sage' },
  { slug: 'stackd', index: '03', name: 'Stackd', category: 'Ordini online', tone: 'ash', cover: 'stackd', gallery: ['stackdLocations', 'stackdMenu', 'stackdBuild'], href: 'https://burger-delivery-eight.vercel.app/', prototypeSlug: 'stackd' },
  { slug: 'cramly', index: '04', name: 'Cramly', category: 'Web app con IA', tone: 'signal', cover: 'cramly', gallery: ['cramlyApp', 'cramlyChat', 'cramlyFlashcards'], href: 'https://cramly-hfl1u7-preview.freebuff.site/', prototypeSlug: 'cramly' },
  { slug: 'raster', index: '05', name: 'RASTER/27', category: 'Sito evento', tone: 'ash', cover: 'raster', gallery: ['raster', 'rasterProgram', 'rasterPass'], href: 'https://eventi-e-conferenze.vercel.app/#/', prototypeSlug: 'raster' },
]

export const FEATURED = PROJECTS.map((p) => p.slug)

// Parole chiave della fascia nera in home

export const MARQUEE = [
  'Consulenza strategica & UX/UI',
  'Landing page',
  'Siti web & web app',
  'Sito Gestito',
  'Identità visiva & grafica',
  'Gestione CMS',
  'SEO & AI',
] as const

// ---------------------------------------------------------------------------
// Home

export const HOME = {
  eyebrow: 'Freelance ',
  title: ['Il digitale,', 'più umano.'],
  role: SITE.role,
  intro:
    'Sono M. Teresa Rogani, Full-Stack Web Developer & Product Designer. Affianco professionisti e piccole imprese nella creazione di progetti digitali curati e intuitivi.',
  explore: 'Scopri chi sono',
  view: 'Raccontami il tuo progetto',
  stats: [
    { value: 6, unit: '', label: 'Aree di competenza' },
    { value: 3, unit: '', label: 'Pilastri del metodo' },
    { value: 5, unit: '', label: 'Progetti selezionati' },
  ],
  bigWord: ['MTR', 'design'],
  approach: {
    label: 'Il mio modo di lavorare',
    lead: 'Un buon progetto parte dalle domande giuste.',
    rest: 'Strategia, design e tecnologia lavorano insieme. Il risultato deve avere senso per la tua attività e per le persone che vuoi raggiungere.',
    tags: [
      {
        label: 'Prima le persone',
        tone: 'signal' as const,
        body: 'Ascolto obiettivi e priorità prima di disegnare. Il progetto parte da chi lo userà e da ciò che serve davvero alla tua attività.',
      },
      {
        label: 'Bellezza con un perché',
        tone: 'outline' as const,
        body: 'Ogni scelta visiva ha un motivo: tipografia, colori e spazi guidano lo sguardo e rendono il messaggio chiaro.',
      },
      {
        label: 'Soluzioni che durano',
        tone: 'ink' as const,
        body: 'Uso strumenti solidi e tecnologie mantenibili, perché il sito resti veloce, accessibile e facile da aggiornare nel tempo.',
      },
    ],
    cards: [
      { value: 6, unit: '', label: 'Aree di competenza' },
      { value: 3, unit: '', label: 'Pilastri del metodo' },
      { value: 5, unit: '', label: 'Progetti selezionati' },
    ],
    rating: 'Macerata · Online ovunque',
    happy: 'Umanesimo Digitale',
    bigLabel: 'Aree di competenza',
    bigValue: 6,
  },
  perChi: {
    label: 'Per chi lavoro',
    title: ['Ogni mestiere,', 'la sua vetrina.'],
    body: 'Ristorazione, commercio, studi professionali e piccole imprese: un sito ben fatto fa trovare l’attività, ne comunica il valore e la rende credibile.',
    businessTypes: ['Gelateria', 'Pizzeria', 'Negozio', 'Laboratorio', 'Studio', 'Artigiano', 'B&B', 'Ristorante', 'Bar', 'Professionista', 'Piccola attività', 'Altro'],
    people: ['Solo io', '2–5 persone', '6–10 persone', 'Più di 10 persone'],
    onlineStatus: ['Non ho un sito', 'Ho un sito da migliorare', 'Ho un sito che non mi rappresenta più', 'Vorrei solo un ritocco'],
    goals: ['Farmi trovare e raccontarmi meglio', 'Ricevere richieste di preventivo', 'Partire con una landing page', 'Rinnovare l’identità visiva', 'Mettere in ordine la parte tecnica'],
  },
  faq: {
    title: ['Qualche risposta,', 'prima di iniziare.'],
    link: 'Tutte le FAQ',
  },
  selected: { title: 'Progetti selezionati', link: 'Parliamone', demosLink: 'Scopri le demo' },
  cta: {
    title: ['Hai un’idea in mente?', 'Facciamole spazio, insieme.'],
    body: 'Partiamo da una chiacchierata senza impegno: mettiamo a fuoco le tue esigenze e capiamo quale strada può funzionare.',
    button: 'Richiedi una consulenza',
  },
}

// ---------------------------------------------------------------------------
// Chi sono & Metodo

export const STUDIO = {
  eyebrow: 'Chi sono & Metodo',
  title: ['Progetto il digitale', 'con sguardo umano.'],
  intro: 'Credo in una tecnologia che avvicina, semplifica e lascia spazio alle persone. Per questo unisco sensibilità visiva e pensiero progettuale.',
  bioTitle: 'M. Teresa',
  bio: [
    'Full-Stack Web Developer & Product Designer. Progetto e sviluppo siti e applicazioni web in tutte le fasi: interfaccia, logica applicativa, database, integrazioni API/AI e messa in produzione.',
    'Unisco la mia base visiva (architettura dell’informazione, leggibilità, accessibilità WCAG) allo sviluppo front-end e back-end, per consegnare prodotti coerenti, facili da mantenere e pronti all’uso. Così tra design e codice non ci sono passaggi intermedi.',
  ],
  education: 'Formata per creare, curiosa per innovare.',
  stack: 'UX/UI · HTML5 · CSS3 · JavaScript · TypeScript · React · Next.js · Tailwind CSS · WordPress · Node.js · Python · Supabase · SEO · JSON-LD · Git · Vercel',
  stats: [
    { value: 6, unit: '', label: 'Aree di competenza' },
    { value: 3, unit: '', label: 'Pilastri del metodo' },
    { value: 3, unit: '', label: 'Tappe del percorso' },
    { value: 5, unit: '', label: 'Progetti selezionati' },
  ],
  skillsTitle: ['Architettura, codice e', 'cura visiva.'],
  skillsIntro: 'Non separo estetica e ingegneria: progetto interfacce, logica applicativa, dati e messa in produzione come un unico sistema.',
  skills: [
    { title: 'Design & Direzione Visiva', body: 'Sistemi di interfaccia, gerarchia tipografica, UX/UI, prototipi e accessibilità WCAG pensati per reggere contenuti reali, non solo mockup.' },
    { title: 'Front-End & Applicazioni', body: 'React, Next.js (App Router), TypeScript, Node.js, Tailwind CSS, gestione dei dati tra browser e server, micro-interazioni e performance su mobile.' },
    { title: 'Back-End, Dati & AI', body: 'API REST, database relazionali (PostgreSQL / Supabase), autenticazione, flussi di pagamento/automazione e integrazioni LLM con Python, limiti di sicurezza e risposte di riserva.' },
    { title: 'SEO Tecnica & Geografia dei Contenuti', body: 'Struttura semantica, JSON-LD, sitemap, robots, llms.txt, metadati e copy progettati per indicizzazione classica e motori generativi.' },
    { title: 'Deploy, Sicurezza & Continuità', body: 'Git/GitHub, CI/CD, Vercel, DNS/hosting, variabili d’ambiente, backup, monitoraggio e manutenzione evolutiva.' },
    { title: 'CMS & WordPress (quando serve)', body: 'Soluzioni gestibili in autonomia o in formula a canone per chi ha bisogno di redazione semplice, senza forzare un CMS dove serve un’app: temi, plugin, ruoli, blog, aggiornamenti e sicurezza.' },
  ],
  methodTitle: 'La tecnologia ha valore quando migliora la vita di chi la usa.',
  methodBody: 'Progetto strumenti accessibili, rispettosi del tempo e delle esigenze delle persone. Un sito deve farsi capire, funzionare su mobile e aiutare a raggiungere un obiettivo.',
  method: [
    { title: 'Ascolto e direzione', body: 'Obiettivi, persone e priorità prima delle soluzioni.' },
    { title: 'Progetto e costruisco', body: 'Esperienza chiara, curata e coerente con l’identità.' },
    { title: 'Verifico e accompagno', body: 'Controllo su schermi diversi e aiuto nella gestione.' },
  ],
  cta: {
    title: 'Ogni progetto inizia da una conversazione. Parliamo della tua idea.',
    button: 'Contattami',
  },
}

// ---------------------------------------------------------------------------
// Servizi & Formule

type Service = {
  id: string
  index: string
  title: string
  label: string
  price: string
  description: string
  forWho: string
  includes: string[]
  outcome: string
}

export const SERVICES: Service[] = [
  {
    id: 'consulenza',
    index: '01',
    title: 'Consulenza strategica & UX/UI',
    label: 'Direzione e progettazione',
    price: 'da 150 €',
    description: 'Mettere ordine nelle idee, definire priorità, progettare percorsi intuitivi e utili.',
    forWho: 'Parte da un’idea o ha un sito che non racconta più il proprio valore.',
    includes: ['Messa a fuoco', 'Architettura e percorsi', 'Prototipo e verifica'],
    outcome: 'Direzione chiara, mappa del sito, prototipo navigabile.',
  },
  {
    id: 'landing',
    index: '02',
    title: 'Landing page',
    label: 'Pagina singola',
    price: 'da 500 €',
    description: 'Pagina chiara e orientata all’azione per presentare un servizio e portare al contatto.',
    forWho: 'Vende un servizio preciso e vuole richieste di preventivo.',
    includes: ['Un solo obiettivo', 'Testi e struttura', 'Modulo di contatto'],
    outcome: 'Landing online pronta a raccogliere richieste.',
  },
  {
    id: 'siti',
    index: '03',
    title: 'Siti web & web app su misura',
    label: 'Progetto personalizzato',
    price: 'da 1.500 €',
    description: 'Siti e applicazioni responsive, veloci, accessibili, costruiti sull’identità.',
    forWho: 'Vuole un sito costruito sulla propria identità, non su un template.',
    includes: ['Design su misura', 'Velocità e accessibilità', 'Contenuti e dettagli'],
    outcome: 'Sito online + formazione breve.',
  },
  {
    id: 'sito-gestito',
    index: '04',
    title: 'Formula “Sito Gestito”',
    label: 'WaaS · Senza pensieri tecnici',
    price: 'da 1.500 € + 59 €/mese',
    description: 'Progetto su misura più gestione continuativa: hosting, dominio, aggiornamenti, backup, modifiche periodiche, monitoraggio, referente unico.',
    forWho: 'Preferisce dedicarsi al proprio lavoro e lasciare a me la parte tecnica.',
    includes: ['La parte tecnica resta a me', 'Modifiche periodiche', 'Monitoraggio e assistenza'],
    outcome: 'Sito sempre in ordine, con attività e ore definite insieme.',
  },
  {
    id: 'identita',
    index: '05',
    title: 'Identità visiva & grafica',
    label: 'Identità e comunicazione',
    price: 'da 600 €',
    description: 'Linguaggio visivo coerente e riconoscibile: identità, materiali digitali e strumenti.',
    forWho: 'Vuole essere riconoscibile su ogni supporto, dal biglietto al sito.',
    includes: ['Segni e sistema', 'Materiali', 'Applicazione digitale'],
    outcome: 'Piccolo manuale d’uso e file pronti.',
  },
  {
    id: 'cms',
    index: '06',
    title: 'Gestione di siti e account CMS esistenti',
    label: 'Manutenzione & gestione',
    price: 'da 79 €/mese',
    description: 'Siti e shop già online su WordPress, Shopify, Wix, Squarespace e altri CMS: aggiornamenti, backup, sicurezza, piccole modifiche.',
    forWho: 'Ha già un sito o uno shop e vuole qualcuno che lo tenga in ordine.',
    includes: ['Aggiornamenti e sicurezza', 'Contenuti e modifiche', 'Monitoraggio'],
    outcome: 'Sito o shop sempre in ordine.',
  },
]

export const SERVICES_NOTE = {
  title: 'Una formula davvero su misura.',
  body: 'Ogni attività ha tempi e necessità diversi. Obiettivi, contenuti e modalità di collaborazione si definiscono insieme, con un percorso chiaro fin dall’inizio.',
  conditions: 'Preventivo scritto prima di decidere, nessun costo nascosto, pagamento a rate possibile.',
}

// ---------------------------------------------------------------------------
// Blog & News

export type Post = {
  slug: string
  title: string
  category: string
  date: string
  minutes: number
  author: string
  topics: string[]
  photo: PhotoKey
  excerpt: string
  body: string[]
}

export const POSTS: Post[] = [
  {
    slug: 'intelligenza-artificiale-design',
    title: 'Intelligenza artificiale e design: una collaborazione, non una sostituzione.',
    category: 'Design & tecnologia',
    date: '2026-12-06',
    minutes: 5,
    author: 'Maria Teresa Rogani',
    topics: ['Intelligenza artificiale', 'Web design', 'Graphic design'],
    photo: 'studio',
    excerpt: 'L’intelligenza artificiale può aiutarci a esplorare e accelerare. Ma un progetto efficace nasce ancora dall’ascolto, dalle domande giuste e da scelte consapevoli.',
    body: [
      'L’intelligenza artificiale è entrata anche nel mondo della creatività. Per chi progetta siti e identità visive è ormai una compagna di lavoro quotidiana. Ma è una compagna, appunto: se smettiamo di delegarle il senso del progetto, ci aiuta a fare meglio e più in fretta.',
      'Un aiuto per esplorare, non una scorciatoia per decidere. L’AI è utile per generare spunti, riassumere informazioni e aprire direzioni che da soli non avremmo considerato. Non conosce però le persone, la storia e i valori di un’attività. Le sue proposte sono un punto di partenza da verificare, non una risposta pronta.',
      'Dove entra il lavoro di una designer. Il mestiere resta fatto di ascolto, direzione, cura del dettaglio e verifica. L’AI può suggerire una gerarchia o un testo, ma la scelta di cosa dire e come dirlo nasce dalle domande giuste e dal confronto con chi quel progetto lo vive. La responsabilità resta umana.',
      'Una sinergia fatta di strumenti e sensibilità. Il rapporto più utile è un dialogo: l’AI esplora, la persona seleziona e corregge. Serve sguardo critico per riconoscere ciò che funziona, eliminare il superfluo e mantenere coerenza con l’identità del progetto.',
      'La tecnologia migliore è quella che lascia spazio alle persone. Usare gli strumenti con intenzione significa dedicare meno tempo alle attività ripetitive e più tempo all’ascolto e alla relazione. Il risultato è un progetto più umano, non più automatico.',
    ],
  },
]

export const BLOG = {
  eyebrow: 'Blog & News',
  title: ['Idee, appunti e', 'novità.'],
  intro: 'Uno spazio per parlare di design, esperienze digitali e progetti pensati intorno alle persone.',
}

// ---------------------------------------------------------------------------
// FAQ

type FaqItem = { q: string; a: string }
type FaqGroup = { title: string; items: FaqItem[] }

export const FAQ_GROUPS: FaqGroup[] = [
  {
    title: 'Servizi & Formule',
    items: [
      {
        q: 'A chi si rivolgono i servizi?',
        a: 'A professioniste, piccole attività e realtà locali: gelaterie, pizzerie, negozi, laboratori, studi, artigiani e B&B. In generale, a chi vuole una presenza online chiara e curata, o vuole rimettere in ordine un sito che non racconta più il proprio valore.',
      },
      {
        q: 'Di quali servizi ti occupi?',
        a: 'Consulenza strategica & UX/UI, landing page, siti web & web app su misura, Formula Sito Gestito, identità visiva & grafica e gestione di siti e account CMS esistenti.',
      },
      {
        q: 'Che differenza c’è tra Sito Gestito e sito consegnato in codice?',
        a: 'Con la Formula Sito Gestito la parte tecnica resta a me: hosting, dominio, aggiornamenti, backup, modifiche periodiche e monitoraggio. Con la consegna in codice hai repository GitHub, deploy e account intestati a te, con documentazione e una formazione breve. Il sito è tuo e non dipende più da me per restare online.',
      },
    ],
  },
  {
    title: 'Prezzi & Tempi',
    items: [
      {
        q: 'Quanto costa e quanto tempo serve?',
        a: 'Si parte da 150 € per la consulenza strategica & UX/UI, da 500 € per una landing page, da 600 € per l’identità visiva, da 1.500 € per un sito su misura o la Formula Sito Gestito (da 1.500 € + 59 €/mese) e da 79 €/mese per la gestione di siti e account CMS esistenti. Una landing page richiede pochi giorni; un sito o una web app articolati fino a un paio di mesi. Tempi e costi finali sono definiti nel preventivo scritto.',
      },
      {
        q: 'Cosa comprende il prezzo di partenza?',
        a: 'Ogni servizio parte da un prezzo di partenza e comprende ciò che trovi indicato nella voce del servizio: le attività e i risultati previsti, definiti insieme. Prima di decidere ricevi un preventivo scritto, senza costi nascosti.',
      },
      {
        q: 'Posso pagare a rate?',
        a: 'Sì, il pagamento a rate è possibile. Le modalità vengono definite insieme nel preventivo.',
      },
      {
        q: 'Ho un budget di circa 500 €: cosa posso fare?',
        a: 'Con un budget di circa 500 € puoi partire da una consulenza strategica & UX/UI (da 150 €) per mettere a fuoco priorità e direzione, oppure da una landing page (da 500 €) se hai un servizio preciso da presentare e vuoi ricevere richieste di preventivo.',
      },
      {
        q: 'Quanto tempo ci vuole per un progetto?',
        a: 'Dipende dal tipo di progetto: una landing page richiede pochi giorni, mentre un sito o una web app articolati possono richiedere fino a un paio di mesi. Tempi e costi finali sono sempre definiti nel preventivo scritto.',
      },
    ],
  },
  {
    title: 'Metodo & Collaborazione',
    items: [
      {
        q: 'Come inizia una collaborazione?',
        a: 'Con una prima chiacchierata senza impegno, via modulo, WhatsApp o telefono. Mettiamo a fuoco le tue esigenze e capiamo quale strada può funzionare; poi arriva il preventivo scritto.',
      },
      {
        q: 'Lavori anche con clienti fuori da Macerata?',
        a: 'Sì. Sono a Macerata, nelle Marche, e seguo progetti online in tutta Italia. L’incontro online è disponibile ovunque.',
      },
    ],
  },
  {
    title: 'Tecnologia & AI',
    items: [
      {
        q: 'Come usi l’intelligenza artificiale nei tuoi progetti?',
        a: 'L’AI mi aiuta a esplorare spunti, sintetizzare informazioni e aprire direzioni. Il progetto però nasce dall’ascolto, dalle domande giuste e da scelte consapevoli: le proposte dell’AI vengono sempre verificate e la responsabilità resta umana.',
      },
    ],
  },
]

export const FAQ_PAGE = {
  eyebrow: 'FAQ',
  title: ['Qualche risposta,', 'prima di iniziare.'],
  intro: 'Se hai un’esigenza specifica, possiamo parlarne durante una prima chiacchierata senza impegno.',
  contactLink: 'Vai ai contatti',
  topicsLabel: 'Argomenti',
  listLabel: 'Domande frequenti',
  metaDescription: 'Risposte su servizi, prezzi, tempi, metodo e intelligenza artificiale di MTR Design.',
}

// ---------------------------------------------------------------------------
// Contatti

export const CONTACT = {
  eyebrow: 'Parliamone / Contatti',
  title: ['Il prossimo progetto', 'potrebbe iniziare qui.'],
  intro: 'Hai un’idea, una domanda o vuoi capire da dove partire? Raccontamela: ogni buon progetto comincia con un confronto.',
  chatTitle: 'Una prima chiacchierata, senza impegno.',
  chatBody: 'Conosciamoci e mettiamo a fuoco quello che ti serve. Ti aiuterò a individuare i prossimi passi, con chiarezza e senza fretta.',
  office: 'Macerata, Marche — Incontro online disponibile ovunque.',
  projectTypes: ['Consulenza strategica & UX/UI', 'Sito web o web app', 'Formula Sito Gestito', 'Sito su misura, in codice', 'Identità visiva & grafica', 'Non so ancora, ne parliamo'],
  formNote: 'Si apre WhatsApp con il messaggio già pronto; controllalo e premi Invia. Il sito non invia dati.',
  formButton: 'Continua su WhatsApp',
  whatsappButton: 'Scrivimi su WhatsApp',
}

export const COOKIE = {
  eyebrow: 'Cookie policy',
  title: ['Cookie', 'policy.'],
}

export const PRIVACY = {
  eyebrow: 'Privacy policy',
  title: ['Informativa sulla', 'privacy.'],
}

// ---------------------------------------------------------------------------
// Footer

export const FOOTER = {
  pitch: 'Web e graphic design da Macerata, con progetti seguiti online in tutta Italia.',
  invite: {
    title: 'Hai un progetto in mente? Mettiamolo a fuoco, insieme.',
    primary: 'Raccontami la tua idea',
    secondary: 'Oppure scrivimi su WhatsApp',
  },
  exploreTitle: 'Esplora',
  explore: [
    { to: '/', label: 'Home' },
    { to: '/chi-sono', label: 'Chi sono' },
    { to: '/servizi', label: 'Servizi' },
    { to: '/sito-in-codice', label: 'Sito in codice' },
    { to: '/demo', label: 'Demo' },
    { to: '/app', label: 'App' },
    { to: '/blog', label: 'Blog & News' },
    { to: '/faq', label: 'FAQ' },
  ],
  contactTitle: 'Contatti',
  legal: [
    { to: '/privacy-policy', label: 'Privacy' },
    { to: '/cookie-policy', label: 'Cookie' },
  ],
  cookieButton: 'Preferenze cookie',
}

// ---------------------------------------------------------------------------
// Pagine legali

export const LEGAL = {
  updated: 'Ultimo aggiornamento: 6 dicembre 2026',
  privacy: [
    {
      heading: 'Titolare del trattamento',
      paragraphs: [
        'Il titolare del trattamento è Maria Teresa Rogani, MTR Design, P. IVA 02136780430, Macerata (Marche). Per qualunque richiesta puoi scrivere a info@mtrdesign.me.',
      ],
    },
    {
      heading: 'Dati e modulo contatti',
      paragraphs: [
        'Il modulo di contatti del sito non invia dati: prepara un messaggio e apre WhatsApp con il testo già pronto. I dati inseriti nel modulo restano nel tuo browser e non vengono trasmessi dal sito.',
        'Quando scegli di inviare il messaggio tramite WhatsApp, si applica l’informativa sulla privacy di WhatsApp. I dati che ricevo (nome, email, tipologia di progetto, testo del messaggio) vengono usati solo per rispondere alla tua richiesta.',
      ],
    },
    {
      heading: 'Pulsanti di condivisione degli articoli',
      paragraphs: [
        'I pulsanti di condivisione di WhatsApp, LinkedIn e Facebook si aprono solo se li selezioni. Nessun dato viene inviato a questi servizi prima della tua scelta.',
      ],
    },
    {
      heading: 'Preferenze e consenso',
      paragraphs: [
        'Le preferenze salvate nel browser (per esempio le scelte sui cookie) restano nel localStorage del tuo dispositivo e puoi cancellarle in qualsiasi momento dalle impostazioni del browser o dal pulsante “Preferenze cookie”.',
        'Le risorse di terze parti vengono caricate solo previo consenso. Il sito non usa analytics, pixel o cookie proprietari di tracciamento.',
      ],
    },
    {
      heading: 'Diritti dell’interessato',
      paragraphs: [
        'Puoi chiedere accesso, rettifica, cancellazione, limitazione o portabilità dei tuoi dati, e opporti al loro trattamento, scrivendo a info@mtrdesign.me. Hai inoltre il diritto di proporre reclamo al Garante per la protezione dei dati personali.',
      ],
    },
    {
      heading: 'Aggiornamenti',
      paragraphs: [
        'Questa informativa può essere aggiornata per riflettere modifiche al sito o alla normativa. La data dell’ultimo aggiornamento è indicata in cima alla pagina.',
      ],
    },
  ],
  cookie: [
    {
      heading: 'Nessun tracciamento',
      paragraphs: [
        'Il sito non usa analytics, pixel o cookie proprietari di tracciamento. Non raccoglie dati di navigazione per profilazione o pubblicità.',
      ],
    },
    {
      heading: 'Preferenze salvate nel browser',
      paragraphs: [
        'Le preferenze (per esempio la scelta sui cookie) vengono salvate nel localStorage del tuo dispositivo. Restano sul tuo browser e puoi cancellarle dalle impostazioni del browser o dal pulsante “Preferenze cookie”.',
      ],
    },
    {
      heading: 'Preferenze e consenso',
      paragraphs: [
        'Le risorse di terze parti vengono caricate solo previo consenso. Il sito non usa analytics, pixel o cookie proprietari di tracciamento.',
      ],
    },
    {
      heading: 'Contenuti esterni',
      paragraphs: [
        'Le risorse di terze parti, come i servizi di condivisione degli articoli, vengono caricate solo previo consenso e solo dopo che hai scelto di usarle. I pulsanti di condivisione si aprono solo se li selezioni.',
      ],
    },
    {
      heading: 'Come gestire le preferenze',
      paragraphs: [
        'Puoi modificare le tue preferenze in qualsiasi momento dal pulsante “Preferenze cookie” nel footer e nella cookie policy. Da qui puoi accettare tutti i servizi o mantenere solo quelli necessari.',
      ],
    },
    {
      heading: 'Aggiornamenti',
      paragraphs: [
        'Questa cookie policy può essere aggiornata per riflettere modifiche al sito o alla normativa. La data dell’ultimo aggiornamento è indicata in cima alla pagina.',
      ],
    },
  ],
}

export const NOT_FOUND = {
  eyebrow: 'Errore 404',
  title: ['Nessun progetto', 'su questa pagina'],
  body: 'La pagina che cercavi non esiste o è stata spostata. Torna all’inizio o dai un’occhiata ai servizi.',
  home: 'Torna alla home',
  link: 'Vedi i servizi',
}
