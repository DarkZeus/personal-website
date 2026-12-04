export interface CapabilityMetric {
  readonly label: string
  readonly value: string
}

export interface CapabilityItem {
  readonly title: string
  readonly description: string
  readonly tag: string
  readonly metrics: readonly CapabilityMetric[]
}

export const heroDrumItems = [
  'scalable web apps.',
  'React & Vue systems.',
  'fast user interfaces.',
  'browser-native tools.',
  'clean architecture.',
] as const

export const capabilities: readonly CapabilityItem[] = [
  {
    title: 'Frontend Engineering',
    description: 'Accessible, keyboard-friendly interfaces built in React, Vue, and TypeScript with clear component boundaries.',
    tag: 'ui · systems',
    metrics: [
      { label: 'primary frameworks', value: 'React, Vue 3, Nuxt, Next.js' },
      { label: 'state & routing', value: 'Pinia, Redux Toolkit, TanStack' },
      { label: 'testing', value: 'Playwright E2E, Jest' },
      { label: 'styling', value: 'Tailwind CSS, SCSS, Design Systems' },
    ],
  },
  {
    title: 'Performance Optimization',
    description: 'Cutting load times and frame drops through bundle chunking, rendering profiling, and leaner client-side data paths.',
    tag: 'perf · vitals',
    metrics: [
      { label: 'paybis widget fcp', value: '2.5× faster first paint' },
      { label: 'median connection', value: '25 ms latency' },
      { label: 'ci pipeline', value: '65% shorter runs' },
      { label: 'data viz rendering', value: '50% faster frame times' },
    ],
  },
  {
    title: 'Architecture & Modernization',
    description: 'Offline-first patterns, clean module seams, and low-risk migrations from legacy builds and frameworks.',
    tag: 'arch · scale',
    metrics: [
      { label: 'offline-first', value: 'IndexedDB sync & local cache' },
      { label: 'build tooling', value: 'Webpack → Vite (−60% build time)' },
      { label: 'compliance', value: 'MiCA, DORA & GDPR consent flows' },
      { label: 'edge & cloud', value: 'Cloudflare Workers, D1, R2, AWS' },
    ],
  },
] as const
