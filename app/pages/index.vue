<template>
  <div class="bento-shell space-y-2 sm:space-y-3">
    <!-- Row 1: Split Hero Bento (Iridescent Mesh + Perspective Drum) -->
    <HomeHero />

    <!-- Row 2: Dark Interactive Capabilities Band -->
    <HomeCapabilities />

    <!-- Row 3: Selected Work Showcase Pair -->
    <section aria-labelledby="home-work-heading" class="grid gap-2 sm:gap-3 lg:grid-cols-2">
      <h2 id="home-work-heading" class="sr-only">Selected work</h2>
      <UiBentoTile
        v-for="project in featuredProjects"
        :key="project.id"
        as="article"
        tone="paper"
        padding="media"
        class="group flex flex-col justify-between"
      >
        <div>
          <UiMediaFrame
            :src="project.image"
            :dark-src="project.imageDark"
            :alt="project.imageAlt"
            :href="project.homeLink"
            :aria-label="`Open ${project.homeTitle}`"
            :img-class="`h-[15rem] w-full object-cover sm:h-[19rem] ${project.imagePosition ?? 'object-center'}`"
          />

          <div class="mt-5 px-3 sm:px-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <UiStatusPill tone="surface" size="sm" dot="accent">
                {{ project.status }}
              </UiStatusPill>
              <span class="font-mono text-[11.5px] text-ink-soft">{{ project.homeStack }}</span>
            </div>

            <h3 class="mt-3 m-0 text-[21.2px] font-medium leading-[1.25] tracking-[-0.015em] text-ink">
              {{ project.homeTitle }}
              <span class="font-normal text-ink-soft"> {{ project.homeSummary }}</span>
            </h3>
          </div>
        </div>

        <div class="mt-5 flex flex-wrap items-center justify-between gap-3 px-3 pb-3 pt-2 sm:px-4 sm:pb-4">
          <UiButton :href="project.homeLink" variant="primary">
            <span>Open project</span>
            <ArrowUpRightIcon class="h-4 w-4" aria-hidden="true" />
          </UiButton>
          <UiInlineLink :to="project.homeSecondaryTo">
            {{ project.homeSecondaryLabel }}
          </UiInlineLink>
        </div>
      </UiBentoTile>
    </section>

    <!-- Row 4: Clean Closing CTA Band -->
    <UiBentoTile
      as="section"
      tone="surface"
      padding="default"
      aria-labelledby="home-cta-heading"
      class="flex flex-col justify-between gap-8 lg:flex-row lg:items-center"
    >
      <div>
        <h2
          id="home-cta-heading"
          class="m-0 text-[27.5px] font-medium leading-[1.15] tracking-[-0.02em] text-ink sm:text-[29.7px]"
        >
          Let’s work together.
          <span class="block font-normal text-ink-soft">Hiring for a senior frontend role or scoping a product?</span>
        </h2>
      </div>

      <div class="flex flex-wrap items-center gap-2.5">
        <UiButton to="/contact" variant="primary">
          <template #leading-badge>
            <ArrowRightIcon class="h-3.5 w-3.5" />
          </template>
          Start a conversation
        </UiButton>
        <UiButton :href="profile.resumePath" variant="ghost">
          <ArrowDownTrayIcon class="h-4 w-4" aria-hidden="true" />
          Download résumé
        </UiButton>
      </div>
    </UiBentoTile>
  </div>
</template>

<script setup lang="ts">
import { ArrowDownTrayIcon, ArrowRightIcon, ArrowUpRightIcon } from '@heroicons/vue/24/outline'
import { profile } from '~/data/profile'
import { featuredProjects } from '~/data/projects'

const { experienceYears } = useAppConfig()

usePageSeo({
  description: `${profile.name} — software engineer (${experienceYears}) building fast web interfaces, frontend architecture, and full-stack tools in React, Vue, and TypeScript.`,
  path: '/',
})
</script>
