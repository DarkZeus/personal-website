import tailwindcss from '@tailwindcss/vite'
import { defineNuxtConfig } from 'nuxt/config'
import typegpu from 'unplugin-typegpu/vite'

import { getExperienceYearsLabel } from './utils/experience'

const experienceYears = getExperienceYearsLabel()
const defaultDescription = `Serhii Resnianskyi — software engineer (${experienceYears}) building fast web interfaces, frontend architecture, and full-stack tools in React, Vue, and TypeScript.`

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  appConfig: {
    experienceYears,
  },

  components: [
    { path: '~/components/content', global: true, pathPrefix: false },
    { path: '~/components', ignore: ['business-card/**', 'content/**'], pathPrefix: false },
  ],

  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  modules: ['@nuxt/content', '@nuxt/image', '@nuxtjs/seo'],

  experimental: {
    viewTransition: true,
    crossOriginPrefetch: true,
    payloadExtraction: true,
    renderJsonPayloads: true,
    asyncContext: true,
  },

  vite: {
    plugins: [typegpu(), tailwindcss()],
    $client: {
      build: {
        rolldownOptions: {
          output: {
            minify: {
              compress: {
                dropConsole: true,
                dropDebugger: true,
              },
            },
          },
        },
      },
    },
  },

  nitro: {
    minify: true,
    prerender: {
      crawlLinks: true,
    },
  },

  content: {
    build: {
      markdown: {
        highlight: {
          theme: 'github-light',
        },
      },
    },
  },

  sitemap: {
    zeroRuntime: true,
  },

  ogImage: {
    enabled: false,
  },

  schemaOrg: {
    enabled: false,
  },

  linkChecker: {
    enabled: false,
  },

  skewProtection: {
    enabled: false,
  },

  aiReady: {
    enabled: false,
  },

  app: {
    head: {
      title: 'Serhii Resnianskyi — Software Engineer',
      titleTemplate: '%s',
      htmlAttrs: {
        lang: 'en',
      },
      meta: [
        { name: 'description', content: defaultDescription },
        {
          name: 'keywords',
          content: 'software engineer, web development, full-stack developer, Serhii Resnianskyi',
        },
        { name: 'author', content: 'Serhii Resnianskyi' },

        // Open Graph
        { property: 'og:title', content: 'Serhii Resnianskyi — Software Engineer' },
        { property: 'og:description', content: defaultDescription },
        { property: 'og:image', content: 'https://fuad.work/images/og-image.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Serhii Resnianskyi — Software Engineer' },

        // Twitter
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://fuad.work/images/og-image.png' },

        // Additional SEO
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'theme-color', content: '#ffffff' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', sizes: '32x32', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:ital,opsz,wght@0,14..32,400..600;1,14..32,400..600&display=swap',
        },
      ],
    },
  },

  site: {
    url: 'https://fuad.work/',
    name: 'Serhii Resnianskyi',
  },

  compatibilityDate: '2026-01-25',
})
