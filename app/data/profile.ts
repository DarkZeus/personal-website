export interface SocialProfile {
  readonly label: string
  readonly handle: string
  readonly url: string
}

export const profile = {
  name: 'Serhii Resnianskyi',
  shortMark: 'SR',
  role: 'Software Engineer',
  email: 'serhii.resnyanskyi@gmail.com',
  location: 'Chernihiv, Ukraine',
  timezone: 'Europe/Kyiv',
  resumePath: '/serhii-resnianskyi-cv.pdf',
  availabilityLabel: 'Available for work',
  siteUrl: 'https://fuad.work',
  ogImage: 'https://fuad.work/images/og-image.png',
} as const

export const socials = {
  github: {
    label: 'GitHub',
    handle: 'DarkZeus',
    url: 'https://github.com/DarkZeus',
  },
  linkedin: {
    label: 'LinkedIn',
    handle: 'Serhii Resnianskyi',
    url: 'https://www.linkedin.com/in/serhii-resnianskyi/',
  },
  telegram: {
    label: 'Telegram',
    handle: '@fuad_first',
    url: 'https://t.me/fuad_first',
  },
  x: {
    label: 'Twitter / X',
    handle: '@first_fuad',
    url: 'https://twitter.com/first_fuad',
  },
} as const satisfies Record<string, SocialProfile>
