<template>
  <footer data-site-chrome class="mt-6 pb-6 pt-3 sm:mt-8">
    <div class="bento-shell">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <NuxtLink
          to="/"
          class="taste-focus text-[15px] font-medium tracking-[-0.02em] text-ink transition-opacity duration-150 hover:opacity-75"
        >
          {{ profile.name }}
        </NuxtLink>

        <span class="hidden h-px flex-1 bg-line sm:block" aria-hidden="true" />

        <div class="taste-mono flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] leading-[1.4] text-ink">
          <template v-for="item in footerLinks" :key="item.label">
            <NuxtLink
              v-if="item.to"
              :to="item.to"
              class="taste-focus hover:underline hover:underline-offset-[5px]"
            >
              {{ item.label }}
            </NuxtLink>
            <a
              v-else-if="item.href"
              :href="item.href"
              :target="item.external ? '_blank' : undefined"
              :rel="item.external ? 'noopener noreferrer' : undefined"
              class="taste-focus hover:underline hover:underline-offset-[5px]"
            >
              {{ item.label }}
            </a>
          </template>
          <span class="taste-tabular text-ink-soft">© {{ currentYear }}</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { footerLinks } from '~/data/navigation'
import { profile } from '~/data/profile'

const currentYear = new Date().getFullYear()
</script>
