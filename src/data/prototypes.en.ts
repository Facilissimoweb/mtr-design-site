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
  eyebrow: 'Demos / Personal experiments',
  title: 'Demos',
  intro: 'Independent demos in progress, not commissioned work. They are self-produced projects to show types, architectures and solutions.',
  metaDescription:
    'Personal demos and experiments by MTR Design: independent projects in progress, not commissioned work. Cards with design, stack and publishing details.',
  filterLabel: 'Status',
  allLabel: 'All',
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
      { name: 'Warm beige', hex: '#EBE6E2', role: 'Page background' },
      { name: 'Pure white', hex: '#FFFFFF', role: 'Surfaces / cards' },
      { name: 'Cream / warm grey', hex: '#F5F1EE', role: 'Secondary surfaces' },
      { name: 'Charcoal black', hex: '#141210', role: 'Dark primary (text and CTAs)' },
      { name: 'Soft ink', hex: '#2C2825', role: 'Secondary dark text / hover' },
      { name: 'Medium warm grey', hex: '#675E57', role: 'Secondary (text / muted)' },
      { name: 'Greyish sand', hex: '#E7E1DC', role: 'Borders / dividers' },
      { name: 'Taupe / muddy brown', hex: '#75695F', role: 'Dark accent (hero)' },
      { name: 'Amber', hex: '#D39A3C', role: 'Accent (shipping bar)' },
      { name: 'Sage', hex: '#8FA58A', role: 'Product accent (organic)' },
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
        { role: 'Labels / eyebrow', spec: 'Medium 500, 12px, secondary colour #675E57' },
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
        items: ['None or barely visible: hierarchy comes from the contrast between white cards #FFFFFF and the beige background #EBE6E2'],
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
        'Project goals, not yet verified: readable contrast between text (#141210, #675E57) and backgrounds (#FFFFFF, #EBE6E2)',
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
      { name: 'Medium grey', hex: '#8C8C8C', role: 'Secondary text' },
      { name: 'Sand border', hex: '#DCD9D6', role: 'Borders and dividers' },
      { name: 'Sage', hex: '#9EB493', role: 'Accent (buttons and active states)' },
      { name: 'Dark sage', hex: '#485C42', role: 'Hover accent and highlighted text' },
      { name: 'Light gold', hex: '#C3A36F', role: 'Secondary accent' },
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
  // -------------------------------------------------------------------------
  // 03 · Stackd — demo website for a tower-burger chain
  {
    slug: 'stackd',
    title: 'Stackd',
    tagline: 'Demo website for a tower-burger chain: menu, custom burgers, pickup or delivery orders, locations, rewards and catering.',
    status: 'Online',
    category: 'Online ordering',
    year: '2026',
    summary:
      'Stackd is a demo website for a tower-burger chain with eight locations in Austin, Texas. In Italian, it brings together a menu of nine items, a builder to create your own burger layer by layer, pickup or delivery ordering, location selection, a rewards programme and catering requests.',
    targetAudience:
      'Customers of a fast-food chain who want to browse the menu, build their order and choose a location in one place. As a prototype, it shows how a food brand website with ordering, rewards and catering could work.',
    problemAndApproach: {
      problem:
        'A brand with several locations needs one entry point: the menu changes, prices add up with extras and tips, each location has different hours and services, and regular customers want to track orders and collect rewards.',
      approach:
        'Each path starts from what the customer wants to do: eat (menu), build (Crea un burger), order (bag and checkout) or find a location. The chosen location is saved and decides which pickup, delivery and catering options are available. The style uses full ketchup red, cream as background and condensed uppercase titles; a public style guide collects colours, typefaces, components and motion.',
    },
    keyFeatures: [
      'Home with illustrated hero, scrolling marquee, Tuesday promo, burgers of the day, reviews and newsletter',
      'Menu with 9 items in 5 categories, filters by category and tag (plant-based, spicy), search and item customisation',
      'Crea un burger builder: bun, up to 4 patties, cheese, 6 toppings, sauce, live price and calories, burger name, Sorprendimi and Ricomincia',
      'Demo bag and checkout: pickup (ready in about 15 minutes) or delivery ($2.99, free over $30), location, address, tip, summary with tax and service fee, demo payment (demo card, pay in store or pay the rider)',
      'Locations page with 8 Austin locations, search by city, ZIP or neighbourhood, service filters, hours, phone and illustrated map',
      'Stackd Rewards programme: sign-up, 250 welcome points, 10 points per $1, three tiers (Single, Double, Triple) and five rewards to redeem',
      'Orders saved in the browser with progress status, detail and reorder',
      'Catering with 3 packages for 10 to 500 guests, live estimate and request form with validation',
      'Public style guide with colours, typography, spacing, motion and component states; newsletter in the footer and status messages for bag and forms',
    ],
    colorPalette: [
      { name: 'Ketchup', hex: '#D7141A', role: 'Brand, hero, bands and primary buttons' },
      { name: 'Dark ketchup', hex: '#B80F15', role: 'Ketchup hover and pressed state' },
      { name: 'Ketchup text', hex: '#C11117', role: 'Small red text on cream' },
      { name: 'Mustard', hex: '#F5B31B', role: 'Cheese and highlighted chips' },
      { name: 'Pickle', hex: '#2F6B2C', role: 'Vegetarian and success states' },
      { name: 'Soft pickle', hex: '#DCEBC9', role: 'Vegetarian label background' },
      { name: 'Cream', hex: '#FDF8E9', role: 'Page background' },
      { name: 'Bun', hex: '#F5ECD3', role: 'Cards and inner areas' },
      { name: 'Dark bun', hex: '#EBDFBE', role: 'Borders and hover' },
      { name: 'Ink', hex: '#0B0B0B', role: 'Bar, text and dark cards' },
      { name: 'Dark ink', hex: '#242019', role: 'Dark hover' },
      { name: 'Warm grey', hex: '#5B5245', role: 'Secondary text' },
      { name: 'Warm ivory', hex: '#FFF4EC', role: 'Secondary text on ketchup' },
      { name: 'Light sand', hex: '#CFC6B3', role: 'Secondary text on ink' },
    ],
    typography: {
      primary: 'Bricolage Grotesque',
      note: 'A single variable typeface, loaded from Google Fonts (optical 12–96, width 75–100, weights 400–800). Titles use width 75%, weight 800, uppercase and line height 0.88; the rest of the text uses the same typeface in lowercase, with system monospace for order references, reward codes and the catering reference.',
      scale: [
        { role: 'Display XL', spec: '120px, line height 0.88, weight 800, width 75%, uppercase' },
        { role: 'Display L', spec: '68px, line height 0.88, section titles' },
        { role: 'Display M', spec: '44px, card and form titles' },
        { role: 'Display S', spec: '30px, item names' },
        { role: 'Condensed', spec: '22px, prices, labels and buttons' },
        { role: 'Body L', spec: '18px, line height 1.6, intro text' },
        { role: 'Body', spec: '16px, line height 1.5, default text' },
        { role: 'Small', spec: '14px, tips and metadata' },
        { role: 'Caption', spec: '13px, legal notes' },
      ],
    },
    designDetails: [
      {
        label: 'Layout and grid',
        items: [
          'Floating rounded black navigation bar at the top, with logo, chosen location, bag and Menu button',
          'Full-width red hero with scalloped bottom edge and illustration of the original location',
          'Locations page in two columns: search, filters and list on the left, illustrated map on the right',
          'Menu with chip filters, search and a two-column card grid',
          'Builder in two columns: burger illustration on the left, numbered steps on the right',
          'Multi-column black footer with newsletter, links and style guide',
        ],
      },
      {
        label: 'Shapes and surfaces',
        items: [
          'Squircle radii: 8px (xs), 12px (sm), 18px (md), 26px (lg), 40px (xl)',
          'Ink borders and sharp unblurred shadows (hard shadow 2px and 4px) for buttons and highlighted cards',
          'Pill chips and badges with solid or soft colours (new, spicy, vegetarian, bestseller)',
          'Light form fields on cream, with ink border and visible focus ring',
        ],
      },
      {
        label: 'Illustrations and photo style',
        items: [
          'Line illustrations with a burger mascot, scribbled clouds and the original location on the roof',
          'Product photos cut out on warm backgrounds: burgers, fries, shakes and tenders',
          'Thin line icons for location, bag, filters, tags and actions',
        ],
      },
      {
        label: 'Motion',
        items: [
          'Easing: soft out cubic-bezier(0.22, 1, 0.36, 1) and spring cubic-bezier(0.34, 1.56, 0.64, 1); durations 140, 260 and 560 ms',
          'Continuous marquee (38s linear), drifting clouds (9s), mascot bob (2.6s) and attention wiggle (2.8s)',
          'Bag counter with a 380ms spring; toast and dialogs with an entrance animation',
          'With prefers-reduced-motion the loops stop',
        ],
      },
    ],
    techStack: [
      { label: 'Frontend', items: ['React 19', 'Vite', 'React Router', 'Tailwind CSS v4', 'Bricolage Grotesque', 'SVG illustrations'] },
      { label: 'Backend / database', items: ['API endpoints /api/orders, /api/catering, /api/rewards/join and /api/newsletter (POST calls from the frontend)', 'State in localStorage (orders, bag, location, rewards profile)'] },
      { label: 'AI / API', items: ['No AI integration declared'] },
      { label: 'Auth / payments', items: ['No real authentication: demo rewards sign-up saved in the browser', 'Demo checkout: demo card or pay in store, no charge'] },
    ],
    deployment: {
      environment: 'Live site on a vercel.app subdomain',
      platform: 'Vercel',
      notes: [
        'Demo site: the footer states that there are no real orders or payments; the card is a demo card and no data is collected or sent.',
        'Orders, bag and rewards profile stay in the user browser (localStorage).',
        'Locations, prices, hours, reviews and phone numbers are example data.',
      ],
    },
    seoAndAccessibility: {
      seo: [
        'Current state: title "Stackd: burger a torre" and meta description in Italian, consistent with lang="it"; theme-color #d7141a',
        'Not present: Open Graph, canonical URL, JSON-LD structured data, robots.txt and sitemap.xml (requests return the app page instead of the file)',
        'To do when the prototype moves to a final domain: canonical, Open Graph, sitemap and structured data',
      ],
      accessibility: [
        'Project goals, not yet verified: contrast stated in the style guide (cream text on ketchup 4.9:1; ink on ketchup only for large titles)',
        'Focus-visible states documented in the style guide for buttons, fields, chips and cards',
        'Reduced motion respected with prefers-reduced-motion: loops stop',
        'ARIA labels and status messages for bag, forms, toast and dialogs',
      ],
    },
    coverImage: 'stackd',
    gallery: ['stackdLocations', 'stackdMenu', 'stackdBuild'],
    liveUrl: 'https://burger-delivery-eight.vercel.app/',
  },
  {
    slug: 'cramly',
    title: 'Cramly',
    tagline: 'AI study assistant: upload your notes and Cramly turns them into answers with citations, flashcards and practice quizzes.',
    status: 'Online',
    category: 'AI web app',
    year: '2026',
    summary:
      'Cramly is an AI study assistant. From the upload page you choose a file, such as PDF, DOC or PNG, and the app builds a study pack: a summary, key points, a spaced-repetition flashcard deck and a multiple-choice practice quiz with an explanation for each answer. In the chat you ask questions about the material and every answer cites the source page.',
    targetAudience:
      'University and high-school students preparing for an exam who want to turn slides, handouts and notes into a revision plan. As a prototype, it shows how a study tutor could work when it reads only the uploaded material and says when an answer is not in the sources.',
    problemAndApproach: {
      problem:
        'Rereading the same notes takes time and does not show what you already understand. Making flashcards and practice questions by hand is slow, and with many files it is hard to find the page a concept comes from.',
      approach:
        'Everything starts with one gesture: upload a file. Cramly replies with a ready study pack (summary, key points, flashcards, quiz) and you study from there. The app is laid out as a workspace: document library on the left, then Ask, Flashcards and Quiz for each file. The theme is dark with leaf-green accents, and the interface folds into a bottom navigation bar on small screens. A public style guide collects all tokens and components.',
    },
    keyFeatures: [
      'Public home page with hero, file type tabs (PNG, DOC, PDF), features, how it works, pricing, reviews, FAQ and newsletter',
      'Library with three example documents, search by name, subject filters and four stats: day streak, cards due, quiz average and files',
      'Ask page: chat about the document, suggested questions and a side panel with summary and key points',
      'Answers with the source next to the sentence, for example “Fonte: p. 3”',
      'Flashcards with “Due” / “All” filter, progress, shuffle and a rating of Again, Hard, Good, Easy with the next review (now, 1 day, a few days, a week+)',
      'Practice quiz with 5 multiple-choice questions and an explanation for each answer',
      'Demo upload: the browser sends only the file name and size and simulates the processing',
      'Free, Plus and Study group plans with monthly or yearly billing',
      'Public style guide with colours, typography, spacing, radii, shadows, motion, buttons, fields and feedback states',
    ],
    colorPalette: [
      { name: 'Night', hex: '#050906', role: 'Page background' },
      { name: 'Deep night', hex: '#07100A', role: 'Alternate band, app sidebar' },
      { name: 'Panel', hex: '#0C150F', role: 'Cards, dialogs' },
      { name: 'Raised panel', hex: '#111D15', role: 'Raised panel' },
      { name: 'High surface', hex: '#17251B', role: 'Highest surface' },
      { name: 'Main text', hex: '#EEF4EE', role: 'Main text' },
      { name: 'Soft text', hex: '#CFDBD1', role: 'Body text' },
      { name: 'Muted text', hex: '#9FB0A3', role: 'Secondary text' },
      { name: 'Faint text', hex: '#7F9184', role: 'Hints, placeholders' },
      { name: 'Leaf', hex: '#7EE068', role: 'Accent fill, focus ring' },
      { name: 'Light leaf', hex: '#8DEB77', role: 'Accent text' },
      { name: 'Deep leaf', hex: '#1F5A2A', role: 'Accent gradients' },
      { name: 'Glow', hex: '#2FC24C', role: 'Ambient light' },
      { name: 'Paper', hex: '#F5F7F3', role: 'Primary button' },
      { name: 'Ink', hex: '#08100A', role: 'Text on light fills' },
      { name: 'Amber', hex: '#F3C15A', role: 'Deadlines, streaks' },
      { name: 'Danger', hex: '#FF7A6B', role: 'Errors, destructive actions' },
    ],
    typography: {
      primary: 'Albert Sans',
      secondary: 'JetBrains Mono',
      note: 'Albert Sans everywhere, with light headings at tight tracking and a leaf gradient on highlighted words. JetBrains Mono for numbers in lists. Both loaded from Google Fonts.',
      scale: [
        { role: 'Display', spec: '84px, line height 0.98, tracking -6%, weight 400' },
        { role: 'H1', spec: '60px, line height 1.0, tracking -5%, weight 400' },
        { role: 'H2', spec: '46px, line height 1.02, tracking -4.5%, weight 400' },
        { role: 'H3', spec: '22px, tracking -3%, weight 500' },
        { role: 'Large body', spec: '17px, line height 1.6, weight 400' },
        { role: 'Body', spec: '15px, line height 1.6, weight 400' },
        { role: 'Small', spec: '13px, weight 400' },
        { role: 'Mono', spec: 'JetBrains Mono 13px' },
      ],
    },
    designDetails: [
      {
        label: 'Layout and grid',
        items: [
          'Centred 1240px container with 20px side padding on mobile and 32px from small screens up',
          'Public home page in sections: hero, features, how it works, numbers, reviews, pricing, FAQ, closing call to action and newsletter',
          'App in three zones: fixed sidebar on the left, content in the middle and document panel on the right in Ask',
          'On small screens the app sidebar becomes a bottom navigation with Library, Ask, Flashcards and Quiz',
        ],
      },
      {
        label: 'Shapes and surfaces',
        items: [
          'Radii: control 14px, card 22px, panel 32px, pill 999px',
          'Cards with soft shadow and thin border; solid panels with a thin border',
          '.glass: frosted green tint, used by the file stack, chat and quiz',
          'Dark fields with thin border and leaf-green focus ring; primary buttons in paper #F5F7F3 with ink text',
        ],
      },
      {
        label: 'Motion',
        items: [
          'Brand easing cubic-bezier(0.22, 1, 0.36, 1); durations 150ms (fast), 260ms (base) and 700ms (slow)',
          'rise 760ms for entry, pop 420ms for dialogs and toast, typing 1.2s for waiting dots',
          'float 9s ambient and glow 7s for the hero light',
          'With prefers-reduced-motion every animation turns off',
        ],
      },
      {
        label: 'Icons and illustrations',
        items: [
          'Thin line icons for files, cards, quiz, search, upload and navigation',
          'Main illustration: hooded robot with a black visor and green light on a green glow',
          'Stack of overlapping files (PNG, DOC, PDF) as the hero graphic',
        ],
      },
    ],
    techStack: [
      { label: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Albert Sans', 'JetBrains Mono'] },
      { label: 'Backend / database', items: ['API endpoints /api/upload and /api/subscribe (POST JSON)', 'Browser state with localStorage'] },
      { label: 'AI / API', items: ['No model called in the demo: chat answers come from a script'] },
      { label: 'Auth / payments', items: ['Login and signup pages present, library in Guest mode', 'No online payment in the demo'] },
    ],
    deployment: {
      environment: 'Online preview on a freebuff.site subdomain',
      platform: 'Cloudflare (edge)',
      notes: [
        'The prototype is a demo: the library starts with three example documents and the account is Guest.',
        'In the demo upload the browser keeps only the file name and size: no file is sent.',
        'Chat answers come from a script: no model is called.',
        'The newsletter sends the email to /api/subscribe; the upload calls /api/upload with name and size.',
      ],
    },
    seoAndAccessibility: {
      seo: [
        'Current state: title “Cramly: assistente di studio con IA” and meta description in Italian, consistent with lang="it"; theme-color #050906',
        'Not present: Open Graph, canonical URL, JSON-LD structured data and sitemap.xml; robots.txt returns the app page instead of the file',
        'To do when the prototype moves to a final domain: canonical, Open Graph, sitemap and structured data',
      ],
      accessibility: [
        'Goals documented in the style guide: leaf-green focus ring on buttons, fields and cards, and a focus-visible state for every variant',
        'ARIA roles and attributes for file tabs, button groups, progress bars, status messages and alerts',
        'Reduced motion respected with prefers-reduced-motion: every animation turns off',
        'Alt text for descriptive images, such as the hero robot',
      ],
    },
    coverImage: 'cramly',
    gallery: ['cramlyApp', 'cramlyChat', 'cramlyFlashcards', 'cramlyQuiz'],
    liveUrl: 'https://cramly-hfl1u7-preview.freebuff.site/',
  },
  {
    slug: 'raster',
    title: 'RASTER/27',
    tagline: 'Imaginary conference on pixels, typography, interfaces and systems: three days in Rotterdam, 10 speakers, 18 sessions and passes selling out.',
    status: 'Online',
    category: 'Event website',
    year: '2026',
    summary:
      'RASTER/27 is an imaginary conference website, created as a design study. It presents three days dedicated to resolution (how much detail a thing needs and who decides): graphics, typography, interfaces and the systems underneath, told by the people who build them. The site collects the programme by day and track, the speakers, the venue, the passes and a countdown.',
    targetAudience:
      'People who organise events, conferences and workshops and want a clear site for programme, speakers and tickets. As a prototype, it shows how an event website with thematic tracks, a capacity grid and code-generated badges could work.',
    problemAndApproach: {
      problem:
        'An event with several days, rooms and tracks risks scattering the programme: guests struggle to understand what happens when, where and how to take part, and organisers lack one place for speakers, venue and tickets.',
      approach:
        'The site follows the order of the participant’s questions: first what it is and when/where, then the thematic tracks, the day-by-day programme, the speakers and finally the passes. Each talk shows time, title, speaker and track. The graphics use a pastel palette (sodium #F3ACF0) on black, Inter Tight type and a 7×9 bitmap drawn in code; badges are generated by 40 lines of code.',
    },
    keyFeatures: [
      'Hero with the RASTER/27 title, venue (Dock Hall, Rotterdam) and dates 15–17 September 2027',
      'Four thematic tracks: Render, Interface, Craft and Systems, with session counts',
      'Programme by day (Wednesday Resolution, Thursday Palette, Friday Motion) with times and speakers',
      'Ten speakers with 32×32 pixel portraits in four colours and linked talks',
      'Passes section: 488 of 640 sold, with breakdown by pass type and availability',
      'Countdown to doors opening and interactive capacity grid',
      'Code-generated badges with selectable pixel patterns',
      'Quiet room, step-free venue and live subtitles',
    ],
    colorPalette: [
      { name: 'Sodium', hex: '#F3ACF0', role: 'Page background and accent' },
      { name: 'Ink', hex: '#0A0A0A', role: 'Text and dark surfaces' },
      { name: 'Paper', hex: '#FFFFFF', role: 'Light surfaces' },
      { name: 'Blue', hex: '#2370E8', role: 'Accent (grids and patterns)' },
      { name: 'Pink', hex: '#D873B3', role: 'Secondary accent' },
      { name: 'Green', hex: '#2BA676', role: 'Accent (patterns)' },
      { name: 'Lavender', hex: '#A98BF7', role: 'Accent (patterns)' },
      { name: 'Coral', hex: '#FF5A5A', role: 'Accent (patterns)' },
      { name: 'Mint', hex: '#22C98A', role: 'Accent (patterns)' },
    ],
    typography: {
      primary: 'Inter Tight',
      secondary: 'RASTER 7×9 (bitmap)',
      note: 'Inter Tight (Google Fonts, weights 400–700) for all text; the RASTER 7×9 bitmap is drawn as rectangles in code and used for pixel titles and badges. Portraits are AI-generated images reduced to 32×32 grids in four colours.',
      scale: [
        { role: 'Hero title', spec: 'Inter Tight Bold, 40–72px, tight tracking' },
        { role: 'Section titles', spec: 'Inter Tight SemiBold, 24–36px' },
        { role: 'Body', spec: 'Inter Tight Regular, 16–18px, line height 1.45' },
        { role: 'Labels', spec: 'Inter Tight Medium, 12–13px, uppercase' },
        { role: 'Pixel titles', spec: 'RASTER 7×9 bitmap, drawn in code' },
      ],
    },
    designDetails: [
      {
        label: 'Layout and grid',
        items: [
          'Responsive 4/8/12-column grid with growing gutter',
          'Fixed header with RASTER/27 logo and Menu button',
          'Sections: hero, numbers, tracks, programme, speakers, venue, passes',
          'Two-column track cards with pattern on top and text below',
        ],
      },
      {
        label: 'Shapes and surfaces',
        items: [
          'No rounding: sharp edges (border-radius: 0)',
          'Contrasting surfaces: sodium on black and black on sodium',
          'Repeated patterns (crosses, grids, tartan) as decorative elements',
        ],
      },
      {
        label: 'Motion',
        items: [
          'Smooth scroll with motion-on; reduced motion respected',
          'Badges with selectable pixel patterns',
          'Real-time countdown',
        ],
      },
      {
        label: 'Photo style',
        items: ['32×32 pixel portraits in four colours, AI-generated and reduced to a grid'],
      },
    ],
    techStack: [
      { label: 'Frontend', items: ['HTML', 'CSS', 'Vanilla JavaScript', 'Inter Tight', 'Canvas (badges)'] },
      { label: 'Backend / database', items: ['No backend: static site'] },
      { label: 'AI / API', items: ['AI-generated images for the speaker portraits'] },
      { label: 'Auth / payments', items: ['No authentication', 'No real payment: nothing can be bought on this site'] },
    ],
    deployment: {
      environment: 'Live site on a vercel.app subdomain',
      platform: 'Vercel',
      notes: [
        'RASTER/27 is an imaginary conference created as a design study.',
        'The organisation, venue, speakers and talks are invented.',
        'Nothing can be bought on this site.',
      ],
    },
    seoAndAccessibility: {
      seo: [
        'Current state: title “RASTER/27 — 15–17 settembre 2027, Rotterdam” and meta description implicit in the content',
        'Not present: Open Graph, canonical URL, JSON-LD structured data, robots.txt and sitemap.xml',
        'To do when the prototype moves to a final domain: canonical, Open Graph, sitemap and structured data',
      ],
      accessibility: [
        'Project goals, not yet verified: contrast between text and pastel background',
        'Keyboard navigation for menu, tracks, programmes and passes',
        'Reduced motion respected with prefers-reduced-motion',
      ],
    },
    coverImage: 'raster',
    gallery: ['raster', 'rasterProgram', 'rasterPass'],
    liveUrl: 'https://eventi-e-conferenze.vercel.app/#/',
  },
]