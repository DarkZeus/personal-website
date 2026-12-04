<template>
  <div class="bg-canvas text-left text-ink">
    <a
      href="#main-content"
      class="focus-ring sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-canvas focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
    >
      Skip to content
    </a>

    <div class="mx-auto max-w-[42.5rem] px-6 pt-14 pb-20 sm:px-12 sm:pt-24 sm:pb-28">
      <nav
        aria-label="Primary"
        data-print-hide
        class="mb-14 flex flex-wrap gap-x-5 gap-y-2 text-sm leading-[1.5] sm:mb-20"
      >
        <slot name="nav" />
      </nav>

      <slot name="header" />

      <main id="main-content" :class="mainClass">
        <slot />
      </main>

      <footer class="mt-24 text-sm leading-[1.5] text-ink-meta">
        © {{ currentYear }} {{ profile.name }}{{ ' '
        }}<span class="text-ink-quiet" aria-hidden="true">·</span>{{ ' ' }}{{ profile.location }}
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { profile } from '~/data/profile'

defineProps<{
  mainClass?: string
}>()

const currentYear = new Date().getFullYear()
</script>
