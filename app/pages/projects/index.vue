<template>
  <div class="bento-shell space-y-2 sm:space-y-3">
    <UiPageHeader
      title="Selected work."
      subtitle="Small tools, interfaces, and systems built to solve real problems."
    />

    <section aria-label="Selected projects" class="space-y-2 sm:space-y-3">
      <!-- Featured visual projects -->
      <UiBentoTile
        v-for="project in featuredProjects"
        :key="project.id"
        as="article"
        tone="paper"
        padding="media"
        class="group grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-8"
      >
        <UiMediaFrame
          :src="project.image"
          :dark-src="project.imageDark"
          :alt="project.imageAlt"
          :href="project.link"
          :aria-label="`Open ${project.title}`"
          img-class="h-[16rem] w-full object-cover sm:h-[22rem] lg:h-[25rem]"
          class="lg:col-span-7"
        />

        <div class="px-3 pb-3 sm:px-4 sm:pb-4 lg:col-span-5 lg:py-4 lg:pr-6">
          <UiStatusPill tone="surface" size="sm" dot="accent" class="mb-3">
            {{ project.status }}
          </UiStatusPill>

          <h2 class="m-0 text-[24px] font-medium leading-[1.2] tracking-[-0.02em] text-ink sm:text-[27.5px]">
            {{ project.title }}
          </h2>

          <p class="mt-3 m-0 max-w-[46ch] text-[14.5px] leading-[1.58] text-ink-soft">
            {{ project.description }}
          </p>

          <p class="mt-4 m-0 font-mono text-[12px] leading-[1.6] text-ink-soft">
            {{ project.tags.join(' · ') }}
          </p>

          <div class="mt-6 flex flex-wrap items-center gap-2.5">
            <UiButton
              v-for="(action, actionIndex) in project.actions"
              :key="action.label"
              :to="action.to"
              :href="action.href"
              :variant="actionIndex === 0 ? 'primary' : 'ghost'"
            >
              <span>{{ action.label }}</span>
              <ArrowUpRightIcon v-if="action.href" class="h-3.5 w-3.5" aria-hidden="true" />
            </UiButton>
          </div>
        </div>
      </UiBentoTile>

      <!-- Backend/CLI system project -->
      <UiBentoTile
        as="article"
        tone="dark"
        padding="default"
        class="flex flex-col justify-between gap-6 lg:flex-row lg:items-center"
      >
        <div class="max-w-[44rem]">
          <h2 class="m-0 text-[21.2px] font-medium leading-[1.25] tracking-[-0.015em] text-ink-dark sm:text-[24px]">
            {{ systemProject.title }}
          </h2>
          <p class="mt-2.5 m-0 text-[14.5px] leading-[1.58] text-dark-muted">
            {{ systemProject.description }}
          </p>
          <p class="mt-3 m-0 font-mono text-[12px] text-dark-muted">
            {{ systemProject.tags.join(' · ') }}
          </p>
        </div>

        <UiButton :to="systemProject.caseStudyTo" variant="dark">
          {{ systemProject.caseStudyLabel }}
          <ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
        </UiButton>
      </UiBentoTile>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ArrowRightIcon, ArrowUpRightIcon } from '@heroicons/vue/24/outline'
import { featuredProjects, systemProject } from '~/data/projects'

usePageSeo({
  title: 'Projects',
  description: 'Selected software projects by Serhii Resnianskyi: Yata translation workspace, YAFFW browser-native media editor, and the Multi-Site Career Page Monitor.',
  path: '/projects',
})
</script>
