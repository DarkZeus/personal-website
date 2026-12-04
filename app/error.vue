<template>
  <div class="min-h-dvh bg-canvas text-ink">
    <PageShell>
      <template #nav>
        <ActionLink to="/" @click.prevent="goHome"> ← {{ profile.name }} </ActionLink>
        <ActionLink to="/blog" muted @click.prevent="goTo('/blog')"> Blog </ActionLink>
        <ActionLink :href="profile.resumePath" new-tab muted> CV (PDF) </ActionLink>
      </template>

      <header class="mb-12 sm:mb-14">
        <h1
          class="text-[clamp(1.625rem,3vw,2rem)] leading-[1.12] font-medium tracking-[-0.025em] text-ink"
        >
          {{ isNotFound ? 'Page not found' : 'Something went wrong' }}
        </h1>
      </header>

      <DatumRow as="div" :datum="String(statusCode)" :break-inside-avoid="false">
        <p class="max-w-[54ch] text-base leading-[1.6] text-ink-secondary">
          {{
            isNotFound
              ? 'The page you requested does not exist or has moved.'
              : error?.statusMessage || 'An unexpected error occurred while rendering this page.'
          }}
        </p>

        <div class="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm leading-[1.5]">
          <button
            type="button"
            class="monolith-link focus-ring font-medium text-ink"
            @click="goHome"
          >
            Back to home
          </button>
          <button
            type="button"
            class="monolith-link focus-ring text-ink-meta hover:text-ink"
            @click="goTo('/blog')"
          >
            Open Blog
          </button>
        </div>
      </DatumRow>
    </PageShell>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import type { NuxtError } from '#app'
import { profile } from '~/data/profile'

const props = defineProps<{
  error: NuxtError
}>()

const statusCode = computed(() => props.error?.statusCode ?? 404)
const isNotFound = computed(() => statusCode.value === 404)

useSeoMeta({
  title: () => `${statusCode.value} — ${profile.name}`,
  robots: 'noindex, nofollow',
})

function goHome() {
  void clearError({ redirect: '/' })
}

function goTo(path: string) {
  void clearError({ redirect: path })
}
</script>
