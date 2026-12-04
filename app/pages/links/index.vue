<template>
  <div class="bento-shell space-y-2 sm:space-y-3">
    <UiPageHeader
      title="Links."
      subtitle="Direct routes to my work, profiles, email, and résumé."
    />

    <UiBentoTile tone="paper" padding="compact" aria-label="Featured links">
      <div class="divide-y divide-line">
        <a
          v-for="link in featuredLinks"
          :key="link.title"
          :href="link.url"
          :target="link.external ? '_blank' : undefined"
          :rel="link.external ? 'noopener noreferrer' : undefined"
          class="taste-focus group grid items-center gap-4 py-5 first:pt-2 last:pb-2 transition-opacity duration-150 hover:opacity-75 sm:grid-cols-[2.75rem_11rem_minmax(0,1fr)_2.25rem]"
        >
          <span
            class="grid h-10 w-10 place-items-center rounded-[10px] border border-line bg-surface text-ink"
            aria-hidden="true"
          >
            <EnvelopeIcon v-if="link.icon === 'email'" class="h-5 w-5" />
            <DocumentTextIcon v-else-if="link.icon === 'resume'" class="h-5 w-5" />
            <UiBrandIcon v-else :name="link.icon" class="h-5 w-5" />
          </span>
          <h2 class="m-0 text-[17px] font-medium tracking-[-0.015em] text-ink">{{ link.title }}</h2>
          <p class="m-0 text-[14px] leading-[1.5] text-ink-soft">{{ link.description }}</p>
          <ArrowUpRightIcon
            class="h-4 w-4 justify-self-end text-ink-soft transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </a>
      </div>
    </UiBentoTile>
  </div>
</template>

<script setup lang="ts">
import { ArrowUpRightIcon, DocumentTextIcon, EnvelopeIcon } from '@heroicons/vue/24/outline'
import { featuredLinks } from '~/data/navigation'

usePageSeo({
  title: 'Links',
  description: 'Direct routes to Serhii Resnianskyi’s GitHub, LinkedIn, Telegram, Twitter / X, email, and résumé.',
  path: '/links',
})
</script>
