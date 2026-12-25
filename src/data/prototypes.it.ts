// Sorgente unica dei prototipi personali mostrati in /demo.
//
// Come aggiungere un progetto:
//   1. Copia un oggetto di PROTOTYPES e incollalo in fondo all'array.
//   2. Cambia lo `slug` (deve essere univoco: diventa l'URL /demo/<slug>).
//   3. Compila i campi. Griglia, filtri e pagina di dettaglio si aggiornano da soli.
// Per rimuovere un progetto: cancella il suo oggetto dall'array.
//
// Le immagini sono chiavi di PHOTOS in src/content.ts (asset locali in /public/images).
// Nessun URL esterno inventato: `liveUrl` va compilato solo con un indirizzo reale.

import type { PhotoKey } from '../content'

export type PrototypeStatus = 'Online' | 'In evoluzione' | 'Archiviato' | 'In progress' | 'Archived'

export type PaletteColor = {
  /** Nome del colore, es. "Verde bosco". */
  name: string
  /** Codice esadecimale, es. "#1E3A2F". */
  hex: string
  /** Ruolo nel progetto, es. "Sfondo", "Primario", "Accento". */
  role: string
}

export type TypographySpec = {
  primary: string
  secondary?: string
  note?: string
  /** Gerarchia tipografica: ruolo e specifiche (peso, dimensione, spaziatura). */
  scale?: { role: string; spec: string }[]
}

/** Gruppo etichetta + voci, usato per stack tecnico e dettagli di design. */
export type InfoGroup = {
  label: string
  items: string[]
}

export type DeploymentInfo = {
  environment?: string
  platform: string
  cicd?: string
  notes?: string[]
}

export type SeoAccessibility = {
  seo?: string[]
  accessibility?: string[]
}

export type Prototype = {
  slug: string
  title: string
  tagline: string
  status: PrototypeStatus
  category: string
  year: string
  summary: string
  targetAudience: string
  problemAndApproach: {
    problem: string
    approach: string
  }
  keyFeatures: string[]
  colorPalette: PaletteColor[]
  typography: TypographySpec
  /** Componenti, forme, griglia, iconografia, stile fotografico (facoltativo). */
  designDetails?: InfoGroup[]
  techStack: InfoGroup[]
  deployment: DeploymentInfo
  /** Note su SEO e accessibilità (facoltativo). */
  seoAndAccessibility?: SeoAccessibility
  coverImage: PhotoKey
  gallery: PhotoKey[]
  /** Link al sito live: si mostra SOLO nella scheda di dettaglio. */
  liveUrl?: string
  /** true = voce segnaposto/bozza da sostituire o rimuovere. */
  isPlaceholder?: boolean
}

export const PROTOTYPES_PAGE = {
  eyebrow: 'Demo / Esperimenti personali',
  title: 'Demo',
  intro: 'Demo indipendenti e in evoluzione, non lavori su commissione. Sono progetti autoprodotti per mostrare tipologie, architetture e soluzioni.',
  metaDescription:
    'Demo ed esperimenti personali di MTR Design: progetti indipendenti e in evoluzione, non lavori su commissione. Schede con design, stack e messa online.',
  filterLabel: 'Stato',
  allLabel: 'Tutti',
}

export const PROTOTYPES: Prototype[] = [
  // -------------------------------------------------------------------------
  // 01 · Dewlab — prototipo e-commerce skincare (progetto reale di partenza)
  {
    slug: 'devlab',
    title: 'Dewlab',
    tagline: 'Piccolo e-commerce skincare: catalogo essenziale, quiz della pelle e routine su misura.',
    status: 'Online',
    category: 'E-commerce',
    year: '2026',
    summary:
      'Dewlab è un piccolo e-commerce dedicato alla skincare delicata prodotta in piccoli lotti. Permette di esplorare il catalogo, trovare i prodotti adatti al proprio tipo di pelle con un quiz in quattro domande e completare l’ordine in pochi passaggi.',
    targetAudience:
      'Persone curiose di skincare che vogliono una routine semplice e consapevole, senza perdersi tra troppi prodotti. Come prototipo, mostra come potrebbe funzionare uno shop verticale per un piccolo marchio cosmetico artigianale.',
    problemAndApproach: {
      problem:
        'Un catalogo di skincare può diventare confuso: ingredienti, tipi di pelle e routine si sovrappongono. Chi compra per la prima volta rischia di non capire da dove iniziare.',
      approach:
        'Il percorso parte dalla domanda “che pelle hai?”. Il quiz in quattro domande, senza registrazione, propone una routine su misura e porta alle schede prodotto. Ricerca, filtri e ordinamento affiancano il catalogo; ogni scheda spiega formato, ingredienti chiave, modo d’uso e prodotti abbinati. La grafica resta sobria e lascia spazio ai prodotti.',
    },
    keyFeatures: [
      'Catalogo di 12 prodotti con ricerca per nome o ingrediente',
      'Filtri per tipo di pelle e problema, con ordinamento',
      'Schede prodotto con formato, ingredienti chiave, modo d’uso, recensioni e prodotti abbinati',
      'Quiz della pelle in quattro domande, senza registrazione, con routine su misura',
      'Carrello, pagamento in quattro rate e lista dei desideri',
      'Storico degli ordini, recensioni dei clienti, newsletter mensile e modulo di contatto',
    ],
    colorPalette: [
      { name: 'Beige caldo', hex: '#EBE6E2', role: 'Sfondo pagina' },
      { name: 'Bianco puro', hex: '#FFFFFF', role: 'Superfici / card' },
      { name: 'Crema / grigio caldo', hex: '#F5F1EE', role: 'Superfici secondarie' },
      { name: 'Nero carbone', hex: '#141210', role: 'Primario scuro (testi e CTA)' },
      { name: 'Inchiostro morbido', hex: '#2C2825', role: 'Testi scuri secondari / hover' },
      { name: 'Grigio caldo medio', hex: '#675E57', role: 'Secondario (testi / muted)' },
      { name: 'Sabbia grigiastra', hex: '#E7E1DC', role: 'Bordi / divisori' },
      { name: 'Taupe / marrone fango', hex: '#75695F', role: 'Accento scuro (hero)' },
      { name: 'Ambra', hex: '#D39A3C', role: 'Accento (barra di spedizione)' },
      { name: 'Salvia', hex: '#8FA58A', role: 'Accento prodotto (organico)' },
    ],
    typography: {
      primary: 'Outfit',
      note: 'Sans-serif geometrico, pulito e leggermente morbido, con tracking stretto nei titoli. Il sito live carica solo Outfit (pesi 300–700) da Google Fonts; Inter resta un riferimento di progetto per testi molto piccoli, prezzi e micro-copy.',
      scale: [
        { role: 'Titolo hero', spec: 'Bold 700, 48–64px, interlinea 1.05, letter-spacing -0.03em' },
        { role: 'Titoli di sezione', spec: 'SemiBold 600 o Bold 700, 32–40px, letter-spacing -0.02em' },
        { role: 'Titoli card / prodotti', spec: 'SemiBold 600, 15–16px' },
        { role: 'Prezzi', spec: 'SemiBold 600, 16–18px, numeri tabellari' },
        { role: 'Corpo / descrizioni', spec: 'Regular 400, 14px, interlinea 1.5' },
        { role: 'Etichette / eyebrow', spec: 'Medium 500, 12px, colore secondario #675E57' },
      ],
    },
    designDetails: [
      {
        label: 'Angoli arrotondati',
        items: [
          'Hero banner e card grandi (Rituale, Quiz, Footer): 24–32px',
          'Card prodotti, categorie e recensioni: 16–20px',
          'Bottoni principali e badge (Add to Cart, Take the quiz, Bestseller, input email): pillola 9999px; 8–10px per Add e Subscribe',
        ],
      },
      {
        label: 'Ombre',
        items: ['Assenti o impercettibili: la gerarchia nasce dal contrasto tra le card bianche #FFFFFF e lo sfondo beige #EBE6E2'],
      },
      {
        label: 'Iconografia',
        items: ['Linee sottili e minimaliste, stile Lucide o Feather, spessore tratto 1.5px: cuore, carrello, freccia destra, stelline Sparkles'],
      },
      {
        label: 'Struttura a griglia',
        items: [
          'Hero banner a tutta larghezza con schede prodotto flottanti sovrapposte',
          'Griglia a 5 colonne per le categorie (Shop by concern)',
          'Griglia a 4 colonne per i bestseller e per i punti di forza (01–04)',
          'Split a 2 colonne (50/50) per il rituale in 5 step e la card del quiz',
          'Griglia a 3 colonne per le recensioni',
        ],
      },
      {
        label: 'Stile fotografico',
        items: ['Luce naturale morbida, pelle luminosa (dewy), sfondo neutro e composizioni pulite senza elementi superflui'],
      },
    ],
    // SOSTITUIRE / completare con i dettagli definitivi di backend, AI e pagamenti.
    techStack: [
      { label: 'Frontend', items: ['React 19', 'TypeScript', 'Vite', 'React Router', 'Tailwind CSS v4', 'Motion', 'Lucide'] },
      { label: 'Backend / database', items: ['API per ordini, recensioni, newsletter e contatti', 'Cloudflare'] },
      { label: 'AI / API', items: ['Nessuna integrazione AI dichiarata'] },
      { label: 'Auth / pagamenti', items: ['Pagamento in quattro rate', 'Storico degli ordini'] },
    ],
    deployment: {
      environment: 'Anteprima online su sottodominio freebuff.site',
      platform: 'Cloudflare (edge)',
      cicd: 'Deploy automatico da GitHub',
    },
    seoAndAccessibility: {
      seo: [
        'Stato attuale: title e meta description statici in inglese, coerenti con la lingua della pagina (lang="en")',
        'Non presenti: Open Graph, URL canonico, dati strutturati JSON-LD, robots.txt e sitemap.xml',
        'Da fare quando il prototipo passa a un dominio definitivo: canonical, Open Graph, sitemap e dati strutturati',
      ],
      accessibility: [
        'Obiettivi di progetto, non ancora verificati: contrasto leggibile tra testi (#141210, #675E57) e sfondi (#FFFFFF, #EBE6E2)',
        'Navigazione da tastiera completa per catalogo, carrello e quiz della pelle',
        'Etichette e messaggi di stato chiari per i controlli del carrello, del quiz e dei moduli',
      ],
    },
    coverImage: 'dewlab',
    gallery: ['dewlab', 'dewlabShop', 'dewlabQuiz'],
    // Link live reale del prototipo (lo stesso pubblicato in content.ts).
    liveUrl: 'https://dewlab-skincare-shop-l6ltq9.freebuff.site/',
  },

  // -------------------------------------------------------------------------
  // 02 · Sage — invito di matrimonio digitale (Soria & Antoine)
  {
    slug: 'sage',
    title: 'Sage',
    tagline: 'Invito di matrimonio digitale in italiano: storia della coppia, cerimonia, viaggio e alloggio, lista nozze e RSVP online.',
    status: 'Online',
    category: 'Sito web',
    year: '2025',
    summary:
      'Sage è un invito di matrimonio digitale, in italiano. Accoglie gli ospiti con una foto a tutta pagina, racconta la storia di Soria e Antoine, indica orari e indirizzi di cerimonia e ricevimento, propone alloggi e una lista nozze e raccoglie le conferme di presenza con un modulo RSVP.',
    targetAudience:
      'Coppie che vogliono un invito digitale curato da condividere con un link, e i loro ospiti che cercano in un solo posto tutte le informazioni utili: dove e quando, dove dormire e come confermare la presenza.',
    problemAndApproach: {
      problem:
        'Le informazioni di un matrimonio arrivano sparse tra messaggi, foto e fogli stampati. Gli ospiti fanno fatica a ritrovare date, indirizzi e scadenze, e la coppia riceve le conferme in modi diversi.',
      approach:
        'Il sito segue l’ordine naturale delle domande degli ospiti: prima l’emozione (foto di copertina e nomi), poi il “dove e quando”, poi la storia, gli alloggi e infine il modulo RSVP. Ogni pagina usa la stessa intestazione, gli stessi caratteri e gli stessi pulsanti, così il percorso resta chiaro anche per chi arriva da un link condiviso.',
    },
    keyFeatures: [
      'Home con foto di copertina a tutta pagina, nomi e data del matrimonio',
      'Cerimonia e ricevimento con orari, indirizzi e link “Mappa” a Google Maps',
      'Pagina La nostra storia (“Come è iniziato tutto”) con citazioni dei due sposi e foto di coppia',
      'Pagina Viaggio e alloggio con B&B, hotel e chalet consigliati',
      'Pagina lista nozze con un testo per gli ospiti e il pulsante “Lista nozze S&A”, non ancora collegato a un registro esterno',
      'Modulo RSVP con nome, email, presenza, numero di ospiti, esigenze alimentari e messaggio per gli sposi, con conferma a schermo dopo l’invio',
      'Scadenza RSVP: 1° settembre 2025',
      'Navigazione fissa in alto con logo “S&A 14.10.25” e pulsante RSVP sempre visibile',
      'Animazioni allo scorrimento: dissolvenza e scorrimento verso l’alto, immagini che entrano da sinistra o da destra',
    ],
    colorPalette: [
      { name: 'Crema', hex: '#F6F5F3', role: 'Sfondo pagina' },
      { name: 'Bianco', hex: '#FFFFFF', role: 'Card, moduli e intestazione chiara' },
      { name: 'Grigio caldo chiaro', hex: '#E8E6E3', role: 'Superfici secondarie' },
      { name: 'Carboncino', hex: '#2E2E2E', role: 'Primario (testi e pulsanti pieni)' },
      { name: 'Grigio medio', hex: '#8C8C8C', role: 'Testi secondari' },
      { name: 'Bordo sabbia', hex: '#DCD9D6', role: 'Bordi e divisori' },
      { name: 'Salvia', hex: '#9EB493', role: 'Accento (pulsanti e stati attivi)' },
      { name: 'Salvia scuro', hex: '#485C42', role: 'Accento in hover e testi in evidenza' },
      { name: 'Oro chiaro', hex: '#C3A36F', role: 'Accento secondario' },
    ],
    typography: {
      primary: 'Cormorant Garamond',
      secondary: 'Montserrat',
      note: 'Cormorant Garamond (serif, pesi 300–700, con corsivo) per titoli, nomi, orari e citazioni; Montserrat (sans-serif, pesi 300–700) per testi, etichette e pulsanti. Entrambi caricati da Google Fonts.',
      scale: [
        { role: 'Titolo hero', spec: 'Cormorant Garamond Light 300, 60–96px a seconda dello schermo' },
        { role: 'Titoli di sezione', spec: 'Cormorant Garamond Light 300, 48–72px' },
        { role: 'Sottotitoli e orari', spec: 'Cormorant Garamond, 24–30px' },
        { role: 'Citazioni', spec: 'Cormorant Garamond corsivo, 24px, interlinea ampia' },
        { role: 'Corpo del testo', spec: 'Montserrat Regular 400, 16–18px, interlinea 1.6' },
        { role: 'Etichette modulo', spec: 'Montserrat Medium 500, 12px, maiuscolo, spaziatura ampia' },
        { role: 'Pulsanti', spec: 'Montserrat Regular 400, 12–14px, maiuscolo, tracking widest' },
      ],
    },
    designDetails: [
      {
        label: 'Layout e griglia',
        items: [
          'Hero a tutta pagina (100vh) con foto di copertina, velo scuro al 30% e testo centrato',
          'Sezione cerimonia e ricevimento a due colonne, sfondo #F0EFED, foto in proporzione 3/4',
          'Contenitore centrale da 1152px (max-w-6xl) con padding laterale ampio',
          'Footer a tre colonne: Domande, Link rapidi, Condividi (#SA2025)',
        ],
      },
      {
        label: 'Forme e superfici',
        items: [
          'Nessuna card con ombra: i contenuti poggiano sullo sfondo crema #F6F5F3',
          'Pulsanti rettangolari senza arrotondamento: pieni scuri (#2E2E2E) o bianchi sopra la foto di copertina',
          'Campi modulo trasparenti con bordo da 1px e anello salvia al focus',
        ],
      },
      {
        label: 'Movimento',
        items: [
          'Ingresso degli elementi al passaggio della pagina: dissolvenza e scorrimento di 40px',
          'Zoom lento della foto di copertina da 1.1 a 1 in 1.4 secondi',
          'Hover: zoom delle foto al 105%, leggero ingrandimento dei pulsanti e cambio di colore',
          'Transizione di pagina in dissolvenza di 0.5 secondi',
        ],
      },
      {
        label: 'Stile fotografico',
        items: ['Foto di coppia in esterni, luce naturale, colori caldi; le foto sono ritagliate a tutta pagina o in verticale 3/4'],
      },
    ],
    techStack: [
      { label: 'Frontend', items: ['React 19', 'TypeScript', 'Vite', 'React Router', 'Tailwind CSS', 'shadcn/ui (Radix UI)', 'Motion', 'Lucide'] },
      { label: 'Backend / database', items: ['Nessun backend: il modulo RSVP mostra una conferma a schermo e non salva dati'] },
      { label: 'AI / API', items: ['Lovable (generazione e pubblicazione del sito)', 'Google Maps (link alle indicazioni)'] },
      { label: 'Auth / pagamenti', items: ['Nessuna autenticazione', 'Nessun pagamento online'] },
    ],
    deployment: {
      environment: 'Sito online su sottodominio lovable.app',
      platform: 'Lovable',
      cicd: 'Pubblicazione gestita da Lovable',
      notes: ['Il modulo RSVP è una dimostrazione: non invia dati a un server.', 'Testi e immagini sono di esempio (coppia e luoghi fittizi).'],
    },
    seoAndAccessibility: {
      seo: [
        'Stato attuale: title “Soria & Antoine · 14.10.25” e meta description in italiano, coerenti con il contenuto (lang="it")',
        'Presenti: Open Graph e Twitter card con title, description e immagine predefinita di Lovable; robots.txt predefinito che permette la scansione',
        'Da aggiungere per un dominio definitivo: URL canonico, dati strutturati Event e sitemap.xml',
      ],
      accessibility: [
        'Obiettivi di progetto, non ancora verificati: contrasto tra testo #2E2E2E e sfondo #F6F5F3, e tra testo bianco e hero scurito',
        'Navigazione da tastiera per menu, link, modulo RSVP e scelte di presenza',
        'Etichette visibili per tutti i campi del modulo e testo alternativo per le foto principali',
      ],
    },
    coverImage: 'sage',
    gallery: ['sageVenues', 'sageStory', 'sageRsvp'],
    liveUrl: 'https://mtrdesgn.lovable.app/',
  },

  // -------------------------------------------------------------------------
  // 03 · Stackd — sito demo per una catena di burger a torre
  {
    slug: 'stackd',
    title: 'Stackd',
    tagline: 'Sito demo di una catena di burger a torre: menu, burger su misura, ordini con ritiro o consegna, locali, premi e catering.',
    status: 'Online',
    category: 'Ordini online',
    year: '2026',
    summary:
      'Stackd è un sito dimostrativo per una catena di burger a torre con otto locali ad Austin, in Texas. In italiano, riunisce il menu con nove articoli, un configuratore per creare il proprio burger strato per strato, l’ordine con ritiro o consegna, la scelta del locale, il programma premi e le richieste di catering.',
    targetAudience:
      'Clienti di una catena di ristoranti veloci che vogliono consultare il menu, comporre il proprio ordine e scegliere il locale da un solo sito. Come prototipo, mostra come potrebbe funzionare il sito di un marchio food con ordini, premi e catering.',
    problemAndApproach: {
      problem:
        'Un marchio con più locali ha bisogno di un solo punto d’ingresso: il menu cambia, i prezzi si sommano con extra e mance, ogni locale ha orari e servizi diversi e i clienti abituali vogliono seguire gli ordini e accumulare premi.',
      approach:
        'Ogni percorso parte da ciò che il cliente vuole fare: mangiare (menu), comporre (Crea un burger), ordinare (sacchetto e checkout) o trovare un locale. Il locale scelto resta salvato e decide ritiro, consegna e catering disponibili. Lo stile usa un rosso ketchup pieno, il crema come sfondo e titoli condensati in maiuscolo; una guida di stile pubblica raccoglie colori, caratteri, componenti e movimento.',
    },
    keyFeatures: [
      'Home con hero illustrata, fascia in scorrimento, promo del martedì, le pile del giorno, recensioni e newsletter',
      'Menu con 9 articoli in 5 categorie, filtri per categoria e tag (a base vegetale, piccante), ricerca e personalizzazione dell’articolo',
      'Configuratore “Crea un burger”: pane, fino a 4 patty, formaggio, 6 topping, salsa, prezzo e calorie aggiornati, nome del burger, “Sorprendimi” e “Ricomincia”',
      'Sacchetto e checkout demo: ritiro (pronto in circa 15 minuti) o consegna ($2.99, gratis sopra $30), locale, indirizzo, mancia, riepilogo con tasse e servizio e pagamento demo (carta demo, in negozio o alla consegna)',
      'Pagina Locali con 8 locali ad Austin, ricerca per città, CAP o quartiere, filtri per servizio, orari, telefono e mappa illustrata',
      'Programma Premi Stackd: iscrizione, 250 punti di benvenuto, 10 punti per $1, tre livelli (Single, Double, Triple) e cinque premi da riscattare',
      'Ordini salvati nel browser con stato di avanzamento, dettaglio e riordino',
      'Catering con 3 pacchetti da 10 a 500 invitati, preventivo in tempo reale e modulo di richiesta con validazione',
      'Guida di stile pubblica con colori, tipografia, spazi, movimento e stati dei componenti; newsletter nel footer e messaggi di stato per sacchetto e moduli',
    ],
    colorPalette: [
      { name: 'Ketchup', hex: '#D7141A', role: 'Marchio, hero, fasce e pulsanti principali' },
      { name: 'Ketchup scuro', hex: '#B80F15', role: 'Hover e stato premuto del ketchup' },
      { name: 'Ketchup testo', hex: '#C11117', role: 'Testo rosso piccolo su crema' },
      { name: 'Senape', hex: '#F5B31B', role: 'Formaggio e chip in evidenza' },
      { name: 'Sottaceto', hex: '#2F6B2C', role: 'Vegetariano e stati di successo' },
      { name: 'Sottaceto chiaro', hex: '#DCEBC9', role: 'Sfondo dell’etichetta vegetariano' },
      { name: 'Crema', hex: '#FDF8E9', role: 'Sfondo pagina' },
      { name: 'Pane', hex: '#F5ECD3', role: 'Schede e aree interne' },
      { name: 'Pane scuro', hex: '#EBDFBE', role: 'Bordi e hover' },
      { name: 'Inchiostro', hex: '#0B0B0B', role: 'Barra, testo e schede scure' },
      { name: 'Inchiostro scuro', hex: '#242019', role: 'Hover scuro' },
      { name: 'Grigio caldo', hex: '#5B5245', role: 'Testo secondario' },
      { name: 'Avorio caldo', hex: '#FFF4EC', role: 'Testo secondario su ketchup' },
      { name: 'Sabbia chiara', hex: '#CFC6B3', role: 'Testo secondario su inchiostro' },
    ],
    typography: {
      primary: 'Bricolage Grotesque',
      note: 'Un solo carattere variabile, caricato da Google Fonts (ottico 12–96, larghezza 75–100, pesi 400–800). I titoli usano larghezza 75%, peso 800, maiuscolo e interlinea 0.88; il resto del testo usa lo stesso carattere in minuscolo, con il monospace di sistema per riferimenti ordine, codici premio e riferimento catering.',
      scale: [
        { role: 'Display XL', spec: '120px, interlinea 0.88, peso 800, larghezza 75%, maiuscolo' },
        { role: 'Display L', spec: '68px, interlinea 0.88, titoli di sezione' },
        { role: 'Display M', spec: '44px, titoli di schede e moduli' },
        { role: 'Display S', spec: '30px, nomi degli articoli' },
        { role: 'Condensed', spec: '22px, prezzi, etichette e pulsanti' },
        { role: 'Body L', spec: '18px, interlinea 1.6, testo introduttivo' },
        { role: 'Body', spec: '16px, interlinea 1.5, testo predefinito' },
        { role: 'Small', spec: '14px, suggerimenti e metadati' },
        { role: 'Caption', spec: '13px, note legali' },
      ],
    },
    designDetails: [
      {
        label: 'Layout e griglia',
        items: [
          'Barra di navigazione nera arrotondata e flottante in alto, con logo, locale scelto, sacchetto e pulsante Menu',
          'Hero rossa a tutta larghezza con bordo inferiore a festone (scallop) e illustrazione del locale',
          'Pagina Locali a due colonne: ricerca, filtri ed elenco a sinistra, mappa illustrata a destra',
          'Menu con filtri a chip, ricerca e griglia di schede a due colonne',
          'Configuratore a due colonne: illustrazione del burger a sinistra, passi numerati a destra',
          'Footer nero a più colonne con newsletter, link e guida di stile',
        ],
      },
      {
        label: 'Forme e superfici',
        items: [
          'Raggi squircle: 8px (xs), 12px (sm), 18px (md), 26px (lg), 40px (xl)',
          'Bordi in inchiostro e ombre nette senza sfocatura (hard shadow 2px e 4px) per pulsanti e schede in evidenza',
          'Chip e badge a pillola con colori pieni o tenui (novità, piccante, vegetariano, più venduti)',
          'Campi modulo chiari su crema, con bordo inchiostro e anello di focus visibile',
        ],
      },
      {
        label: 'Illustrazioni e stile fotografico',
        items: [
          'Illustrazioni a tratto con mascotte burger, nuvole scarabocchiate e locale originale sul tetto',
          'Foto di prodotto ritagliate su sfondo caldo: burger, patatine, milkshake e tenders',
          'Icone a linea sottile per posizione, sacchetto, filtri, tag e azioni',
        ],
      },
      {
        label: 'Movimento',
        items: [
          'Easing: uscita morbida cubic-bezier(0.22, 1, 0.36, 1) e molla cubic-bezier(0.34, 1.56, 0.64, 1); durate 140, 260 e 560 ms',
          'Fascia in scorrimento continuo (38s lineari), oscillazione delle nuvole (9s), salto della mascotte (2.6s) e wiggle di attenzione (2.8s)',
          'Contatore del sacchetto con molla da 380ms; toast e finestre con animazione di ingresso',
          'Con prefers-reduced-motion i loop si fermano',
        ],
      },
    ],
    techStack: [
      { label: 'Frontend', items: ['React 19', 'Vite', 'React Router', 'Tailwind CSS v4', 'Bricolage Grotesque', 'Illustrazioni SVG'] },
      { label: 'Backend / database', items: ['Endpoint API /api/orders, /api/catering, /api/rewards/join e /api/newsletter (chiamate POST dal frontend)', 'Stato in localStorage (ordini, sacchetto, locale, profilo premi)'] },
      { label: 'AI / API', items: ['Nessuna integrazione AI dichiarata'] },
      { label: 'Auth / pagamenti', items: ['Nessuna autenticazione reale: iscrizione ai premi demo salvata nel browser', 'Checkout demo: carta demo o pagamento in locale, nessun addebito'] },
    ],
    deployment: {
      environment: 'Sito online su sottodominio vercel.app',
      platform: 'Vercel',
      notes: [
        'Sito demo: il footer dichiara che non ci sono ordini o pagamenti reali; la carta è demo e nessun dato viene raccolto o inviato.',
        'Ordini, sacchetto e profilo premi restano nel browser dell’utente (localStorage).',
        'Locali, prezzi, orari, recensioni e numeri di telefono sono dati di esempio.',
      ],
    },
    seoAndAccessibility: {
      seo: [
        'Stato attuale: title “Stackd: burger a torre” e meta description in italiano, coerenti con lang="it"; theme-color #d7141a',
        'Non presenti: Open Graph, URL canonico, dati strutturati JSON-LD, robots.txt e sitemap.xml (le richieste restituiscono la pagina dell’app invece del file)',
        'Da fare quando il prototipo passa a un dominio definitivo: canonical, Open Graph, sitemap e dati strutturati',
      ],
      accessibility: [
        'Obiettivi di progetto, non ancora verificati: contrasto dichiarato nella guida di stile (testo crema su ketchup 4.9:1; inchiostro su ketchup solo per titoli grandi)',
        'Stati focus-visible documentati nella guida di stile per pulsanti, campi, chip e schede',
        'Riduzione del movimento rispettata con prefers-reduced-motion: i loop si fermano',
        'Etichette ARIA e messaggi di stato per sacchetto, moduli, toast e finestre',
      ],
    },
    coverImage: 'stackd',
    gallery: ['stackdLocations', 'stackdMenu', 'stackdBuild'],
    liveUrl: 'https://burger-delivery-eight.vercel.app/',
  },

  // -------------------------------------------------------------------------
  // 04 · Cramly — assistente di studio con IA
  {
    slug: 'cramly',
    title: 'Cramly',
    tagline: 'Assistente di studio con IA: carichi gli appunti e Cramly li trasforma in risposte con citazioni, flashcard e quiz di pratica.',
    status: 'Online',
    category: 'Web app con IA',
    year: '2026',
    summary:
      'Cramly è un assistente di studio con IA. Dalla pagina di caricamento si sceglie un file, come PDF, DOC o PNG, e l’app costruisce un pacchetto di studio: un riassunto, i punti chiave, un mazzo di flashcard a ripetizione dilazionata e un quiz di pratica a scelta multipla con una spiegazione per ogni risposta. Nella chat si fanno domande sul materiale e ogni risposta cita la pagina di origine.',
    targetAudience:
      'Studenti universitari e delle superiori che preparano un esame e vogliono trasformare slide, dispense e appunti in un piano di ripasso. Come prototipo, mostra come potrebbe funzionare un tutor di studio che legge solo il materiale caricato e dichiara quando una risposta non è nelle fonti.',
    problemAndApproach: {
      problem:
        'Rileggere gli stessi appunti richiede tempo e non dice cosa si è già capito. Creare flashcard e domande di pratica a mano è lento, e con molti file è difficile ritrovare la pagina da cui viene un concetto.',
      approach:
        'Tutto parte da un solo gesto: caricare un file. Cramly risponde con un pacchetto di studio già pronto (riassunto, punti chiave, flashcard, quiz) e da lì si studia. L’app è organizzata come uno spazio di lavoro: libreria dei documenti a sinistra, poi Chiedi, Flashcard e Quiz per il singolo file. Il tema è scuro, con accenti verde foglia, e l’interfaccia si stringe in una barra di navigazione in basso su schermo piccolo. Una guida di stile pubblica raccoglie tutti i token e i componenti.',
    },
    keyFeatures: [
      'Home pubblica con hero, tab per i tipi di file (PNG, DOC, PDF), funzioni, come funziona, prezzi, recensioni, FAQ e newsletter',
      'Libreria con tre documenti di esempio, ricerca per nome, filtri per materia e quattro statistiche: serie di giorni, carte in scadenza, media quiz e file',
      'Pagina Chiedi: chat sul documento, domande suggerite e pannello laterale con riassunto e punti chiave',
      'Risposte con la fonte accanto alla frase, per esempio “Fonte: p. 3”',
      'Flashcard con filtro “In scadenza” / “Tutte”, avanzamento, mescolamento e valutazione Di nuovo, Difficile, Bene, Facile con il prossimo ripasso (ora, 1 giorno, pochi giorni, una settimana+)',
      'Quiz di pratica con 5 domande a scelta multipla e una spiegazione per ogni risposta',
      'Caricamento dimostrativo: il browser invia solo nome e dimensione del file e simula l’elaborazione',
      'Piani Gratis, Plus e Gruppo di studio con fatturazione mensile o annuale',
      'Guida di stile pubblica con colori, tipografia, spaziature, raggi, ombre, movimento, pulsanti, campi e stati di feedback',
    ],
    colorPalette: [
      { name: 'Notte', hex: '#050906', role: 'Sfondo pagina' },
      { name: 'Notte profonda', hex: '#07100A', role: 'Fascia alternata, barra laterale app' },
      { name: 'Pannello', hex: '#0C150F', role: 'Carte, dialoghi' },
      { name: 'Pannello rialzato', hex: '#111D15', role: 'Pannello sollevato' },
      { name: 'Superficie alta', hex: '#17251B', role: 'Superficie più alta' },
      { name: 'Testo principale', hex: '#EEF4EE', role: 'Testo principale' },
      { name: 'Testo morbido', hex: '#CFDBD1', role: 'Testo del corpo' },
      { name: 'Testo attenuato', hex: '#9FB0A3', role: 'Testo secondario' },
      { name: 'Testo tenue', hex: '#7F9184', role: 'Suggerimenti, segnaposto' },
      { name: 'Foglia', hex: '#7EE068', role: 'Riempimento accento, anello di focus' },
      { name: 'Foglia chiara', hex: '#8DEB77', role: 'Testo accento' },
      { name: 'Foglia profonda', hex: '#1F5A2A', role: 'Gradienti accento' },
      { name: 'Bagliore', hex: '#2FC24C', role: 'Luce ambientale' },
      { name: 'Carta', hex: '#F5F7F3', role: 'Pulsante primario' },
      { name: 'Inchiostro', hex: '#08100A', role: 'Testo su riempimenti chiari' },
      { name: 'Ambra', hex: '#F3C15A', role: 'Scadenze, serie' },
      { name: 'Pericolo', hex: '#FF7A6B', role: 'Errori, azioni distruttive' },
    ],
    typography: {
      primary: 'Albert Sans',
      secondary: 'JetBrains Mono',
      note: 'Albert Sans per tutto, con titoli sottili a tracking stretto e un gradiente foglia sulle parole in evidenza. JetBrains Mono per i numeri negli elenchi. Entrambi caricati da Google Fonts.',
      scale: [
        { role: 'Display', spec: '84px, interlinea 0.98, tracking -6%, peso 400' },
        { role: 'H1', spec: '60px, interlinea 1.0, tracking -5%, peso 400' },
        { role: 'H2', spec: '46px, interlinea 1.02, tracking -4.5%, peso 400' },
        { role: 'H3', spec: '22px, tracking -3%, peso 500' },
        { role: 'Corpo grande', spec: '17px, interlinea 1.6, peso 400' },
        { role: 'Corpo', spec: '15px, interlinea 1.6, peso 400' },
        { role: 'Piccolo', spec: '13px, peso 400' },
        { role: 'Mono', spec: 'JetBrains Mono 13px' },
      ],
    },
    designDetails: [
      {
        label: 'Layout e griglia',
        items: [
          'Contenitore centrale da 1240px con padding laterale di 20px su mobile e 32px da schermo piccolo in su',
          'Home pubblica a sezioni: hero, funzioni, come funziona, numeri, recensioni, prezzi, FAQ, invito finale e newsletter',
          'App a tre zone: barra laterale fissa a sinistra, contenuto al centro e pannello del documento a destra in Chiedi',
          'Su schermo piccolo la barra dell’app diventa una navigazione in basso con Libreria, Chiedi, Flashcard e Quiz',
        ],
      },
      {
        label: 'Forme e superfici',
        items: [
          'Raggi: controllo 14px, card 22px, pannello 32px, pillola 999px',
          'Carte con ombra morbida e bordo sottile; pannelli pieni con bordo sottile',
          '.glass: tinta verde smerigliata, usata da pila di file, chat e quiz',
          'Campi scuri con bordo sottile e anello di focus verde foglia; pulsanti primari chiari in carta #F5F7F3 con testo inchiostro',
        ],
      },
      {
        label: 'Movimento',
        items: [
          'Easing del brand cubic-bezier(0.22, 1, 0.36, 1); durate 150ms (veloce), 260ms (base) e 700ms (lenta)',
          'rise 760ms per l’ingresso, pop 420ms per dialoghi e toast, typing 1.2s per i puntini di attesa',
          'float 9s ambientale e glow 7s per la luce della hero',
          'Con prefers-reduced-motion ogni animazione si disattiva',
        ],
      },
      {
        label: 'Iconografia e illustrazioni',
        items: [
          'Icone a linea sottile per file, carte, quiz, ricerca, caricamento e navigazione',
          'Illustrazione principale: robot incappucciato con visore nero e luce verde, su bagliore verde',
          'Pila di file sovrapposti (PNG, DOC, PDF) come elemento grafico della hero',
        ],
      },
    ],
    techStack: [
      { label: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Albert Sans', 'JetBrains Mono'] },
      { label: 'Backend / database', items: ['Endpoint API /api/upload e /api/subscribe (POST JSON)', 'Stato nel browser con localStorage'] },
      { label: 'AI / API', items: ['Nessun modello chiamato nella demo: le risposte della chat vengono da un copione'] },
      { label: 'Auth / pagamenti', items: ['Pagine di accesso e registrazione presenti, libreria in modalità Ospite', 'Nessun pagamento online nella demo'] },
    ],
    deployment: {
      environment: 'Anteprima online su sottodominio freebuff.site',
      platform: 'Cloudflare (edge)',
      notes: [
        'Il prototipo è una demo: la libreria parte con tre documenti di esempio e l’account è Ospite.',
        'Nel caricamento dimostrativo il browser lascia solo il nome e la dimensione del file: nessun file viene inviato.',
        'Le risposte della chat vengono da un copione: nessun modello viene chiamato.',
        'La newsletter invia l’email a /api/subscribe; il caricamento chiama /api/upload con nome e dimensione.',
      ],
    },
    seoAndAccessibility: {
      seo: [
        'Stato attuale: title “Cramly: assistente di studio con IA” e meta description in italiano, coerenti con lang="it"; theme-color #050906',
        'Non presenti: Open Graph, URL canonico, dati strutturati JSON-LD e sitemap.xml; robots.txt restituisce la pagina dell’app invece del file',
        'Da fare quando il prototipo passa a un dominio definitivo: canonical, Open Graph, sitemap e dati strutturati',
      ],
      accessibility: [
        'Obiettivi documentati nella guida di stile: anello di focus verde foglia su pulsanti, campi e card, e stato focus-visible per ogni variante',
        'Ruoli e attributi ARIA per tab dei file, gruppi di pulsanti, barra di avanzamento, messaggi di stato e avvisi',
        'Riduzione del movimento rispettata con prefers-reduced-motion: ogni animazione si disattiva',
        'Testi alternativi per le immagini descrittive, come il robot della hero',
      ],
    },
    coverImage: 'cramly',
    gallery: ['cramlyApp', 'cramlyChat', 'cramlyFlashcards', 'cramlyQuiz'],
    liveUrl: 'https://cramly-hfl1u7-preview.freebuff.site/',
  },

  // -------------------------------------------------------------------------
  // 05 · RASTER/27 — conferenza immaginaria su pixel, tipografia, interfacce e sistemi
  {
    slug: 'raster',
    title: 'RASTER/27',
    tagline: 'Conferenza immaginaria su pixel, tipografia, interfacce e sistemi: tre giorni a Rotterdam, 10 relatori, 18 sessioni e pass in esaurimento.',
    status: 'Online',
    category: 'Sito evento',
    year: '2026',
    summary:
      'RASTER/27 è un sito di conferenza immaginaria, creato come studio di design. Presenta tre giorni dedicati alla risoluzione (quanto dettaglio serve a una cosa e chi lo decide): grafica, tipografia, interfacce e sistemi sottostanti, raccontati da chi li costruisce. Il sito raccoglie il programma per giorno e percorso, i relatori, la sede, i pass e un conto alla rovescia.',
    targetAudience:
      'Chi organizza eventi, conferenze e workshop e vuole un sito chiaro per programma, relatori e biglietti. Come prototipo, mostra come potrebbe funzionare il sito di un evento con percorsi tematici, griglia di capienza e badge generati da codice.',
    problemAndApproach: {
      problem:
        'Un evento con più giorni, sale e percorsi rischia di disperdere il programma: gli ospiti faticano a capire cosa succede quando, dove e come partecipare, e gli organizzatori non hanno un unico punto per relatori, sede e biglietti.',
      approach:
        'Il sito segue l’ordine delle domande del partecipante: prima cos’è e quando/dove, poi i percorsi tematici, il programma giorno per giorno, i relatori e infine i pass. Ogni talk mostra orario, titolo, relatore e percorso. La grafica usa una palette pastello (sodio #F3ACF0) su nero, caratteri Inter Tight e un bitmap 7×9 disegnato via codice; i badge sono generati da 40 righe di codice.',
    },
    keyFeatures: [
      'Hero con titolo RASTER/27, sede (Dock Hall, Rotterdam) e date 15–17 settembre 2027',
      'Quattro percorsi tematici: Render, Interfaccia, Artigianato e Sistemi, con numero di sessioni',
      'Programma per giorno (mercoledì Risoluzione, giovedì Palette, venerdì Movimento) con orari e relatori',
      'Dieci relatori con ritratti pixel 32×32 in quattro colori e talk associati',
      'Sezione pass: 488 su 640 venduti, con ripartizione per tipo di pass e disponibilità',
      'Conto alla rovescia all’apertura delle porte e griglia di capienza interattiva',
      'Badge generati da codice con motivi pixel selezionabili',
      'Sala silenziosa, sede senza barriere e sottotitoli dal vivo',
    ],
    colorPalette: [
      { name: 'Sodio', hex: '#F3ACF0', role: 'Sfondo pagina e accento' },
      { name: 'Inchiostro', hex: '#0A0A0A', role: 'Testi e superfici scure' },
      { name: 'Carta', hex: '#FFFFFF', role: 'Superfici chiare' },
      { name: 'Blu', hex: '#2370E8', role: 'Accento (griglie e pattern)' },
      { name: 'Rosa', hex: '#D873B3', role: 'Accento secondario' },
      { name: 'Verde', hex: '#2BA676', role: 'Accento (pattern)' },
      { name: 'Lavanda', hex: '#A98BF7', role: 'Accento (pattern)' },
      { name: 'Corallo', hex: '#FF5A5A', role: 'Accento (pattern)' },
      { name: 'Menta', hex: '#22C98A', role: 'Accento (pattern)' },
    ],
    typography: {
      primary: 'Inter Tight',
      secondary: 'RASTER 7×9 (bitmap)',
      note: 'Inter Tight (Google Fonts, pesi 400–700) per tutto il testo; il bitmap RASTER 7×9 è disegnato come rettangoli via codice e usato per titoli pixelati e badge. I ritratti sono immagini generate con AI ridotte a griglie 32×32 in quattro colori.',
      scale: [
        { role: 'Titolo hero', spec: 'Inter Tight Bold, 40–72px, tracking stretto' },
        { role: 'Titoli di sezione', spec: 'Inter Tight SemiBold, 24–36px' },
        { role: 'Corpo', spec: 'Inter Tight Regular, 16–18px, interlinea 1.45' },
        { role: 'Etichette', spec: 'Inter Tight Medium, 12–13px, maiuscolo' },
        { role: 'Titoli pixel', spec: 'Bitmap RASTER 7×9, disegnato via codice' },
      ],
    },
    designDetails: [
      {
        label: 'Layout e griglia',
        items: [
          'Griglia responsive a 4/8/12 colonne con gutter crescente',
          'Header fisso con logo RASTER/27 e pulsante Menu',
          'Sezioni: hero, numeri, percorsi, programma, relatori, sede, pass',
          'Card dei percorsi a due colonne con pattern superiore e testo inferiore',
        ],
      },
      {
        label: 'Forme e superfici',
        items: [
          'Nessun arrotondamento: bordi netti (border-radius: 0)',
          'Superfici a contrasto: sodio su nero e nero su sodio',
          'Pattern ripetuti (croci, griglie, tartan) come elementi decorativi',
        ],
      },
      {
        label: 'Movimento',
        items: [
          'Scroll fluido con motion-on; riduzione del movimento rispettata',
          'Badge con motivi pixel selezionabili',
          'Conto alla rovescia in tempo reale',
        ],
      },
      {
        label: 'Stile fotografico',
        items: ['Ritratti pixel 32×32 in quattro colori, generati con AI e ridotti a griglia'],
      },
    ],
    techStack: [
      { label: 'Frontend', items: ['HTML', 'CSS', 'JavaScript vanilla', 'Inter Tight', 'Canvas (badge)'] },
      { label: 'Backend / database', items: ['Nessun backend: sito statico'] },
      { label: 'AI / API', items: ['Immagini generate con AI per i ritratti dei relatori'] },
      { label: 'Auth / pagamenti', items: ['Nessuna autenticazione', 'Nessun pagamento reale: su questo sito non si può acquistare nulla'] },
    ],
    deployment: {
      environment: 'Sito online su sottodominio vercel.app',
      platform: 'Vercel',
      notes: [
        'RASTER/27 è una conferenza immaginaria creata come studio di design.',
        'L’organizzazione, la sede, i relatori e i talk sono inventati.',
        'Su questo sito non si può acquistare nulla.',
      ],
    },
    seoAndAccessibility: {
      seo: [
        'Stato attuale: title “RASTER/27 — 15–17 settembre 2027, Rotterdam” e meta description implicita nel contenuto',
        'Non presenti: Open Graph, URL canonico, dati strutturati JSON-LD, robots.txt e sitemap.xml',
        'Da fare quando il prototipo passa a un dominio definitivo: canonical, Open Graph, sitemap e dati strutturati',
      ],
      accessibility: [
        'Obiettivi di progetto, non ancora verificati: contrasto tra testo e sfondo pastello',
        'Navigazione da tastiera per menu, percorsi, programmi e pass',
        'Riduzione del movimento rispettata con prefers-reduced-motion',
      ],
    },
    coverImage: 'raster',
    gallery: ['raster', 'rasterProgram', 'rasterPass'],
    liveUrl: 'https://eventi-e-conferenze.vercel.app/#/',
  },
]
