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

export type PrototypeStatus = 'Online' | 'In evoluzione' | 'Archiviato'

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

  // BOZZE / PLACEHOLDER — sostituire con progetti reali oppure rimuovere.
  placeholder('02', 'studio', ['studio', 'workshop']),
  placeholder('03', 'workshop', ['workshop', 'gallery']),
  placeholder('04', 'gallery', ['gallery', 'studio']),
]
