// English version of the site content (rough translation).
// Keep in sync with content.it.ts when adding new entries.

export const SITE = {
  name: 'MTR Design',
  fullName: 'Maria Teresa Rogani',
  role: 'Full-Stack Web Developer & Product Designer',
  email: 'info@mtrdesign.me',
  phoneDisplay: '379 360 3321',
  whatsapp: '393793603321',
  vat: '02136780430',
  location: 'Macerata, Marche, Italy',
  education: ['Diploma in Graphic Design', 'Degree in Visual Communication Techniques, Academy of Fine Arts of Macerata'],
}

export const WHATSAPP_URL = `https://wa.me/${SITE.whatsapp}`

export const PHOTOS = {
  monolith: { src: '/images/monolith.webp', alt: 'Exposed concrete house with a long dark window over a grey pebble courtyard' },
  cantilever: { src: '/images/cantilever.webp', alt: 'Cantilever concrete house at dusk, lit from inside' },
  courtyard: { src: '/images/courtyard.webp', alt: 'Concrete courtyard with a maple tree and a black reflecting basin' },
  pavilion: { src: '/images/pavilion.webp', alt: 'Pavilion with a thin roof on slender columns' },
  stair: { src: '/images/stair.webp', alt: 'Concrete staircase lit by a slit of light' },
  stack: { src: '/images/stack.webp', alt: 'Staggered concrete volumes with planted terraces' },
  timber: { src: '/images/timber.webp', alt: 'House with a gabled roof clad in dark wood' },
  gallery: { src: '/images/gallery.webp', alt: 'Bright, empty gallery with a bench' },
  lobby: { src: '/images/lobby.webp', alt: 'Lobby with a curved wall and a long travertine reception desk' },
  studio: { src: '/images/studio.webp', alt: 'Studio desk with drawings and samples near tall windows' },
  aboutBanner: { src: '/images/chi-sono-banner.webp', alt: 'Full-width MTR Design graphic collage banner: M. Teresa Rogani, skill, design and code for the web, selected works, stack, notes and GitHub' },
  dewlab: { src: '/images/dewlab.webp', alt: 'Dewlab skincare e-commerce home page' },
  dewlabShop: { src: '/images/dewlab-shop.webp', alt: 'Dewlab catalog with search, filters and product grid' },
  dewlabQuiz: { src: '/images/dewlab-quiz.webp', alt: 'Dewlab skin quiz with the first question and answers' },
  sage: { src: '/images/sage.webp', alt: 'Sage digital wedding invitation home page, with the names Soria and Antoine over a waterfall background' },
  sageVenues: { src: '/images/sage-venues.webp', alt: 'Sage ceremony and reception section with times, addresses and Mappa links' },
  sageStory: { src: '/images/sage-story.webp', alt: 'Sage "Our story" page, titled Come è iniziato tutto' },
  sageRsvp: { src: '/images/sage-rsvp.webp', alt: 'Sage RSVP form with name, email, attendance, number of guests and dietary needs' },
  stackd: { src: '/images/stackd.webp', alt: 'Stackd website home page with logo, illustrated location and Trova un locale button on ketchup red' },
  stackdLocations: { src: '/images/stackd-locations.webp', alt: 'Stackd Locations page with search, filters, location list and illustrated map' },
  stackdMenu: { src: '/images/stackd-menu.webp', alt: 'Stackd Menu page with chip filters, search and burger cards' },
  stackdBuild: { src: '/images/stackd-build.webp', alt: 'Stackd Crea un burger page with burger illustration and bun and protein choices' },
  cramly: { src: '/images/cramly-home.webp', alt: 'Cramly home page with the title Assistente di studio, the hooded robot and the Carica un file button' },
  cramlyApp: { src: '/images/cramly-app.webp', alt: 'Cramly library with stats, search, subject filters and three example documents' },
  cramlyChat: { src: '/images/cramly-chat.webp', alt: 'Cramly Ask page with the chat, suggested questions and the summary and key points panel' },
  cramlyFlashcards: { src: '/images/cramly-flashcards.webp', alt: 'Cramly Flashcards page with the question Cosa produce la mitosi and the rating buttons' },
  cramlyQuiz: { src: '/images/cramly-quiz.webp', alt: 'Cramly practice quiz page with the quiz Divisione cellulare: mitosi e meiosi' },
  raster: { src: '/images/raster.webp', alt: 'Home page of the RASTER/27 site, an imaginary conference on pixels, typography, interfaces and systems' },
  rasterProgram: { src: '/images/rasterProgram.webp', alt: 'Paths section of the RASTER/27 site with the four tracks Render, Interface, Craft and Systems' },
  rasterPass: { src: '/images/rasterPass.webp', alt: 'Passes and capacity section of the RASTER/27 site with 488 passes sold out of 640' },
  pixelforge: { src: '/images/pixelforge.png', alt: 'PixelForge home page, AI image converter' },
  workshop: { src: '/images/workshop.webp', alt: 'Cardboard and wood models on a work table' },
} as const

export type PhotoKey = keyof typeof PHOTOS

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/chi-sono', label: 'About' },
  { to: '/servizi', label: 'Services' },
  { to: '/demo', label: 'Demos' },
  { to: '/app', label: 'Apps' },
  { to: '/blog', label: 'Blog / News' },
] as const

export type Project = {
  slug: string
  index: string
  name: string
  category: string
  href?: string
  prototypeSlug?: string
  tone: 'signal' | 'flare' | 'ash'
  cover: PhotoKey
  gallery: PhotoKey[]
}

export const PROJECTS: Project[] = [
  { slug: 'dewlab', index: '01', name: 'Dewlab', category: 'E-commerce', tone: 'signal', cover: 'dewlab', gallery: ['dewlab', 'dewlabShop', 'dewlabQuiz'], href: 'https://dewlab-skincare-shop-l6ltq9.freebuff.site/', prototypeSlug: 'devlab' },
  { slug: 'sage', index: '02', name: 'Sage', category: 'Website', tone: 'flare', cover: 'sage', gallery: ['sageVenues', 'sageStory', 'sageRsvp'], href: 'https://mtrdesgn.lovable.app/', prototypeSlug: 'sage' },
  { slug: 'stackd', index: '03', name: 'Stackd', category: 'Online ordering', tone: 'ash', cover: 'stackd', gallery: ['stackdLocations', 'stackdMenu', 'stackdBuild'], href: 'https://burger-delivery-eight.vercel.app/', prototypeSlug: 'stackd' },
  { slug: 'cramly', index: '04', name: 'Cramly', category: 'AI web app', tone: 'signal', cover: 'cramly', gallery: ['cramlyApp', 'cramlyChat', 'cramlyFlashcards'], href: 'https://cramly-hfl1u7-preview.freebuff.site/', prototypeSlug: 'cramly' },
  { slug: 'raster', index: '05', name: 'RASTER/27', category: 'Event website', tone: 'ash', cover: 'raster', gallery: ['raster', 'rasterProgram', 'rasterPass'], href: 'https://eventi-e-conferenze.vercel.app/#/', prototypeSlug: 'raster' },
]

export const FEATURED = PROJECTS.map((p) => p.slug)

export const MARQUEE = [
  'Strategic consulting & UX/UI',
  'Landing pages',
  'Custom websites & web apps',
  'Managed website',
  'Visual identity & graphic design',
  'CMS management',
  'SEO & AI',
] as const

export const HOME = {
  eyebrow: 'Freelance ',
  title: ['The digital,', 'more human.'],
  role: SITE.role,
  intro:
    'I am M. Teresa Rogani, Full-Stack Web Developer & Product Designer. I help professionals and small businesses create curated, intuitive digital projects.',
  explore: 'About me',
  view: 'Tell me about your project',
  stats: [
    { value: 6, unit: '', label: 'Areas of expertise' },
    { value: 3, unit: '', label: 'Method pillars' },
    { value: 5, unit: '', label: 'Selected projects' },
  ],
  bigWord: ['MTR', 'design'],
  approach: {
    label: 'How I work',
    lead: 'A good project starts with the right questions.',
    rest: 'Strategy, design and technology work together. The result must make sense for your business and for the people you want to reach.',
    tags: [
      {
        label: 'People first',
        tone: 'signal' as const,
        body: 'I listen to goals and priorities before designing. The project starts from the people who will use it and from what your business really needs.',
      },
      {
        label: 'Beauty with a reason',
        tone: 'outline' as const,
        body: 'Every visual choice has a reason: typography, colours and space guide the eye and make the message clear.',
      },
      {
        label: 'Solutions that last',
        tone: 'ink' as const,
        body: 'I use solid tools and maintainable technologies, so the site stays fast, accessible and easy to update over time.',
      },
    ],
    cards: [
      { value: 6, unit: '', label: 'Areas of expertise' },
      { value: 3, unit: '', label: 'Method pillars' },
      { value: 5, unit: '', label: 'Selected projects' },
    ],
    rating: 'Macerata · Online anywhere',
    happy: 'Digital humanism',
    bigLabel: 'Areas of expertise',
    bigValue: 6,
  },
  perChi: {
    label: 'Who I work with',
    title: ['Every trade,', 'its showcase.'],
    body: 'Restaurants, shops, professional studios and small businesses: a well-made site helps people find the business, communicates its value and makes it credible.',
    businessTypes: ['Ice cream shop', 'Pizzeria', 'Shop', 'Workshop', 'Studio', 'Artisan', 'B&B', 'Restaurant', 'Bar', 'Professional', 'Small business', 'Other'],
    people: ['Just me', '2-5 people', '6-10 people', 'More than 10'],
    onlineStatus: ['No website', 'Website to improve', 'Website that no longer represents me', 'Just a refresh'],
    goals: ['Be found and tell my story better', 'Get quote requests', 'Start with a landing page', 'Refresh the visual identity', 'Sort out the technical side'],
  },
  faq: {
    title: ['A few answers,', 'before we start.'],
    link: 'All FAQs',
  },
  selected: { title: 'Selected projects', link: "Let's talk", demosLink: 'Discover the demos' },
  cta: {
    title: ['Have an idea in mind?', 'Let us make room for it, together.'],
    body: 'We start with a no-obligation chat: we focus on your needs and understand which path can work.',
    button: 'Request a consultation',
  },
}

export const STUDIO = {
  eyebrow: 'About & Method',
  title: ['I design the digital', 'with a human eye.'],
  intro: 'I believe in technology that brings people closer, simplifies and leaves room for people. That is why I combine visual sensitivity with design thinking.',
  bioTitle: 'M. Teresa',
  bio: [
    'Full-Stack Web Developer & Product Designer. I design and develop websites and web applications across all phases: interface, application logic, database, API/AI integrations and production deployment.',
    'I combine my visual base (information architecture, readability, WCAG accessibility) with front-end and back-end development, to deliver coherent, easy-to-maintain products ready to use. So there are no intermediate steps between design and code.',
  ],
  education: 'Trained to create, curious to innovate.',
  stack: 'UX/UI · HTML5 · CSS3 · JavaScript · TypeScript · React · Next.js · Tailwind CSS · WordPress · Node.js · Python · Supabase · SEO · JSON-LD · Git · Vercel',
  stats: [
    { value: 6, unit: '', label: 'Areas of expertise' },
    { value: 3, unit: '', label: 'Method pillars' },
    { value: 3, unit: '', label: 'Journey steps' },
    { value: 5, unit: '', label: 'Selected projects' },
  ],
  skillsTitle: ['Architecture, code and', 'visual care.'],
  skillsIntro: 'I do not separate aesthetics and engineering: I design interfaces, application logic, data and production deployment as one system.',
  skills: [
    { title: 'Design & Visual Direction', body: 'Interface systems, typographic hierarchy, UX/UI, prototypes and WCAG accessibility designed to hold real content, not just mockups.' },
    { title: 'Front-End & Applications', body: 'React, Next.js (App Router), TypeScript, Node.js, Tailwind CSS, data handling between browser and server, micro-interactions and mobile performance.' },
    { title: 'Back-End, Data & AI', body: 'REST APIs, relational databases (PostgreSQL / Supabase), authentication, payment/automation flows and LLM integrations with Python, security limits and fallback replies.' },
    { title: 'Technical SEO & Content Geography', body: 'Semantic structure, JSON-LD, sitemap, robots, llms.txt, metadata and copy designed for classic indexing and generative engines.' },
    { title: 'Deploy, Security & Continuity', body: 'Git/GitHub, CI/CD, Vercel, DNS/hosting, environment variables, backups, monitoring and ongoing maintenance.' },
    { title: 'CMS & WordPress (when needed)', body: 'Solutions you can manage yourself or on a subscription for those who need simple editing, without forcing a CMS where an app is needed: themes, plugins, roles, blog, updates and security.' },
  ],
  methodTitle: 'Technology has value when it improves the life of those who use it.',
  methodBody: 'I design accessible tools that respect people’s time and needs. A site must be understandable, work on mobile and help reach a goal.',
  method: [
    { title: 'Listen and direct', body: 'Goals, people and priorities before solutions.' },
    { title: 'Design and build', body: 'A clear, curated experience consistent with the identity.' },
    { title: 'Check and support', body: 'Testing on different screens and help with management.' },
  ],
  cta: {
    title: 'Every project starts with a conversation. Let us talk about your idea.',
    button: 'Contact me',
  },
}

export type Service = {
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
    title: 'Strategic consulting & UX/UI',
    label: 'Direction and design',
    price: 'from 150 EUR',
    description: 'Put ideas in order, define priorities, design intuitive and useful paths.',
    forWho: 'You have an idea or a site that no longer tells your value.',
    includes: ['Focus', 'Architecture and paths', 'Prototype and check'],
    outcome: 'Clear direction, site map, navigable prototype.',
  },
  {
    id: 'landing',
    index: '02',
    title: 'Landing page',
    label: 'Single page',
    price: 'from 500 EUR',
    description: 'A clear page focused on action to present a service and lead to contact.',
    forWho: 'You sell a specific service and want quote requests.',
    includes: ['One goal', 'Copy and structure', 'Contact form'],
    outcome: 'Landing page online, ready to collect requests.',
  },
  {
    id: 'siti',
    index: '03',
    title: 'Custom websites & web apps',
    label: 'Custom project',
    price: 'from 1,500 EUR',
    description: 'Responsive, fast, accessible sites and applications built on your identity.',
    forWho: 'You want a site built on your identity, not on a template.',
    includes: ['Custom design', 'Speed and accessibility', 'Content and details'],
    outcome: 'Website online + short training.',
  },
  {
    id: 'sito-gestito',
    index: '04',
    title: 'Managed website formula',
    label: 'WaaS · No technical worries',
    price: 'from 1,500 EUR + 59 EUR/month',
    description: 'Custom project plus ongoing management: hosting, domain, updates, backups, periodic edits, monitoring, single point of contact.',
    forWho: 'You prefer to focus on your work and leave the technical side to me.',
    includes: ['Technical side stays with me', 'Periodic edits', 'Monitoring and support'],
    outcome: 'Site always in order, with agreed activities and hours.',
  },
  {
    id: 'identita',
    index: '05',
    title: 'Visual identity & graphic design',
    label: 'Identity and communication',
    price: 'from 600 EUR',
    description: 'A coherent, recognisable visual language: identity, digital materials and tools.',
    forWho: 'You want to be recognisable on every medium, from business card to website.',
    includes: ['Signs and system', 'Materials', 'Digital application'],
    outcome: 'Small usage guide and ready files.',
  },
  {
    id: 'cms',
    index: '06',
    title: 'Management of existing sites and CMS accounts',
    label: 'Maintenance & management',
    price: 'from 79 EUR/month',
    description: 'Sites and shops already online on WordPress, Shopify, Wix, Squarespace and other CMS: updates, backups, security, small edits.',
    forWho: 'You already have a site or shop and want someone to keep it in order.',
    includes: ['Updates and security', 'Content and edits', 'Monitoring'],
    outcome: 'Site or shop always in order.',
  },
]

export const SERVICES_NOTE = {
  title: 'A truly custom formula.',
  body: 'Every business has different timing and needs. Goals, content and collaboration mode are defined together, with a clear path from the start.',
  conditions: 'Written quote before deciding, no hidden costs, payment in instalments possible.',
}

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
    title: 'Artificial intelligence and design: a collaboration, not a replacement.',
    category: 'Design & technology',
    date: '2026-12-06',
    minutes: 5,
    author: 'Maria Teresa Rogani',
    topics: ['Artificial intelligence', 'Web design', 'Graphic design'],
    photo: 'studio',
    excerpt: 'Artificial intelligence can help us explore and speed up. But an effective project still comes from listening, the right questions and conscious choices.',
    body: [
      'Artificial intelligence has entered the world of creativity too. For those who design sites and visual identities it is now a daily working companion. But it is a companion, in fact: if we stop delegating the meaning of the project to it, it helps us do better and faster.',
      'A help to explore, not a shortcut to decide. AI is useful to generate ideas, summarise information and open directions we would not have considered alone. But it does not know the people, the history and the values of a business. Its proposals are a starting point to verify, not a ready answer.',
      'Where a designer’s work comes in. The craft is still made of listening, direction, care for detail and verification. AI can suggest a hierarchy or a text, but the choice of what to say and how to say it comes from the right questions and from dialogue with those who live that project. Responsibility stays human.',
      'A synergy of tools and sensitivity. The most useful relationship is a dialogue: AI explores, the person selects and corrects. Critical judgement is needed to recognise what works, remove the superfluous and keep coherence with the project identity.',
      'The best technology is the one that leaves room for people. Using tools with intention means spending less time on repetitive tasks and more time listening and relating. The result is a more human project, not a more automatic one.',
    ],
  },
]

export const BLOG = {
  eyebrow: 'Blog & News',
  title: ['Ideas, notes and', 'news.'],
  intro: 'A space to talk about design, digital experiences and projects built around people.',
}

export type FaqItem = { q: string; a: string }
export type FaqGroup = { title: string; items: FaqItem[] }

export const FAQ_GROUPS: FaqGroup[] = [
  {
    title: 'Services & formulas',
    items: [
      {
        q: 'Who are the services for?',
        a: 'For professionals, small businesses and local realities: ice cream shops, pizzerias, shops, workshops, studios, artisans and B&Bs. In general, for anyone who wants a clear, curated online presence, or wants to put a site that no longer tells their value back in order.',
      },
      {
        q: 'What services do you offer?',
        a: 'Strategic consulting & UX/UI, landing pages, custom websites & web apps, Managed website formula, visual identity & graphic design and management of existing sites and CMS accounts.',
      },
      {
        q: 'What is the difference between Managed website and code delivery?',
        a: 'With the Managed website formula the technical side stays with me: hosting, domain, updates, backups, periodic edits and monitoring. With code delivery you get a GitHub repository, deploy and accounts in your name, with documentation and short training. The site is yours and no longer depends on me to stay online.',
      },
    ],
  },
  {
    title: 'Prices & timing',
    items: [
      {
        q: 'How much does it cost and how long does it take?',
        a: 'We start from 150 EUR for strategic consulting & UX/UI, from 500 EUR for a landing page, from 600 EUR for visual identity, from 1,500 EUR for a custom site or the Managed website formula (from 1,500 EUR + 59 EUR/month) and from 79 EUR/month for management of existing sites and CMS accounts. A landing page takes a few days; an articulated site or web app up to a couple of months. Final timing and costs are defined in the written quote.',
      },
      {
        q: 'What does the starting price include?',
        a: 'Each service starts from a starting price and includes what you find listed in the service entry: the planned activities and results, defined together. Before deciding you receive a written quote, with no hidden costs.',
      },
      {
        q: 'Can I pay in instalments?',
        a: 'Yes, payment in instalments is possible. The terms are defined together in the quote.',
      },
      {
        q: 'I have a budget of about 500 EUR: what can I do?',
        a: 'With a budget of about 500 EUR you can start from strategic consulting & UX/UI (from 150 EUR) to focus priorities and direction, or from a landing page (from 500 EUR) if you have a specific service to present and want quote requests.',
      },
      {
        q: 'How long does a project take?',
        a: 'It depends on the project type: a landing page takes a few days, while an articulated site or web app can take up to a couple of months. Timing and final costs are always defined in the written quote.',
      },
    ],
  },
  {
    title: 'Method & collaboration',
    items: [
      {
        q: 'How does a collaboration start?',
        a: 'With a first no-obligation chat, via form, WhatsApp or phone. We focus on your needs and understand which path can work; then the written quote arrives.',
      },
      {
        q: 'Do you also work with clients outside Macerata?',
        a: 'Yes. I am in Macerata, Marche, and follow projects online all over Italy. Online meetings are available anywhere.',
      },
    ],
  },
  {
    title: 'Technology & AI',
    items: [
      {
        q: 'How do you use artificial intelligence in your projects?',
        a: 'AI helps me explore ideas, synthesise information and open directions. The project, however, comes from listening, the right questions and conscious choices: AI proposals are always verified and responsibility stays human.',
      },
    ],
  },
]

export const FAQ_PAGE = {
  eyebrow: 'FAQ',
  title: ['A few answers,', 'before we start.'],
  intro: 'If you have a specific need, we can talk about it during a first no-obligation chat.',
  contactLink: 'Go to contacts',
  topicsLabel: 'Topics',
  listLabel: 'Frequently asked questions',
  metaDescription: 'Answers about services, prices, timing, method and artificial intelligence by MTR Design.',
}

export const CONTACT = {
  eyebrow: "Let's talk / Contacts",
  title: ['The next project', 'could start here.'],
  intro: 'Have an idea, a question or want to understand where to start? Tell me: every good project begins with a conversation.',
  chatTitle: 'A first chat, no obligation.',
  chatBody: 'Let us get to know each other and focus on what you need. I will help you identify the next steps, with clarity and without rush.',
  office: 'Macerata, Marche — online meetings available anywhere.',
  projectTypes: ['Strategic consulting & UX/UI', 'Website or web app', 'Managed website', 'Custom coded site', 'Visual identity & graphic design', 'Not sure yet, let us talk'],
  formNote: 'WhatsApp opens with the message already ready; check it and press Send. The site does not send data.',
  formButton: 'Continue on WhatsApp',
  whatsappButton: 'Write to me on WhatsApp',
}

export const COOKIE = {
  eyebrow: 'Cookie policy',
  title: ['Cookie', 'policy.'],
}

export const PRIVACY = {
  eyebrow: 'Privacy policy',
  title: ['Privacy', 'policy.'],
}

export const FOOTER = {
  pitch: 'Web and graphic design from Macerata, with projects followed online all over Italy.',
  invite: {
    title: 'Have a project in mind? Let us focus on it, together.',
    primary: 'Tell me your idea',
    secondary: 'Or write to me on WhatsApp',
  },
  exploreTitle: 'Explore',
  explore: [
    { to: '/', label: 'Home' },
    { to: '/chi-sono', label: 'About' },
    { to: '/servizi', label: 'Services' },
    { to: '/sito-in-codice', label: 'Coded site' },
    { to: '/demo', label: 'Demos' },
    { to: '/app', label: 'Apps' },
    { to: '/blog', label: 'Blog & News' },
    { to: '/faq', label: 'FAQ' },
  ],
  contactTitle: 'Contacts',
  legal: [
    { to: '/privacy-policy', label: 'Privacy' },
    { to: '/cookie-policy', label: 'Cookie' },
  ],
  cookieButton: 'Cookie preferences',
}

export const LEGAL = {
  updated: 'Last updated: 6 December 2026',
  privacy: [
    {
      heading: 'Data controller',
      paragraphs: [
        'The data controller is Maria Teresa Rogani, MTR Design, VAT 02136780430, Macerata (Marche). For any request you can write to info@mtrdesign.me.',
      ],
    },
    {
      heading: 'Data and contact form',
      paragraphs: [
        'The site contact form does not send data: it prepares a message and opens WhatsApp with the text already ready. The data entered in the form stays in your browser and is not transmitted by the site.',
        'When you choose to send the message via WhatsApp, WhatsApp’s privacy policy applies. The data I receive (name, email, project type, message text) is used only to reply to your request.',
      ],
    },
    {
      heading: 'Article sharing buttons',
      paragraphs: [
        'The WhatsApp, LinkedIn and Facebook sharing buttons open only if you select them. No data is sent to these services before your choice.',
      ],
    },
    {
      heading: 'Preferences and consent',
      paragraphs: [
        'Preferences saved in the browser (for example cookie choices) stay in your device’s localStorage and you can delete them at any time from browser settings or from the "Cookie preferences" button.',
        'Third-party resources are loaded only with prior consent. The site does not use analytics, pixels or proprietary tracking cookies.',
      ],
    },
    {
      heading: 'Data subject rights',
      paragraphs: [
        'You can request access, rectification, deletion, limitation or portability of your data, and object to their processing, by writing to info@mtrdesign.me. You also have the right to lodge a complaint with the data protection authority.',
      ],
    },
    {
      heading: 'Updates',
      paragraphs: [
        'This notice may be updated to reflect changes to the site or to the law. The date of the last update is shown at the top of the page.',
      ],
    },
  ],
  cookie: [
    {
      heading: 'No tracking',
      paragraphs: [
        'The site does not use analytics, pixels or proprietary tracking cookies. It does not collect browsing data for profiling or advertising.',
      ],
    },
    {
      heading: 'Preferences saved in the browser',
      paragraphs: [
        'Preferences (for example the cookie choice) are saved in your device’s localStorage. They stay in your browser and you can delete them from browser settings or from the "Cookie preferences" button.',
      ],
    },
    {
      heading: 'Preferences and consent',
      paragraphs: [
        'Third-party resources are loaded only with prior consent. The site does not use analytics, pixels or proprietary tracking cookies.',
      ],
    },
    {
      heading: 'External content',
      paragraphs: [
        'Third-party resources, such as article sharing services, are loaded only with prior consent and only after you choose to use them. Sharing buttons open only if you select them.',
      ],
    },
    {
      heading: 'How to manage preferences',
      paragraphs: [
        'You can change your preferences at any time from the "Cookie preferences" button in the footer and in the cookie policy. From there you can accept all services or keep only the necessary ones.',
      ],
    },
    {
      heading: 'Updates',
      paragraphs: [
        'This cookie policy may be updated to reflect changes to the site or to the law. The date of the last update is shown at the top of the page.',
      ],
    },
  ],
}

export const NOT_FOUND = {
  eyebrow: 'Error 404',
  title: ['No project', 'on this page'],
  body: 'The page you were looking for does not exist or has been moved. Go back to the start or take a look at the services.',
  home: 'Back to home',
  link: 'See the services',
}