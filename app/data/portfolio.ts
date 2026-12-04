export interface ActionLink {
  readonly label: string
  readonly href?: string
  readonly to?: string
  readonly download?: boolean
}

export interface WorkPreview {
  readonly src: string
  readonly alt: string
  readonly width: number
  readonly height: number
}

export interface WorkRecord {
  readonly id: string
  readonly name: string
  readonly tagline: string
  readonly status: 'Live' | 'Open source'
  readonly summary: string
  readonly preview: WorkPreview
  readonly links: readonly ActionLink[]
}

export interface ExperienceRecord {
  readonly id: string
  readonly company: string
  readonly field?: string
  readonly role: string
  readonly period: string
  readonly startDate?: string
  readonly durationFallback?: string
  readonly compact?: boolean
  readonly summary?: string
  readonly achievements: readonly string[]
  readonly stack?: readonly string[]
  readonly note?: string
}

export interface EducationRecord {
  readonly degree: string
  readonly institution: string
  readonly period: string
}

export interface LanguageRecord {
  readonly language: string
  readonly proficiency: string
}

export interface BlogPostSummary {
  readonly path: string
  readonly title: string
  readonly description: string
  readonly date: string | Date
  readonly category: string
}

export const workRecords: readonly WorkRecord[] = [
  {
    id: 'yata',
    name: 'Yata',
    tagline: 'Privacy-first translation workspace',
    status: 'Live',
    summary:
      'Keyboard-first translator that runs online or offline in the browser, with inline word alternatives. Stores no translation history.',
    preview: {
      src: '/images/yata-workspace-light.png',
      alt: 'Yata translation workspace interface',
      width: 2560,
      height: 1320,
    },
    links: [
      { label: 'Open app', href: 'https://yata.to/' },
      {
        label: 'Read Blog Post',
        to: '/blog/building-yata-a-translation-app-in-a-couple-of-evenings',
      },
    ],
  },
  {
    id: 'yaffw',
    name: 'YAFFW',
    tagline: 'Browser-native media editor',
    status: 'Open source',
    summary:
      'Local-first video and multitrack audio editor running entirely in the browser with WebCodecs, Mediabunny, and WebGPU/WebGL2 frame scrubbing. Features Cut and Audio mixing workspaces with zero server uploads.',
    preview: {
      src: '/images/yaffw-workbench-light.jpg',
      alt: 'YAFFW browser-native media editor workbench',
      width: 1600,
      height: 900,
    },
    links: [
      { label: 'Open landing', href: 'https://yaffw-landing.serhii-resnyanskyi.workers.dev/' },
      { label: 'Open app', href: 'https://yaffw.serhii-resnyanskyi.workers.dev/' },
      { label: 'Source on GitHub', href: 'https://github.com/DarkZeus/yaffw' },
    ],
  },
] as const

export const experienceRecords: readonly ExperienceRecord[] = [
  {
    id: 'paybis',
    company: 'Paybis',
    field: 'Fintech, Crypto',
    role: 'Strong Middle Frontend Developer',
    period: '2025 — Now',
    startDate: '2025-09-01',
    achievements: [
      'Frontend Owner for the Cross-product Terms and Consent Framework across the Paybis website and Paybis Widget, supporting MiCA authorisation and DORA/GDPR readiness.',
      'Reworked Paybis Widget architecture, bundle-chunking, and tooling: 25 ms median connection latency, 2.5× faster FCP, and 65% shorter frontend CI runs.',
      'Researched and built a minimal-click, redirect-free Apple Pay proof of concept informing cross-product payment architecture.',
      'Introduced Playwright end-to-end testing for the Paybis Widget, from evaluation and suite design through CI/CD integration.',
    ],
    stack: ['Vue 3', 'Pinia', 'Vue Router', 'Vuex', 'Nuxt', 'SCSS', 'Tailwind CSS', 'Playwright'],
  },
  {
    id: 'leverx',
    company: 'LeverX, Kyiv',
    field: 'Outsource, Outstaff',
    role: 'Middle Software Engineer (Web & Mobile)',
    period: '2021 — 2024',
    durationFallback: '3 years, 2 months',
    achievements: [
      'Cut rendering time by 50% on heavy data-visualization components alongside design and product.',
      'Built an offline-first IndexedDB proof of concept keeping core workflows running during network outages.',
      'Standardized core table architecture to remove rendering bottlenecks and share patterns across product areas.',
      'Migrated builds from Webpack to Vite (−60% build time) and upgraded production codebases from Vue 2 to Vue 3.',
    ],
    stack: [
      'React',
      'Redux',
      'TypeScript',
      'Vue 2/3',
      'Pinia',
      'Nuxt 3',
      'SCSS',
      'Material UI',
      'GitHub Actions',
      'AWS',
    ],
    note: 'Client projects completed under confidentiality agreements.',
  },
  {
    id: 'chernihivoblenergo',
    company: 'PJSC Chernihivoblenergo',
    field: 'Energy, Utilities',
    role: 'Software Engineer',
    period: '2018 — 2021',
    durationFallback: '2 years, 9 months',
    compact: true,
    summary:
      'Built an internal web platform for HR management, asset inventory, and service coordination in Laravel, Vue 2, PostgreSQL, and MySQL.',
    achievements: [],
  },
  {
    id: 'freelance',
    company: 'Freelance',
    role: 'Web Developer',
    period: '2017 — 2018',
    durationFallback: '1 year, 8 months',
    compact: true,
    summary:
      'Built responsive frontends for client websites in HTML, CSS, JavaScript, and Vue 2 with a focus on usability and clean markup.',
    achievements: [],
  },
] as const

export const educationRecord: EducationRecord = {
  degree: 'Bachelor’s Degree in Mathematical Modeling and Cybersecurity',
  institution: 'Chernihiv Polytechnic National University',
  period: '2017 — 2021',
}

export const languageRecords: readonly LanguageRecord[] = [
  { language: 'Ukrainian', proficiency: 'Native' },
  { language: 'English', proficiency: 'Upper-Intermediate' },
  { language: 'Polish', proficiency: 'Basic' },
] as const
