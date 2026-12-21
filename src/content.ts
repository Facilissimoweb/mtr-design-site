// Every string, figure and piece of data on the site lives here.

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
    'Formata in grafica pubblicitaria e laureata in Tecniche della Comunicazione Visiva, mi aggiorno continuamente per progettare identità digitali partendo da strategia e obiettivi prima ancora che dall’estetica. Metto al centro leggibilità e accessibilità, perché una presenza online deve essere autentica e funzionale.',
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
      'Dove entra il lavoro di una designer. Il mestiere resta fatto di ascolto, direzione, cura del dettaglio e verifica. L’AI può suggerire una gerarchia o un testo',
    ],
  },
]

export const BLOG = {
  title: 'Blog & News',
  subtitle: 'Pensieri su design, tecnologia e lavoro.',
}

// ---------------------------------------------------------------------------
// FAQ

export type FaqGroup = {
  id: string
  title: string
  items: { q: string; a: string }[]
}

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'generale',
    title: 'Generale',
    items: [
      { q: 'Cosa fai esattamente?', a: 'Progetto e realizzo siti web, landing page e identità visive per professionisti e piccole attività. Unisco design, tecnologia e strategia per creare presenze digitali chiare e funzionali.' },
      { q: 'Lavori solo a Macerata?', a: 'Sono basata a Macerata ma lavoro con clienti in tutta Italia, anche da remoto. Le riunioni avvengono online o di persona, a seconda delle esigenze.' },
      { q: 'Quanto costa un sito?', a: 'Dipende dal progetto. I prezzi partono da 150 € per una consulenza, da 500 € per una landing page, da 600 € per l’identità visiva e da 1.500 € per un sito su misura. Preventivo scritto prima di decidere.' },
    ],
  },
  {
    id: 'processo',
    title: 'Processo',
    items: [
      { q: 'Come inizia un progetto?', a: 'Con una chiacchierata per capire obiettivi, pubblico e priorità. Poi definisco struttura, contenuti e design, condividendo ogni passaggio.' },
      { q: 'Quanto tempo ci vuole?', a: 'Una landing page richiede pochi giorni. Un sito completo o una web app articolati fino a un paio di mesi. Tempi precisi nel preventivo.' },
      { q: 'Posso modificare il sito da solo?', a: 'Sì, con la consegna in codice hai repository GitHub, deploy e account intestati a te. Con la Formula Sito Gestito mi occupo io di tutto.' },
    ],
  },
]

export const FAQ_PAGE = {
  title: 'Domande frequenti',
  subtitle: 'Tutto ciò che vuoi sapere prima di iniziare.',
}

// ---------------------------------------------------------------------------
// Contatti & Footer

export const CONTACT = {
  title: 'Parliamone',
  subtitle: 'Raccontami il tuo progetto.',
  email: SITE.email,
  phone: SITE.phoneDisplay,
  whatsapp: WHATSAPP_URL,
}

export const COOKIE = {
  title: 'Cookie Policy',
  subtitle: 'Informativa sui cookie e sulle preferenze.',
}

export const PRIVACY = {
  title: 'Privacy Policy',
  subtitle: 'Informativa sul trattamento dei dati personali.',
}

export const FOOTER = {
  copyright: '© 2026 MTR Design. Tutti i diritti riservati.',
  links: [
    { label: 'Privacy', to: '/privacy' },
    { label: 'Cookie', to: '/cookie' },
  ],
}

export const LEGAL = {
  title: 'Note legali',
  subtitle: 'Informazioni legali e condizioni d’uso.',
}

export const NOT_FOUND = {
  eyebrow: 'Errore 404',
  title: ['Nessun progetto', 'su questa pagina'],
  body: 'La pagina che cercavi non esiste o è stata spostata. Torna all’inizio o dai un’occhiata ai servizi.',
  home: 'Torna alla home',
  link: 'Vedi i servizi',
}
