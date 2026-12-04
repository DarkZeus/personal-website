import { profile, socials } from './profile'

export interface WorkColumn {
  readonly title: string
  readonly items: readonly string[]
}

export interface ContactChannel {
  readonly label: string
  readonly value: string
  readonly href?: string
  readonly external?: boolean
}

export const contactChannels: readonly ContactChannel[] = [
  {
    label: socials.telegram.label,
    value: socials.telegram.handle,
    href: socials.telegram.url,
    external: true,
  },
  {
    label: socials.linkedin.label,
    value: socials.linkedin.handle,
    href: socials.linkedin.url,
    external: true,
  },
  {
    label: 'Location',
    value: profile.location,
  },
] as const

export const workColumns: readonly WorkColumn[] = [
  {
    title: 'What I do',
    items: [
      'Frontend and full-stack web apps in React, Vue, and TypeScript',
      'Performance profiling, bundle architecture, and framework migrations',
      'Design systems, E2E test suites, and technical code review',
    ],
  },
  {
    title: 'What I’m looking for',
    items: [
      'Full-time remote or hybrid engineering roles',
      'Product teams with high engineering standards and real ownership',
      'Hard frontend, performance, or architecture problems',
    ],
  },
] as const
