// Sorgente unica dei prototipi personali mostrati in /prototipi.
//
// Come aggiungere un progetto:
//   1. Copia un oggetto di PROTOTYPES e incollalo in fondo all'array.
//   2. Cambia lo `slug` (deve essere univoco: diventa l'URL /prototipi/<slug>).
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
  eyebrow: 'Prototipi / Esperimenti personali',
  title: 'Prototipi',
  intro: 'Prototipi indipendenti e in evoluzione, non lavori su commissione. Sono progetti autoprodotti per mostrare tipologie, architetture e soluzioni.',
  metaDescription:
    'Prototipi ed esperimenti personali di MTR Design: progetti indipendenti e in evoluzione, non lavori su commissione. Schede con design, stack e messa online.',
  filterLabel: 'Stato',
  allLabel: 'Tutti',
}

/** Voce segnaposto da sostituire con un progetto reale, oppure da rimuovere. */
function placeholder(n: string, coverImage: PhotoKey, gallery: PhotoKey[]): Prototype {
  return {
    slug: `prototipo-${n}`,
    title: `Prototipo ${n}`,
    tagline: 'Segnaposto: progetto in definizione.',
    status: 'In evoluzione',
    category: 'Bozza',
    year: '2026',
    summary: 'Voce segnaposto. Sostituisci questo testo con la descrizione del prototipo: cosa fa e quale esperienza offre.',
    targetAudience: 'Voce segnaposto. Descrivi qui a chi è rivolto il prototipo.',
    problemAndApproach: {
      problem: 'Voce segnaposto. Descrivi il problema o l’esigenza da cui nasce il prototipo.',
      approach: 'Voce segnaposto. Descrivi l’approccio, le scelte di UX e architettura e le sfide affrontate.',
    },
    keyFeatures: ['Voce segnaposto: funzionalità chiave 1', 'Voce segnaposto: funzionalità chiave 2', 'Voce segnaposto: funzionalità chiave 3'],
    colorPalette: [
      { name: 'Grigio chiaro', hex: '#F4F4F2', role: 'Sfondo' },
      { name: 'Inchiostro', hex: '#0A0A0A', role: 'Primario' },
      { name: 'Segnale', hex: '#FFE500', role: 'Accento' },
    ],
    typography: { primary: 'Da definire', secondary: 'Da definire' },
    techStack: [
      { label: 'Frontend', items: ['Da definire'] },
      { label: 'Backend / database', items: ['Da definire'] },
      { label: 'AI / API', items: ['Da definire'] },
      { label: 'Auth / pagamenti', items: ['Da definire'] },
    ],
    deployment: {
      environment: 'Da definire',
      platform: 'Da definire',
      cicd: 'Da definire',
      notes: ['Voce segnaposto: aggiungi le note di messa online.'],
    },
    coverImage,
    gallery,
    isPlaceholder: true,
  }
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
    // Palette neutra, calda e minimalista (quiet luxury / clean beauty).
    // HEX stimati dai colori dell’interfaccia.
    colorPalette: [
      { name: 'Beige caldo / tortora chiarissimo', hex: '#E8E3DC', role: 'Sfondo pagina' },
      { name: 'Bianco puro', hex: '#FFFFFF', role: 'Superfici / card / footer' },
      { name: 'Crema / grigio caldo', hex: '#F4F1EE', role: 'Sfondo foto prodotto' },
      { name: 'Nero carbone', hex: '#111111', role: 'Primario scuro (testi e CTA)' },
      { name: 'Grigio caldo medio', hex: '#6B655F', role: 'Secondario (testi / muted)' },
      { name: 'Sabbia grigiastra', hex: '#DFDBD5', role: 'Bordi / divisori' },
      { name: 'Taupe / marrone fango', hex: '#73685F', role: 'Accento scuro (hero e quiz)' },
      { name: 'Ambra', hex: '#D49B3E', role: 'Accento prodotto (organico)' },
      { name: 'Salvia', hex: '#8E9B7E', role: 'Accento prodotto (organico)' },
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
        { role: 'Etichette / eyebrow', spec: 'Medium 500, 12px, colore secondario #6B655F' },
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
        items: ['Assenti o impercettibili: la gerarchia nasce dal contrasto tra le card bianche #FFFFFF e lo sfondo beige #E8E3DC'],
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
        'Obiettivi di progetto, non ancora verificati: contrasto leggibile tra testi (#111111, #6B655F) e sfondi (#FFFFFF, #E8E3DC)',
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
      { name: 'Grigio caldo medio', hex: '#ADA69F', role: 'Testi secondari' },
      { name: 'Bordo sabbia', hex: '#DCD9D6', role: 'Bordi e divisori' },
      { name: 'Salvia', hex: '#9EB493', role: 'Accento (pulsanti e stati attivi)' },
      { name: 'Salvia scuro', hex: '#485C42', role: 'Accento in hover e testi in evidenza' },
      { name: 'Oro chiaro', hex: '#C3A36F', role: 'Accento secondario' },
      { name: 'Rosa cipria', hex: '#D8BCB6', role: 'Accento secondario' },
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
      { name: 'Bianco rosato', hex: '#FFE3D6', role: 'Testo secondario su ketchup' },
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

  // BOZZE / PLACEHOLDER — sostituire con progetti reali oppure rimuovere.
  placeholder('04', 'gallery', ['gallery', 'studio']),
]
