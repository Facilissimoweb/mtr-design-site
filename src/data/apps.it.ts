// Sorgente unica delle app reali mostrate in /app.
// App vere, pubblicate e funzionanti, fatte da me.
//
// Come aggiungere un'app:
//   1. Copia un oggetto di APPS e incollalo in fondo all'array.
//   2. Cambia lo `slug` (deve essere univoco: diventa l'URL /app/<slug>).
//   3. Compila i campi. Griglia, filtri e pagina di dettaglio si aggiornano da soli.
// Per rimuovere un'app: cancella il suo oggetto dall'array.
//
// Le immagini sono chiavi di PHOTOS in src/content.ts (asset locali in /public/images).
// `liveUrl` è l'indirizzo reale dell'app pubblicata.

import type { Prototype as App, PrototypeStatus as AppStatus } from './prototypes.it'

export type { App, AppStatus }

export type PaletteColor = import('./prototypes.it').PaletteColor
export type TypographySpec = import('./prototypes.it').TypographySpec
export type InfoGroup = import('./prototypes.it').InfoGroup
export type DeploymentInfo = import('./prototypes.it').DeploymentInfo
export type SeoAccessibility = import('./prototypes.it').SeoAccessibility

export const APPS_PAGE = {
  eyebrow: 'App / Prodotti reali',
  title: 'App',
  intro:
    'App reali, pubblicate e funzionanti: prodotti che uso e mantengo, non demo o prototipi. Ogni voce apre la scheda del progetto e il link al sito live.',
  metaDescription:
    'App reali di MTR Design: prodotti pubblicati e funzionanti, con schede su design, stack e messa online.',
  filterLabel: 'Stato',
  allLabel: 'Tutte',
}

export const APPS: App[] = [
  {
    slug: 'pixelforge',
    title: 'PixelForge',
    tagline: 'Convertitore di immagini con IA: JPEG, PNG, WebP e PDF, ridimensionamento preciso e nomi file intelligenti.',
    status: 'Online',
    category: 'Web app',
    year: '2026',
    summary:
      'PixelForge è un convertitore di immagini per il web e la stampa. Permette di convertire e scaricare in JPEG, PNG, WebP o PDF con impaginazione reale (A4, Letter o su misura), ridimensionare con blocco delle proporzioni e ridimensionamento rapido in percentuale, e generare nomi file descrittivi grazie all’AI (Gemini). L’elaborazione avviene nel browser, senza inviare file a un server.',
    targetAudience:
      'Chi prepara immagini per il web o la stampa e vuole un unico strumento semplice per convertire formati, ridimensionare con precisione e ottenere nomi file ordinati e pronti per la pubblicazione.',
    problemAndApproach: {
      problem:
        'Convertire, ridimensionare e rinominare immagini richiede spesso più strumenti diversi, e i nomi file generici (IMG_1234) rendono il materiale difficile da ritrovare e pubblicare.',
      approach:
        'Un solo schermo: si carica l’immagine, si sceglie il formato di esportazione e le dimensioni, e l’AI suggerisce un nome file descrittivo. L’elaborazione resta nel browser, così i file non lasciano il dispositivo. Il tema è scuro, con accento blu, e i caratteri Bricolage Grotesque, Plus Jakarta Sans e JetBrains Mono.',
    },
    keyFeatures: [
      'Conversione e download in JPEG, PNG, WebP e PDF',
      'Impaginazione per la stampa in formato A4, Letter o su misura',
      'Ridimensionamento con blocco delle proporzioni e percentuale rapida',
      'Nomi file intelligenti generati dall’AI (Gemini) sul soggetto della foto',
      'Elaborazione locale nel browser: i file non vengono inviati a un server',
      'Interfaccia scura con accento blu',
    ],
    colorPalette: [
      { name: 'Nero profondo', hex: '#0B0C0E', role: 'Sfondo pagina' },
      { name: 'Nero bluastro', hex: '#0F1114', role: 'Superfici scure' },
      { name: 'Grigio scuro', hex: '#272A30', role: 'Bordi e superfici secondarie' },
      { name: 'Grigio medio', hex: '#3F444E', role: 'Testi attenuati' },
      { name: 'Bianco sporco', hex: '#F4F4F5', role: 'Testo principale' },
      { name: 'Blu', hex: '#2563EB', role: 'Accento (pulsanti e link)' },
    ],
    typography: {
      primary: 'Bricolage Grotesque',
      secondary: 'Plus Jakarta Sans',
      note: 'Bricolage Grotesque per i titoli, Plus Jakarta Sans per il corpo del testo, JetBrains Mono per i riferimenti tecnici e i nomi file. Tutti caricati da Google Fonts.',
    },
    designDetails: [
      {
        label: 'Layout e griglia',
        items: [
          'Header con logo a sinistra e selettore lingua a destra',
          'Hero con sfondo a griglia di pixel e plus colorati',
          'Zona di caricamento con bordo tratteggiato e angoli a squadra',
          'Tre blocchi funzionalità in verticale, separati da linea',
          'Footer centrato con crediti',
        ],
      },
      {
        label: 'Forme e superfici',
        items: [
          'Tema scuro con superfici #0F1114 e bordi #272A30',
          'Pulsanti a pillola con accento blu #2563EB',
          'Raggio circa 12px per le card',
        ],
      },
    ],
    techStack: [
      { label: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS (CDN)', 'Google Fonts'] },
      { label: 'Backend / database', items: ['Nessun backend: elaborazione locale nel browser'] },
      { label: 'AI / API', items: ['Google Gemini per la generazione dei nomi file'] },
      { label: 'Auth / pagamenti', items: ['Nessuna autenticazione', 'Nessun pagamento'] },
    ],
    deployment: {
      environment: 'Sito online su dominio vercel.app',
      platform: 'Vercel',
      notes: ['Elaborazione locale nel browser: i file non vengono inviati a un server.', 'Cookie tecnici e analitici con consenso.'],
    },
    seoAndAccessibility: {
      seo: [
        'Title “PixelForge - Convertitore Immagini AI” e meta description in italiano',
        'Open Graph con title e description',
      ],
      accessibility: [
        'Interfaccia scura con contrasto tra testo #F4F4F5 e sfondo #0B0C0E',
        'Navigazione da tastiera per caricamento e pulsanti',
      ],
    },
    coverImage: 'pixelforge',
    gallery: ['pixelforge'],
    liveUrl: 'https://immagini-convertitore.vercel.app/',
    isPlaceholder: false,
  },
]
