import { useDuration } from '~/composables/useDuration'

export interface WorkRole {
  readonly id: string
  readonly title: string
  readonly company: string
  readonly years: string
  readonly startDate: string
  readonly endDate?: string | null
  readonly duration: string
  readonly description: string
  readonly achievements: readonly string[]
  readonly technologies: readonly string[]
  readonly note: string
}

export interface SkillGroup {
  readonly title: string
  readonly skills: readonly string[]
}

export interface EducationEntry {
  readonly degree: string
  readonly institution: string
  readonly years: string
}

export interface CourseEntry {
  readonly title: string
  readonly author: string
  readonly date: string
  readonly certificateUrl: string
}

export function getWorkExperience(): readonly WorkRole[] {
  return [
    {
      id: 'paybis',
      title: 'Middle Frontend Developer',
      company: 'Paybis',
      years: '2025 — Now',
      startDate: '2025-09-01',
      endDate: null,
      duration: useDuration('2025-09-01'),
      description: '',
      achievements: [
        'Owned frontend delivery of a Cross-product Terms and Consent Framework across the Paybis website and Paybis Widget, supporting MiCA authorisation and DORA/GDPR readiness.',
        'Reworked Paybis Widget architecture, bundle-chunking, and tooling: 25 ms median connection latency, 2.5× faster FCP, and 65% shorter frontend CI runs.',
        'Researched and built a minimal-click, redirect-free Apple Pay proof of concept that now informs cross-product payment architecture.',
        'Introduced Playwright end-to-end testing for the Paybis Widget, from technical evaluation and test-suite design through CI/CD integration.',
      ],
      technologies: ['Vue 3', 'Pinia', 'Vue Router', 'Vuex', 'Nuxt', 'SCSS', 'Tailwind CSS', 'Playwright'],
      note: '',
    },
    {
      id: 'leverx',
      title: 'Middle Software Engineer (Web & Mobile)',
      company: 'LeverX, Kyiv',
      years: '2021 — 2024',
      startDate: '2021-10-01',
      endDate: '2024-12-01',
      duration: 'Oct 2021 — Dec 2024 (3 years, 2 months)',
      description: '',
      achievements: [
        'Built an offline-first IndexedDB proof of concept that kept core workflows running during network outages and shaped long-term client architecture.',
        'Cut rendering time by 50% on heavy data-visualization components alongside design and product.',
        'Standardized core table architecture to remove rendering bottlenecks and share patterns across product areas.',
        'Migrated builds from Webpack to Vite (−60% build time) and upgraded production codebases from Vue 2 to Vue 3.',
        'Implemented client-side filtering and pagination over locally cached datasets.',
      ],
      technologies: ['React', 'Redux', 'SCSS', 'Material UI', 'Vue 2', 'Vuex', 'Vue 3', 'TypeScript', 'Pinia', 'Nuxt 3', 'REST APIs', 'CI/CD', 'GitHub Actions', 'AWS', 'Azure DevOps'],
      note: 'Client projects completed under confidentiality agreements.',
    },
    {
      id: 'chernihivoblenergo',
      title: 'Software Engineer',
      company: 'PJSC Chernihivoblenergo',
      years: '2018 — 2021',
      startDate: '2018-12-01',
      endDate: '2021-09-01',
      duration: 'Dec 2018 — Sep 2021 (2 years, 9 months)',
      description: 'Built an internal web platform for HR management, asset inventory, and service coordination at a regional electrical distribution company.',
      achievements: [],
      technologies: ['Laravel', 'Vue 2', 'PostgreSQL', 'MySQL'],
      note: '',
    },
    {
      id: 'freelance',
      title: 'Web Developer',
      company: 'Freelance',
      years: '2017 — 2018',
      startDate: '2017-01-01',
      endDate: '2018-08-31',
      duration: 'Jan 2017 — Aug 2018 (1 year, 8 months)',
      description: 'Built responsive frontends for client websites with a focus on usability and clean markup.',
      achievements: [],
      technologies: ['HTML / CSS', 'JavaScript', 'jQuery', 'Vue 2'],
      note: '',
    },
  ]
}

export const workExperience: readonly WorkRole[] = getWorkExperience()

export const skillGroups: readonly SkillGroup[] = [
  {
    title: 'Frontend',
    skills: ['TypeScript', 'JavaScript (ES6+)', 'React', 'Vue 2/3', 'Nuxt', 'Next.js', 'TanStack Start / Query / Router', 'Pinia', 'Redux Toolkit', 'Zustand', 'Tailwind CSS', 'SCSS', 'Shadcn/UI', 'Material UI'],
  },
  {
    title: 'Backend & data',
    skills: ['Node.js', 'Bun', 'Hono', 'Express', 'NestJS', 'PHP / Laravel', 'Python', 'FastAPI', 'PostgreSQL', 'MySQL', 'SQLite', 'IndexedDB', 'Redis'],
  },
  {
    title: 'Infrastructure',
    skills: ['Cloudflare Workers / D1 / R2 / KV', 'AWS EC2 / S3', 'Docker', 'Nginx', 'Linux', 'Vercel', 'Netlify', 'GitHub Actions'],
  },
  {
    title: 'Testing & tools',
    skills: ['Playwright', 'Vite', 'Webpack', 'Jest', 'Figma', 'JetBrains IDEs', 'Postman', 'TablePlus'],
  },
  {
    title: 'AI workflows',
    skills: ['Claude', 'ChatGPT', 'Ollama', 'OpenRouter', 'AI-assisted engineering workflows'],
  },
] as const

export const education: EducationEntry = {
  degree: 'Bachelor’s Degree in Mathematical Modeling and Cybersecurity',
  institution: 'Chernihiv Polytechnic National University',
  years: '2017–2021',
}

export const recentCourses: readonly CourseEntry[] = [
  {
    title: 'Bare Metal JavaScript: The JavaScript Virtual Machine',
    author: 'Miško Hevery, Frontend Masters',
    date: 'Aug 2025',
    certificateUrl: 'https://static.frontendmasters.com/ud/c/bae1a70cbd/svRMuXHpHA/javascript-cpu-vm.pdf',
  },
  {
    title: 'The Last Algorithms Course You’ll Need',
    author: 'Michael Paulson, Frontend Masters',
    date: 'Aug 2025',
    certificateUrl: 'https://static.frontendmasters.com/ud/c/bae1a70cbd/aPVwjxMZsP/algorithms.pdf',
  },
  {
    title: 'Animations on the Web',
    author: 'Emil Kowalski',
    date: 'Feb 2025',
    certificateUrl: 'https://animations.dev/certificate/c1c416ee-96cf-4e70-9269-78e3b4404e68',
  },
] as const
