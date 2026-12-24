// English version of prototypes (rough translation).

import type { PhotoKey } from '../content'

export type PrototypeStatus = 'Online' | 'In evoluzione' | 'Archiviato' | 'In progress' | 'Archived'

export type PaletteColor = {
  name: string
  hex: string
  role: string
}

export type TypographySpec = {
  primary: string
  secondary?: string
  note?: string
  scale?: { role: string; spec: string }[]
}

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
  designDetails?: InfoGroup[]
  techStack: InfoGroup[]
  deployment: DeploymentInfo
  seoAndAccessibility?: SeoAccessibility
  coverImage: PhotoKey
  gallery: PhotoKey[]
  liveUrl?: string
  isPlaceholder?: boolean
}

export const PROTOTYPES_PAGE = {
  eyebrow: 'Prototypes / Personal experiments',
  title: 'Prototypes',
  intro: 'Independent prototypes in progress, not commissioned work. They are self-produced projects to show types, architectures and solutions.',
  metaDescription:
    'Personal prototypes and experiments by MTR Design: independent projects in progress, not commissioned work. Cards with design, stack and publishing details.',
  filterLabel: 'Status',
  allLabel: 'All',
}

function placeholder(n: string, coverImage: PhotoKey, gallery: PhotoKey[]): Prototype {
  return {
    slug: `prototype-${n}`,
    title: `Prototype ${n}`,
    tagline: 'Placeholder: project in definition.',
    status: 'In progress',
    category: 'Draft',
    year: '2026',
    summary: 'Placeholder entry. Replace this text with the prototype description: what it does and what experience it offers.',
    targetAudience: 'Placeholder entry. Describe here who the prototype is for.',
    problemAndApproach: {
      problem: 'Placeholder entry. Describe the problem or need the prototype comes from.',
      approach: 'Placeholder entry. Describe the approach, UX and architecture choices and the challenges faced.',
    },
    keyFeatures: ['Placeholder: key feature 1', 'Placeholder: key feature 2', 'Placeholder: key feature 3'],
    colorPalette: [
      { name: 'Light grey', hex: '#F4F4F2', role: 'Background' },
      { name: 'Ink', hex: '#0A0A0A', role: 'Primary' },
      { name: 'Signal', hex: '#FFE500', role: 'Accent' },
    ],
    typography: { primary: 'To define', secondary: 'To define' },
    techStack: [
      { label: 'Frontend', items: ['To define'] },
      { label: 'Backend / database', items: ['To define'] },
      { label: 'AI / API', items: ['To define'] },
      { label: 'Auth / payments', items: ['To define'] },
    ],
    deployment: {
      environment: 'To define',
      platform: 'To define',
      cicd: 'To define',
      notes: ['Placeholder: add publishing notes.'],
    },
    coverImage,
    gallery,
    isPlaceholder: true,
  }
}

export const PROTOTYPES: Prototype[] = [
  {
    slug: 'devlab',
    title: 'Dewlab',
    tagline: 'Small skincare e-commerce: essential catalog, skin quiz and tailored routine.',
    status: 'Online',
    category: 'E-commerce',
    year: '2026',
    summary:
      'Dewlab is a small e-commerce dedicated to gentle skincare produced in small batches. It lets you explore the catalog, find products suited to your skin type with a four-question quiz and complete the order in a few steps.',
    targetAudience:
      'People curious about skincare who want a simple, mindful routine, without getting lost among too many products. As a prototype, it shows how a vertical shop for a small artisan cosmetic brand could work.',
    problemAndApproach: {
      problem:
        'A skincare catalog can become confusing: ingredients, skin types and routines overlap. A first-time buyer risks not knowing where to start.',
      approach:
        'The path starts from the question "what skin do you have?". The four-question quiz, without registration, suggests a tailored routine and leads to product pages. Search, filters and sorting support the catalog; each page explains format, key ingredients, how to use and matching products. The graphics stay sober and leave space to the products.',
    },
    keyFeatures: [
      'Catalog of 12 products with search by name or ingredient',
      'Filters by skin type and concern, with sorting',
      'Product pages with format, key ingredients, how to use, reviews and matching products',
      'Four-question skin quiz, no registration, with tailored routine',
      'Cart, payment in four instalments and wishlist',
      'Order history, customer reviews, monthly newsletter and contact form',
    ],
    colorPalette: [
      { name: 'Warm beige / very light taupe', hex: '#E8E3DC', role: 'Page background' },
      { name: 'Pure white', hex: '#FFFFFF', role: 'Surfaces / cards / footer' },
      { name: 'Cream / warm grey', hex: '#F4F1EE', role: 'Product photo background' },
      { name: 'Charcoal black', hex: '#111111', role: 'Dark primary (text and CTAs)' },
      { name: 'Medium warm grey', hex: '#6B655F', role: 'Secondary (text / muted)' },
      { name: 'Greyish sand', hex: '#DFDBD5', role: 'Borders / dividers' },
      { name: 'Taupe / muddy brown', hex: '#73685F', role: 'Dark accent (hero and quiz)' },
      { name: 'Amber', hex: '#D49B3E', role: 'Product accent (organic)' },
      { name: 'Sage', hex: '#8E9B7E', role: 'Product accent (organic)' },
    ],
    typography: {
      primary: 'Outfit',
      note: 'Geometric sans-serif, clean and slightly soft, with tight tracking in titles. The live site loads only Outfit (weights 300-700) from Google Fonts; Inter remains a project reference for very small text, prices and micro-copy.',
      scale: [
        { role: 'Hero title', spec: 'Bold 700, 48-64px, line height 1.05, letter-spacing -0.03em' },
        { role: 'Section titles', spec: 'SemiBold 600 or Bold 700, 32-40px, letter-spacing -0.02em' },
        { role: 'Card / product titles', spec: 'SemiBold 600, 15-16px' },
        { role: 'Prices', spec: 'SemiBold 600, 16-18px, tabular numbers' },
        { role: 'Body / descriptions', spec: 'Regular 400, 14px, line height 1.5' },
        { role: 'Labels / eyebrow', spec: 'Medium 500, 12px, secondary colour #6B655F' },
      ],
    },
    designDetails: [
      {
        label: 'Rounded corners',
        items: [
          'Hero banner and large cards (Ritual, Quiz, Footer): 24-32px',
          'Product, category and review cards: 16-20px',
          'Main buttons and badges (Add to Cart, Take the quiz, Bestseller, email input): pill 9999px; 8-10px for Add and Subscribe',
        ],
      },
      {
        label: 'Shadows',
        items: ['None or barely visible: hierarchy comes from the contrast between white cards #FFFFFF and the beige background #E8E3DC'],
      },
      {
        label: 'Iconography',
        items: ['Thin, minimalist lines, Lucide or Feather style, stroke weight 1.5px: heart, cart, right arrow, Sparkles stars'],
      },
      {
        label: 'Grid structure',
        items: [
          'Full-width hero banner with floating product cards overlaid',
          '5-column grid for categories (Shop by concern)',
          '4-column grid for bestsellers and strengths (01-04)',
          '2-column split (50/50) for the five-step ritual and the quiz card',
          '3-column grid for reviews',
        ],
      },
      {
        label: 'Photo style',
        items: ['Soft natural light, dewy skin, neutral background and clean compositions with no superfluous elements'],
      },
    ],
    techStack: [
      { label: 'Frontend', items: ['React 19', 'TypeScript', 'Vite', 'React Router', 'Tailwind CSS v4', 'Motion', 'Lucide'] },
      { label: 'Backend / database', items: ['API for orders, reviews, newsletter and contacts', 'Cloudflare'] },
      { label: 'AI / API', items: ['No AI integration declared'] },
      { label: 'Auth / payments', items: ['Payment in four instalments', 'Order history'] },
    ],
    deployment: {
      environment: 'Online preview on a freebuff.site subdomain',
      platform: 'Cloudflare (edge)',
      cicd: 'Automatic deploy from GitHub',
    },
    seoAndAccessibility: {
      seo: [
        'Current state: static title and meta description in English, consistent with the page language (lang="en")',
        'Not present: Open Graph, canonical URL, JSON-LD structured data, robots.txt and sitemap.xml',
        'To do when the prototype moves to a final domain: canonical, Open Graph, sitemap and structured data',
      ],
      accessibility: [
        'Project goals, not yet verified: readable contrast between text (#111111, #6B655F) and backgrounds (#FFFFFF, #E8E3DC)',
        'Full keyboard navigation for catalog, cart and skin quiz',
        'Clear labels and status messages for cart, quiz and form controls',
      ],
    },
    coverImage: 'dewlab',
    gallery: ['dewlab', 'dewlabShop', 'dewlabQuiz'],
    liveUrl: 'https://dewlab-skincare-shop-l6ltq9.freebuff.site/',
  },
  {
    slug: 'sage',
    title: 'Sage',
    tagline: 'Digital wedding invitation in Italian: couple story, ceremony, travel and accommodation, gift list and online RSVP.',
    status: 'Online',
    category: 'Website',
    year: '2025',
    summary:
      'Sage is a digital wedding invitation in Italian. It welcomes guests with a full-page photo, tells the story of Soria and Antoine, gives ceremony and reception times and addresses, suggests accommodation and a gift list and collects attendance confirmations with an RSVP form.',
    targetAudience:
      'Couples who want a curated digital invitation to share with a link, and their guests who look for all useful information in one place: where and when, where to sleep and how to confirm attendance.',
    problemAndApproach: {
      problem:
        'Wedding information arrives scattered across messages, photos and printed sheets. Guests struggle to find dates, addresses and deadlines, and the couple receives confirmations in different ways.',
      approach:
        'The site follows the natural order of guests’ questions: first emotion (cover photo and names), then "where and when", then the story, accommodation and finally the RSVP form. Each page uses the same header, the same fonts and the same buttons, so the path stays clear even for those arriving from a shared link.',
    },
    keyFeatures: [
      'Home with full-page cover photo, names and wedding date',
      'Ceremony and reception with times, addresses and "Mappa" Google Maps links',
      'Our story page ("Come è iniziato tutto") with quotes from both spouses and couple photos',
      'Travel and accommodation page with recommended B&Bs, hotels and chalets',
      'Gift list page with a message for guests and the "Lista nozze S&A" button, not yet linked to an external registry',
      'RSVP form with name, email, attendance, number of guests, dietary needs and message for the couple, with on-screen confirmation after sending',
      'RSVP deadline: 1 September 2025',
      'Fixed top navigation with "S&A 14.10.25" logo and always-visible RSVP button',
      'Scroll animations: fade and slide up, images entering from left or right',
    ],
    colorPalette: [
      { name: 'Cream', hex: '#F6F5F3', role: 'Page background' },
      { name: 'White', hex: '#FFFFFF', role: 'Cards, forms and light header' },
      { name: 'Light warm grey', hex: '#E8E6E3', role: 'Secondary surfaces' },
      { name: 'Charcoal', hex: '#2E2E2E', role: 'Primary (text and full buttons)' },
      { name: 'Medium warm grey', hex: '#ADA69F', role: 'Secondary text' },
      { name: 'Sand border', hex: '#DCD9D6', role: 'Borders and dividers' },
      { name: 'Sage', hex: '#9EB493', role: 'Accent (buttons and active states)' },
      { name: 'Dark sage', hex: '#485C42', role: 'Hover accent and highlighted text' },
      { name: 'Light gold', hex: '#C3A36F', role: 'Secondary accent' },
      { name: 'Powder pink', hex: '#D8BCB6', role: 'Secondary accent' },
    ],
    typography: {
      primary: 'Cormorant Garamond',
      secondary: 'Montserrat',
      note: 'Cormorant Garamond (serif, weights 300-700, with italic) for titles, names, times and quotes; Montserrat (sans-serif, weights 300-700) for text, labels and buttons. Both loaded from Google Fonts.',
      scale: [
        { role: 'Hero title', spec: 'Cormorant Garamond Light 300, 60-96px depending on screen' },
        { role: 'Section titles', spec: 'Cormorant Garamond Light 300, 48-72px' },
        { role: 'Subtitles and times', spec: 'Cormorant Garamond, 24-30px' },
        { role: 'Quotes', spec: 'Cormorant Garamond italic, 24px, wide line height' },
        { role: 'Body text', spec: 'Montserrat Regular 400, 16-18px, line height 1.6' },
        { role: 'Form labels', spec: 'Montserrat Medium 500, 12px, uppercase, wide spacing' },
        { role: 'Buttons', spec: 'Montserrat Regular 400, 12-14px, uppercase, widest tracking' },
      ],
    },
    designDetails: [
      {
        label: 'Layout and grid',
        items: [
          'Full-page hero (100vh) with cover photo, 30% dark veil and centred text',
          'Two-column ceremony and reception section, background #F0EFED, photos in 3/4 ratio',
          'Central container 1152px (max-w-6xl) with wide side padding',
          'Three-column footer: Domande, Link rapidi, Condividi (#SA2025)',
        ],
      },
      {
        label: 'Shapes and surfaces',
        items: [
          'No shadowed cards: content sits on the cream background #F6F5F3',
          'Rectangular buttons with no rounding: dark filled (#2E2E2E) or white over the cover photo',
          'Transparent form fields with 1px border and sage ring on focus',
        ],
      },
      {
        label: 'Motion',
        items: [
          'Elements entering on page scroll: fade and 40px slide',
          'Slow zoom of the cover photo from 1.1 to 1 in 1.4 seconds',
          'Hover: photos zoom to 105%, slight button enlargement and colour change',
          'Page transition fade of 0.5 seconds',
        ],
      },
      {
        label: 'Photo style',
        items: ['Couple photos outdoors, natural light, warm colours; photos are full-page or vertical 3/4'],
      },
    ],
    techStack: [
      { label: 'Frontend', items: ['React 19', 'TypeScript', 'Vite', 'React Router', 'Tailwind CSS', 'shadcn/ui (Radix UI)', 'Motion', 'Lucide'] },
      { label: 'Backend / database', items: ['No backend: the RSVP form shows an on-screen confirmation and saves no data'] },
      { label: 'AI / API', items: ['Lovable (site generation and publishing)', 'Google Maps (directions links)'] },
      { label: 'Auth / payments', items: ['No authentication', 'No online payment'] },
    ],
    deployment: {
      environment: 'Live site on a lovable.app subdomain',
      platform: 'Lovable',
      cicd: 'Publishing managed by Lovable',
      notes: ['The RSVP form is a demo: it does not send data to a server.', 'Text and images are examples (fictional couple and places).'],
    },
    seoAndAccessibility: {
      seo: [
        'Current state: title "Soria & Antoine · 14.10.25" and meta description in Italian, consistent with the content (lang="it")',
        'Present: Open Graph and Twitter card with title, description and default Lovable image; default robots.txt that allows crawling',
        'To add for a final domain: canonical URL, Event structured data and sitemap.xml',
      ],
      accessibility: [
        'Project goals, not yet verified: contrast between text #2E2E2E and background #F6F5F3, and between white text and darkened hero',
        'Keyboard navigation for menu, links, RSVP form and attendance choices',
        'Visible labels for all form fields and alternative text for main photos',
      ],
    },
    coverImage: 'sage',
    gallery: ['sageVenues', 'sageStory', 'sageRsvp'],
    liveUrl: 'https://mtrdesgn.lovable.app/',
  },
  placeholder('03', 'workshop', ['workshop', 'gallery']),
  placeholder('04', 'gallery', ['studio']),
]