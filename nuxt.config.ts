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
    { path: '~/components/ui', pathPrefix: false },
    { path: '~/components/layout', pathPrefix: false },
    { path: '~/components/home', pathPrefix: false },
    { path: '~/components/about', pathPrefix: false },
    { path: '~/components/blog', pathPrefix: false },
    { path: '~/components/content', global: true, pathPrefix: false },
  ],

  devtools: { enabled: true },
  css: ['./app/assets/css/main.css'],
  modules: ['@nuxt/content', '@nuxt/image', '@nuxtjs/seo'],

  experimental: {
    viewTransition: true,
    crossOriginPrefetch: true,
    componentIslands: true,
    payloadExtraction: true,
    renderJsonPayloads: true,
    asyncContext: true,
  },

  vite: {
    plugins: [
      typegpu(),
      tailwindcss(),
    ],
    build: {
      cssCodeSplit: true,
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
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
          theme: 'github-dark-dimmed',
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

  app: {
    head: {
      title: 'Serhii Resnianskyi — Software Engineer',
      titleTemplate: '%s',
      htmlAttrs: {
        lang: 'en',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: defaultDescription },
        { name: 'keywords', content: 'software engineer, web development, full-stack developer, Serhii Resnianskyi' },
        { name: 'author', content: 'Serhii Resnianskyi' },
        { name: 'robots', content: 'index, follow' },

        // Open Graph
        { property: 'og:type', content: 'website' },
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
        { name: 'theme-color', content: '#f4f7fb' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', sizes: '32x32', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500;700&display=swap' },
      ],
    },
  },

  site: {
    url: 'https://fuad.work/',
    name: 'Serhii Resnianskyi',
  },

  compatibilityDate: '2026-01-25',
})
