import { profile, socials } from './profile'

export interface NavItem {
  readonly path: string
  readonly label: string
}

export interface FooterLink {
  readonly label: string
  readonly to?: string
  readonly href?: string
  readonly external?: boolean
}

export type FeaturedLinkIcon = 'github' | 'linkedin' | 'telegram' | 'x' | 'email' | 'resume'

export interface FeaturedLink {
  readonly title: string
  readonly description: string
  readonly url: string
  readonly icon: FeaturedLinkIcon
  readonly external?: boolean
}

export const primaryNav: readonly NavItem[] = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/projects', label: 'Projects' },
  { path: '/blog', label: 'Blog' },
  { path: '/gear', label: 'Gear' },
  { path: '/contact', label: 'Contact' },
] as const

export const footerLinks: readonly FooterLink[] = [
  { label: 'Projects', to: '/projects' },
  { label: 'Blog', to: '/blog' },
  { label: 'Links', to: '/links' },
  { label: socials.github.label, href: socials.github.url, external: true },
  { label: socials.linkedin.label, href: socials.linkedin.url, external: true },
] as const

export const featuredLinks: readonly FeaturedLink[] = [
  {
    title: socials.github.label,
    description: 'Source code and side projects',
    url: socials.github.url,
    icon: 'github',
    external: true,
  },
  {
    title: socials.linkedin.label,
    description: 'Work history and profile',
    url: socials.linkedin.url,
    icon: 'linkedin',
    external: true,
  },
  {
    title: socials.telegram.label,
    description: socials.telegram.handle,
    url: socials.telegram.url,
    icon: 'telegram',
    external: true,
  },
  {
    title: socials.x.label,
    description: 'Short updates and links',
    url: socials.x.url,
    icon: 'x',
    external: true,
  },
  {
    title: 'Email',
    description: profile.email,
    url: `mailto:${profile.email}`,
    icon: 'email',
  },
  {
    title: 'Résumé (PDF)',
    description: 'Direct PDF download',
    url: profile.resumePath,
    icon: 'resume',
  },
] as const
