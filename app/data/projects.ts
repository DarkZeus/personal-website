export interface ProjectAction {
  readonly label: string
  readonly href?: string
  readonly to?: string
}

export interface ProjectEntry {
  readonly id: string
  readonly title: string
  readonly homeTitle: string
  readonly homeSummary: string
  readonly description: string
  readonly status: string
  readonly homeStack: string
  readonly tags: readonly string[]
  readonly link: string
  readonly homeLink: string
  readonly homeSecondaryTo: string
  readonly homeSecondaryLabel: string
  readonly actions: readonly ProjectAction[]
  readonly image: string
  readonly imageDark?: string
  readonly imageAlt: string
  readonly imagePosition?: 'object-top' | 'object-center'
}

export interface SystemProjectEntry {
  readonly title: string
  readonly description: string
  readonly tags: readonly string[]
  readonly caseStudyTo: string
  readonly caseStudyLabel: string
}

export const featuredProjects: readonly ProjectEntry[] = [
  {
    id: 'yata',
    title: 'Yata — Focused Translation Workspace',
    homeTitle: 'Yata.',
    homeSummary: 'Privacy-first translation workspace with streaming cloud & on-device offline engines and inline alternatives.',
    description: 'Privacy-first translation app with streaming live translation, context-aware inline word and phrase alternatives, optional on-device offline mode via Chrome Built-in AI, and deliberate support for Hutsul Ukrainian and Surzhyk—retaining no history.',
    status: 'Live',
    homeStack: 'Svelte 5 · SvelteKit · Cloudflare',
    tags: ['Svelte 5', 'SvelteKit', 'Cloudflare Workers', 'Chrome Built-in AI', 'TypeScript'],
    link: 'https://yata.to/',
    homeLink: 'https://yata.to/',
    homeSecondaryTo: '/blog/building-yata-a-translation-app-in-a-couple-of-evenings',
    homeSecondaryLabel: 'Case study',
    actions: [
      { label: 'Open app', href: 'https://yata.to/' },
      { label: 'Read case study', to: '/blog/building-yata-a-translation-app-in-a-couple-of-evenings' },
    ],
    image: '/images/yata-workspace-light.png',
    imageDark: '/images/yata-workspace-dark.png',
    imageAlt: 'Yata translation workspace showing Cloud and On-device engine switcher, English to Ukrainian translation, and inline word alternatives popover',
    imagePosition: 'object-top',
  },
  {
    id: 'yaffw',
    title: 'YAFFW — Browser-Native Media Editor',
    homeTitle: 'YAFFW.',
    homeSummary: 'Local-first browser media editor for video cutting, multi-clip sequences, and multitrack audio mixing.',
    description: 'Local-first video and multitrack audio editor running entirely in the browser with WebCodecs, Mediabunny, and WebGPU/WebGL2 frame scrubbing. Features Cut, multi-clip Edit, and Audio mixing workspaces with zero server uploads.',
    status: 'Open source',
    homeStack: 'React 19 · WebCodecs · WebGPU',
    tags: ['React 19', 'TypeScript', 'WebCodecs', 'Mediabunny', 'WebGPU'],
    link: 'https://yaffw-landing.serhii-resnyanskyi.workers.dev/',
    homeLink: 'https://yaffw-landing.serhii-resnyanskyi.workers.dev/',
    homeSecondaryTo: '/projects',
    homeSecondaryLabel: 'All projects',
    actions: [
      { label: 'Open landing', href: 'https://yaffw-landing.serhii-resnyanskyi.workers.dev/' },
      { label: 'Open app', href: 'https://yaffw.serhii-resnyanskyi.workers.dev/' },
      { label: 'Source on GitHub', href: 'https://github.com/DarkZeus/yaffw' },
    ],
    image: '/images/yaffw-workbench-light.jpg',
    imageDark: '/images/yaffw-workbench-dark.jpg',
    imageAlt: 'YAFFW browser-native media editor showing video preview, audio waveform timeline, and export panel',
  },
]

export const systemProject: SystemProjectEntry = {
  title: 'Multi-Site Career Page Monitor',
  description: 'Typed Bun/TypeScript monitor running under systemd with site-specific adapters (Vue bundles, Teamtailor HTML, inline window data), local snapshots, fixture tests, and Telegram alerts.',
  tags: ['TypeScript', 'Bun', 'systemd', 'Telegram API'],
  caseStudyTo: '/blog/career-page-monitor-case-study',
  caseStudyLabel: 'Read case study',
}
