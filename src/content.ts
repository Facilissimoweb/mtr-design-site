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
        body: 'Ascolto obiettivi e priorità prima di disegnare. Il progetto parte da chi userà il sito e da ciò che serve davvero alla tua attività.',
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
    title: ['Hai un’idea in mente?', 'Facciamola spazio, insieme.'],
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
    'Formata in grafica pubblicitaria e laureata in Tecniche della Comunicazione Visiva, mi aggiorno continuamente per progettare identità digitali partando da strategia e obiettivi prima ancora che dall’estetica. Metto al centro leggibilità e accessibilità, perché una presenza online deve essere autentica e funzionale.',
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
    { title: 'Verifico e accompagno', body: 'Controllo su schemi diversi e aiuto nella gestione.' },
  ],
  cta: {
    title: 'Ogni progetto inizia da una conversazione. Parlami della tua idea.',
    button: 'Contattami',
  },
}

// ---------------------------------------------------------------------------
// Servizi & Formule

export const SERVICES = [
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
    forWho: 'Vende un servizio preciso e vuole ricevere richieste di preventivo.',
    includes: ['Un solo obiettivo', 'Testi e struttura', 'Modulo di contatto'],
    outcome: 'Landing online pronta a rac cogliere richieste.',
  },
  {
    id: 'siti',
    index: '03',
    title: 'siti web & web app su misura',
    label: 'Progetto personalizzato',
    price: 'da 1.500 €',
    priceSuffix: undefined,
    description: 'Siti e applicazioni responsive, veloci, accessibili, costruiti sull’identità.',
    forWho: 'Vuole un sito costruito sull’identità, non su un template.',
    includes: ['Design su misura', 'Velocità e accessibilità', 'Contenuti e dettagli'],
    outcome: 'Sito online + formazione breve.',
  },
  {
    id: 'sito-gestito',
    index: '04',
    title: 'Formula “Sito Gestito”',
    label: 'Waas + Senza pensieri tecnici',
    price: 'da 1.500 € + 59 €/mese',
    description: 'Progetto su misura più gestione continuativa: hosting, dominio, aggiornamenti, backup, monitoraggio, referente unico.',
    forWho: 'Preferisci dedicarti al proprio lavoro e lasciare a me la parte tecnica.',
    includes: ['La parte tecnica resta a me', 'Modifiche periodiche', 'Monitoraggio e assistenza'],
    description2: undefined,
    description3: undefined,
    description4: undefined,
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
  body: 'Ogni attività ha tempi e necessità diverse. Obiettivi, contenuti e modalità di collaborazione si definiscono insieme, con un percorso chiaro fin dall’inizio.',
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
    { title: 'Account e servizi integrati a te', body: 'Ogni accesso fa capo a te.' },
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
    { criterio: 'Proprietà del progetto', managed: 'Progetto su misura con gestione affidata a MTR Design', code: 'Repository, codice e deploy sul tuo account' },
    { criterio: 'Dove vive il sito', managed: 'Hosting, dominio e aggiornamenti gestiti da me', code: 'Account Vercel o hosting scelto, dominio e certificati' },
    { criterio: 'Chi aggiorna', managed: 'Modifiche periodiche e aggiornamenti gestiti da me', code: 'Tu, con documentazione e una sessione di formazione breve' },
    { criterio: 'Aggiornamenti e backup', managed: 'Monitoraggio, aggiornamenti e backup inclusi nella formula', code: 'Istruzioni per avviare, aggiornare, mettere online' },
  ],
}

// ---------------------------------------------------------------------------
// Servizi & Formule

export const SERVICES = [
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
    forWho: 'Vende un servizio preciso e vuole ricevere richieste di preventivo.',
    includes: ['Un solo obiettivo', 'Testi e struttura', 'Modulo di contatto'],
    outcome: 'Landing online pronta a rac cogliere richieste.',
  },
  {
    id: 'siti',
    index: '03',
    title: 'siti web & web app su misura',
    label: 'Progetto personalizzato',
    price: 'da 1.500 €',
    priceSuffix: undefined,
    description: 'Siti e applicazioni responsive, veloci, accessibili, costruiti sull’identità.',
    forWho: 'Vuole un sito costruito sull’identità, non su un template.',
    includes: ['Design su misura', 'Velocità e accessibilità', 'Contenuti e dettagli'],
    outcome: 'Sito online + formazione breve.',
  },
  {
    id: 'sito-gestito',
    index: '04',
    title: 'Formula “Sito Gestito”',
    label: 'Waas + Senza pensieri tecnici',
    price: 'da 1.500 € + 59 €/mese',
    description: 'Progetto su misura più gestione continuativa: hosting, dominio, aggiornamenti, backup, monitoraggio, referente unico.',
    forWho: 'Preferisci dedicarti al proprio lavoro e lasciare a me la parte tecnica.',
    includes: ['La parte tecnica resta a me', 'Modifiche periodiche', 'Monitoraggio e assistenza'],
    description2: undefined,
    description3: undefined,
    description4: undefined,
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
  body: 'Ogni attività ha tempi e necessità diverse. Obiettivi, contenuti e modalità di collaborazione si definiscono insieme, con un percorso chiaro fin dall’inizio.',
  conditions: 'Preventivo scritto prima di decidere, nessun costo nascosto, pagamento a rate possibile.',
}

// ---------------------------------------------------------------------------
// FAQ

export const FAQS = [
  {
    id: 'tempi',
    question: 'Quanto tempo ci vuole per un sito?',
    answer: 'Dipende dalla complessità. Una landing page in 2-3 settimane, un sito completo in 4-8 settimane. Tempi chiari fin dall’inizio.',
  },
  {
    id: 'costi',
    question: 'Quanto costa un sito web?',
    answer: 'Le formule partono da 500€ per una landing page. Ogni progetto ha esigenze diverse, quindi il preventivo è personalizzato e scritto prima di decidere.',
  },
  {
    id: 'cms',
    question: 'Posso aggiornare i contenuti da solo?',
    answer: 'Sì, se il sito è su un CMS come WordPress o se ti consegno il codice con documentazione. In alternativa, con la formula “Sito Gestito” ci penso io.',
  },
  {
    id: 'seo',
    question: 'Il sito sarà ottimizzato per Google?',
    answer: 'Sì. SEO tecnica, velocità, accessibilità e contenuti strutturati sono parte di ogni progetto.',
  },
  {
    id: 'proprietà',
    question: 'Il sito sarà mio?',
    answer: 'Sì. Con la formula “codice” il sito è tuo al 100%: repository, deploy e account passano a te. Con la formula “gestito” resto il tuo referente tecnico.',
  },
  {
    id: 'modifiche',
    question: 'Posso chiedere modifiche dopo la consegna?',
    answer: 'Sì. Con la formula “Sito Gestito” le modifiche periodiche sono incluse. Altrimenti, possiamo concordare un pacchetto di ore o interventi puntuali.',
  },
]

// ---------------------------------------------------------------------------
// Blog / News

export const ARTICLES = [
  {
    id: 'web-design-2025',
    title: 'Web design nel 2025: tra AI e artigianato digitale',
    excerpt: 'Come l’intelligenza artificiale sta cambiando il modo di progettare, senza sostituire il giudizio umano.',
    date: '2025-03-15',
    readTime: '5 min',
    body: [
      'L’intelligenza artificiale è entrata nel flusso di lavoro del web design in modo irreversibile. Strumenti come Copilot, v0 e Claude permettono di generare codice, prototipi e testi in pochi secondi.',
      'Ma la velocità non è qualità. Un sito generato dall’AI senza direzione umana rischia di essere generico, incoerente con l’identità del brand e inaccessibile per molti utenti.',
      'Il web design del 2025 richiede un equilibrio: usare l’AI per accelerare le parti ripetitive, ma mantenere il controllo creativo e strategico. L’artigianato digitale non è morto — è evoluto.',
      'Il mio approccio è semplice: l’AI è uno strumento, non un sostituto. La strategia, l’empatia e la cura dei dettagli restano umane.',
    ],
  },
]

// ---------------------------------------------------------------------------
// Privacy & Cookie

export const LEGAL = {
  privacy: [
    {
      heading: 'Titolare del trattamento',
      paragraphs: [
        'Il titolare del trattamento dei dati è Maria Teresa Rogani (MTR Design), con sede a Macerata (MC). Email: info@mtrdesign.me.',
      ],
    },
    {
      heading: 'Dati raccolti',
      paragraphs: [
        'Il sito non raccoglie dati personali tramite form. I contatti avvengono tramite WhatsApp o email diretta. Se in futuro verranno aggiunti form di contatto, questa informativa verrà aggiornata.',
        'I dati inseriti nel calcolatore di preventivo (tipo di attività, numero di persone, stato del sito, obiettivi) non vengono inviati a nessun server: restano nel browser e vengono usati solo per comporre il messaggio WhatsApp.',
      ],
    },
    {
      heading: 'Cookie e tracciamento',
      paragraphs: [
        'Il sito non utilizza cookie proprietari di tracciamento né analytics. I cookie di terze parti (Google Fonts, eventuali widget) vengono caricati solo previo consenso esplicito tramite il banner cookie.',
        'Le preferenze cookie vengono salvate nel localStorage del browser e non vengono inviate a nessun server.',
      ],
    },
    {
      heading: 'Servizi di terze parti',
      paragraphs: [
        'Il sito può includere risorse di terze parti (font, icone, widget di condivisione social). Queste risorse vengono caricate solo previo consenso dell’utente. I pulsanti di condivisione per WhatsApp, LinkedIn e Facebook si aprono solo se li selezioni. Nessun dato viene inviato a questi servizi prima della tua scelta.',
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
      heading: 'Diritti dell\'interessato',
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
