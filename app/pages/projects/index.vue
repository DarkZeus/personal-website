<template>
  <div class="bento-shell space-y-2 sm:space-y-3">
    <header class="bento-tile p-7 sm:p-10 lg:p-12">
      <h1 class="m-0 max-w-[34ch] text-[29.7px] font-medium leading-[1.15] tracking-[-0.02em] text-ink sm:text-[36px]">
        Selected work.
        <span class="block font-normal text-ink-soft">Small tools, interfaces, and systems built to solve real problems.</span>
      </h1>
    </header>

    <section aria-label="Selected projects" class="space-y-2 sm:space-y-3">
      <!-- Featured visual projects -->
      <article
        v-for="project in projects"
        :key="project.title"
        class="bento-tile-paper group grid gap-6 p-3 sm:p-3.5 lg:grid-cols-12 lg:items-center lg:gap-8"
      >
        <a
          :href="project.link"
          target="_blank"
          rel="noopener noreferrer"
          class="taste-focus taste-image-frame block bg-surface lg:col-span-7"
          :aria-label="`Open ${project.title}`"
        >
          <picture v-if="project.imageDark" class="block">
            <source media="(prefers-color-scheme: dark)" :srcset="project.imageDark" />
            <img
              :src="project.image"
              :alt="project.imageAlt"
              class="h-[16rem] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015] motion-reduce:transition-none sm:h-[22rem] lg:h-[25rem]"
            />
          </picture>
          <img
            v-else
            :src="project.image"
            :alt="project.imageAlt"
            class="h-[16rem] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015] motion-reduce:transition-none sm:h-[22rem] lg:h-[25rem]"
          />
        </a>

        <div class="px-3 pb-3 sm:px-4 sm:pb-4 lg:col-span-5 lg:py-4 lg:pr-6">
          <div class="mb-3 inline-flex items-center gap-1.5 rounded-full border taste-hairline bg-surface px-2.5 py-0.5 taste-mono text-[11.5px] text-ink">
            <span class="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true"></span>
            {{ project.status }}
          </div>

          <h2 class="m-0 text-[24px] font-medium leading-[1.2] tracking-[-0.02em] text-ink sm:text-[27.5px]">
            {{ project.title }}
          </h2>

          <p class="mt-3 m-0 max-w-[46ch] text-[14.5px] leading-[1.58] text-ink-soft">
            {{ project.description }}
          </p>

          <p class="mt-4 m-0 taste-mono text-[12px] leading-[1.6] text-ink-soft">
            {{ project.tags.join(' · ') }}
          </p>

          <div class="mt-6 flex flex-wrap items-center gap-3">
            <a
              :href="project.link"
              target="_blank"
              rel="noopener noreferrer"
              class="taste-focus inline-flex min-h-[40px] items-center gap-2 rounded-full bg-accent px-4 py-2 text-[14px] font-normal text-white transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.96] motion-reduce:transition-none"
            >
              <span>{{ project.cta }}</span>
              <ArrowUpRightIcon class="h-4 w-4" aria-hidden="true" />
            </a>
            <NuxtLink
              v-if="project.secondaryTo"
              :to="project.secondaryTo"
              class="taste-focus inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-pill px-4 py-2 text-[14px] font-normal text-ink-muted transition-[background-color,color,transform] duration-150 hover:bg-pill-hover hover:text-ink active:scale-[0.96] motion-reduce:transition-none"
            >
              {{ project.secondaryLabel }}
            </NuxtLink>
            <a
              v-else-if="project.secondaryHref"
              :href="project.secondaryHref"
              target="_blank"
              rel="noopener noreferrer"
              class="taste-focus inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-pill px-4 py-2 text-[14px] font-normal text-ink-muted transition-[background-color,color,transform] duration-150 hover:bg-pill-hover hover:text-ink active:scale-[0.96] motion-reduce:transition-none"
            >
              <span>{{ project.secondaryLabel }}</span>
              <ArrowUpRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>

      <!-- Backend/CLI system project (links to real case study) -->
      <article class="bento-tile-dark flex flex-col justify-between gap-6 p-7 sm:p-10 lg:flex-row lg:items-center lg:p-12">
        <div class="max-w-[44rem]">
          <h2 class="m-0 text-[21.2px] font-medium leading-[1.25] tracking-[-0.015em] text-ink-dark sm:text-[24px]">
            Multi-Site Career Page Monitor
          </h2>
          <p class="mt-2.5 m-0 text-[14.5px] leading-[1.58] text-dark-muted">
            Typed Bun/TypeScript monitor running under systemd with site-specific adapters (Vue bundles, Teamtailor HTML, inline window data), local snapshots, fixture tests, and Telegram alerts.
          </p>
          <p class="mt-3 m-0 taste-mono text-[12px] text-dark-muted">
            TypeScript · Bun · systemd · Telegram API
          </p>
        </div>

        <UiButton as="NuxtLink" to="/blog/career-page-monitor-case-study" variant="dark">
          Read case study
          <ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
        </UiButton>
      </article>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ArrowRightIcon, ArrowUpRightIcon } from '@heroicons/vue/24/outline'
import UiButton from '~/components/ui/UiButton.vue'

const projects = [
  {
    title: 'Yata — Focused Translation Workspace',
    description: 'Privacy-first translation app with streaming live translation, context-aware inline word and phrase alternatives, optional on-device offline mode via Chrome Built-in AI, and deliberate support for Hutsul Ukrainian and Surzhyk—retaining no history.',
    link: 'https://yata.to/',
    cta: 'Open app',
    secondaryTo: '/blog/building-yata-a-translation-app-in-a-couple-of-evenings',
    secondaryHref: '',
    secondaryLabel: 'Read case study',
    tags: ['Svelte 5', 'SvelteKit', 'Cloudflare Workers', 'Chrome Built-in AI', 'TypeScript'],
    status: 'Live',
    image: '/images/blog/yata-light.png',
    imageDark: '/images/blog/yata-dark.png',
    imageAlt: 'Yata translating English text into Ukrainian',
  },
  {
    title: 'YAFFW — Browser-Native Media Editor',
    description: 'Local-first video and multitrack audio editor running entirely in the browser with WebCodecs, Mediabunny, and WebGPU/WebGL2 frame scrubbing. Features Cut, multi-clip Edit, and Audio mixing workspaces with zero server uploads.',
    link: 'https://yaffw.serhii-resnyanskyi.workers.dev/',
    cta: 'Open app',
    secondaryTo: '',
    secondaryHref: 'https://github.com/DarkZeus/yaffw',
    secondaryLabel: 'Source on GitHub',
    tags: ['React 19', 'TypeScript', 'WebCodecs', 'Mediabunny', 'WebGPU', 'TanStack Router'],
    status: 'Open source',
    image: '/images/yaffw-workbench-light.jpg',
    imageDark: '/images/yaffw-workbench-dark.jpg',
    imageAlt: 'YAFFW browser-native media editor showing video preview, audio waveform timeline, and export panel',
  },
] as const
</script>
