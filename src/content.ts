// Every string, figure and piece of data on the site lives here.
// Fonte unica: testi, servizi, FAQ, articoli, progetti e dati di MTR Design.

export const SITE = {
  name: 'MTR Design',
  fullName: 'Maria Teresa Rogani',
  role: 'Web Designer & AI Developer',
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
  workshop: { src: '/images/workshop.webp', alt: 'Modelli in cartone e legno su un tavolo da lavoro' },
  personA: { src: '/images/person-a.webp', alt: '' },
  personB: { src: '/images/person-b.webp', alt: '' },
  personC: { src: '/images/person-c.webp', alt: '' },
  personD: { src: '/images/person-d.webp', alt: '' },
  personE: { src: '/images/person-e.webp', alt: '' },
  personF: { src: '/images/person-f.webp', alt: '' },
  clientA: { src: '/images/client-a.webp', alt: '' },
  clientB: { src: '/images/client-b.webp', alt: '' },
  clientC: { src: '/images/client-c.webp', alt: '' },
} as const

export type PhotoKey = keyof typeof PHOTOS

// ---------------------------------------------------------------------------
// Navigazione

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/chi-sono', label: 'Chi sono' },
  { to: '/servizi', label: 'Servizi' },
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
  tone: 'signal' | 'flare' | 'ash'
  cover: PhotoKey
  gallery: PhotoKey[]
}

export const PROJECTS: Project[] = [
  { slug: 'dewlab', index: '01', name: 'Dewlab', category: 'E-commerce', tone: 'signal', cover: 'studio', gallery: ['studio', 'lobby', 'gallery'], href: 'https://dewlab-skincare-shop-l6ltq9.freebuff.site/' },
  { slug: 'biblioteca-digitale', index: '02', name: 'Biblioteca Digitale', category: 'Web app', tone: 'flare', cover: 'gallery', gallery: ['gallery', 'studio', 'courtyard'] },
  { slug: 'ama-la-pizza', index: '03', name: 'A.M.A. La Pizza', category: 'Landing page', tone: 'ash', cover: 'lobby', gallery: ['lobby', 'workshop', 'studio'] },
  { slug: 'carta-viva', index: '04', name: 'Carta Viva', category: 'Identità visiva', tone: 'signal', cover: 'workshop', gallery: ['workshop', 'studio', 'gallery'] },
]

export const FEATURED = PROJECTS.map((p) => p.slug)

// ---------------------------------------------------------------------------
// Dewlab (progetto e-commerce in evidenza nella home)

export const DEWLAB = {
  title: 'Dewlab',
  subtitle: 'Skincare delicata, prodotta in piccoli lotti',
  paragraphs: [
    "Dewlab è un negozio online di skincare. Vende 12 prodotti, tutti fatti in piccoli lotti: sieri, detergenti, toner, creme, balsami e una protezione solare SPF 50, a base di centella e ceramidi.",
    "Il sito non è solo un catalogo. Aiuta a scegliere in base al problema della pelle (rossore, secchezza, brufoli, opacità, rughe) e offre un quiz in quattro domande che crea una routine di tre-cinque prodotti. Si possono salvare i prodotti preferiti, aggiungere al carrello, scrivere recensioni e vedere lo storico degli ordini.",
  ],
  features: [
    'Catalogo di 12 prodotti con ricerca per nome o ingrediente, filtri per tipo e problema della pelle e ordinamento',
    "Schede prodotto con formato, ingredienti chiave, modo d'uso, recensioni e prodotti abbinati",
    'Quiz della pelle in quattro domande, senza registrazione, con routine su misura',
    'Carrello, pagamento in quattro rate e lista dei desideri',
    'Storico degli ordini, recensioni dei clienti, newsletter mensile e modulo di contatto',
  ],
  stack: 'React 19 · TypeScript · Vite · React Router · Tailwind CSS v4 · Motion · Lucide · Cloudflare · API per ordini, recensioni, newsletter e contatti',
  href: 'https://dewlab-skincare-shop-l6ltq9.freebuff.site/',
  cover: 'studio' as PhotoKey,
} as const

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
  eyebrow: 'Macerata · Online ovunque',
  title: ['Il digitale,', 'più umano.'],
  role: SITE.role,
  intro:
    'Sono M. Teresa, Web Designer & AI Developer. Aiuto professionisti e piccole realtà a trasformare idee in esperienze digitali chiare, belle da vivere e semplici da usare.',
  explore: 'Scopri chi sono',
  view: 'Raccontami il tuo progetto',
  stats: [
    { value: 6, unit: '', label: 'Aree di competenza' },
    { value: 3, unit: '', label: 'Pilastri del metodo' },
    { value: 4, unit: '', label: 'Progetti selezionati' },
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
      { value: 4, unit: '', label: 'Progetti selezionati' },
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
  selected: { title: 'Progetti selezionati', link: 'Parliamone' },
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
  bioTitle: 'Piacere, sono Teresa.',
  bio: [
    'La mia storia parte dalla comunicazione visiva e dai progetti digitali. Accompagno realtà e professionisti a costruire una presenza online coerente, partendo sempre da identità e obiettivi prima dell’aspetto visivo.',
    'Ho un diploma in grafica pubblicitaria e una laurea in Tecniche della Comunicazione Visiva all’Accademia di Belle Arti di Macerata. Nel lavoro metto al centro leggibilità e accessibilità, perché un sito deve farsi capire da tutte le persone.',
  ],
  education: 'Formata per creare, curiosa per innovare.',
  stack: 'UX/UI · HTML5 · CSS3 · JavaScript · TypeScript · React · Next.js · Tailwind CSS · WordPress · Node.js · Python · Supabase · SEO · JSON-LD · Git · Vercel',
  stats: [
    { value: 6, unit: '', label: 'Aree di competenza' },
    { value: 3, unit: '', label: 'Pilastri del metodo' },
    { value: 3, unit: '', label: 'Tappe del percorso' },
    { value: 4, unit: '', label: 'Progetti selezionati' },
  ],
  skillsTitle: ['Tecnologia con', 'cura artigiana.'],
  skillsIntro: 'Scelgo gli strumenti in base al progetto, non il contrario. Qui c’è ciò che uso davvero, dal design al codice fino alla messa online.',
  skills: [
    { title: 'Design & esperienza', body: 'UX/UI, architettura dell’informazione, wireframe e prototipi, design system, tipografia, accessibilità WCAG.' },
    { title: 'Front-end', body: 'HTML5, CSS3, JavaScript, TypeScript, React, Next.js (App Router), Tailwind CSS, micro-interazioni.' },
    { title: 'CMS & WordPress', body: 'Temi e child theme, plugin, contenuti e ruoli, blog e SEO, aggiornamenti.' },
    { title: 'Back-end & integrazioni', body: 'API REST, Node.js / Next.js API, Python / FastAPI, Supabase / PostgreSQL, autenticazione, integrazioni AI.' },
    { title: 'SEO & contenuti per l’AI', body: 'SEO tecnica, JSON-LD, sitemap, robots, llms.txt, testi e microcopy, Open Graph.' },
    { title: 'Deploy & cura', body: 'Git e GitHub, Vercel, hosting e domini, backup, monitoraggio, manutenzione.' },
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
// Sito su misura in codice

export const SITE_CODE = {
  eyebrow: 'Sito su misura in codice',
  title: ['Il sito è tuo,', 'davvero.'],
  intro:
    'Progetto, costruisco e consegno tutto: repository, codice e deploy passano sul tuo account. Il sito non dipende più da me per restare online.',
  receive: [
    { title: 'Repository completo', body: 'GitHub con cronologia dei commit.' },
    { title: 'Deploy tuo', body: 'Account Vercel o hosting scelto, dominio e certificati.' },
    { title: 'Account e servizi intestati a te', body: 'Ogni accesso fa capo a te.' },
    { title: 'Documentazione', body: 'Istruzioni per avviare, aggiornare, mettere online.' },
    { title: 'Licenze chiare', body: 'Codice tuo, librerie open source con le proprie licenze.' },
    { title: 'Formazione breve', body: 'Una sessione su contenuti e deploy.' },
  ],
  steps: [
    { title: 'Definizione', body: 'Obiettivi, pagine, funzioni, tempi.' },
    { title: 'Sviluppo', body: 'Repository versionato.' },
    { title: 'Collaudo', body: 'Responsive, accessibilità, prestazioni, contenuti.' },
    { title: 'Passaggio', body: 'Repository e deploy trasferiti, accessi, formazione.' },
  ],
  compareTitle: 'Sito Gestito vs codice',
  compare: [
    { criterion: 'Proprietà del progetto', managed: 'Progetto su misura con gestione affidata a MTR Design', code: 'Repository, codice e deploy sul tuo account' },
    { criterion: 'Dove vive il sito', managed: 'Hosting, dominio e aggiornamenti gestiti da me', code: 'Account Vercel o hosting scelto da te, dominio e certificati' },
    { criterion: 'Chi aggiorna', managed: 'Modifiche periodiche e aggiornamenti gestiti da me', code: 'Tu, con documentazione e una sessione di formazione breve' },
    { criterion: 'Aggiornamenti e backup', managed: 'Monitoraggio, aggiornamenti e backup inclusi nella formula', code: 'Istruzioni per avviare, aggiornare e mettere online' },
    { criterion: 'Costi tecnici', managed: 'Da 1.500 € + 59 €/mese', code: 'Nessun canone di gestione: il sito è tuo' },
    { criterion: 'Se cambiamo strada', managed: 'Puoi passare alla consegna in codice', code: 'Il progetto resta tuo e non dipende più da me per restare online' },
  ],
  cta: { title: 'Raccontami cosa vuoi realizzare. Parliamone', button: 'Parliamone' },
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
        a: 'A professioniste, piccole attività e realtà locali: gelaterie, pizzerie, negozi, laboratori, studi, artigiani e B&B. In generale, a chi vuole una presenza online chiara e curata, o vuole rimettere in ordine un sito che non racconta più il proprio valore.',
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
    title: 'Hai un’idea in mente? Mettiamole spazio, insieme.',
    primary: 'Raccontami la tua idea',
    secondary: 'Oppure scrivimi su WhatsApp',
  },
  exploreTitle: 'Esplora',
  explore: [
    { to: '/', label: 'Home' },
    { to: '/chi-sono', label: 'Chi sono' },
    { to: '/servizi', label: 'Servizi' },
    { to: '/sito-in-codice', label: 'Sito in codice' },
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
