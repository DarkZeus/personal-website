<template>
  <ul v-if="posts.length" class="space-y-5">
    <li v-for="post in posts" :key="post.path" class="break-inside-avoid">
      <NuxtLink
        :to="post.path"
        class="group focus-ring block sm:grid sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:items-baseline sm:gap-x-6"
      >
        <time
          :datetime="formatDateTime(post.date)"
          class="block text-sm leading-[1.5] text-ink-meta tabular-nums"
        >
          {{ formatMonthYear(post.date) }}
        </time>

        <span class="mt-0.5 block min-w-0 sm:mt-0">
          <span
            class="monolith-link block text-base leading-[1.6] font-medium text-ink group-hover:decoration-ink group-focus-visible:decoration-ink print:no-underline"
          >
            {{ post.title }}
          </span>
          <span class="mt-1 block text-base leading-[1.6] text-ink-secondary">
            {{ post.description }}
          </span>
        </span>
      </NuxtLink>
    </li>
  </ul>

  <p v-else-if="showEmpty" class="text-sm leading-[1.5] text-ink-meta">
    No Blog Posts published yet.
  </p>
</template>

<script setup lang="ts">
import type { BlogPostSummary } from '~/data/portfolio'
import { formatDateTime, formatMonthYear } from '~/utils/date'

withDefaults(
  defineProps<{
    posts: readonly BlogPostSummary[]
    showEmpty?: boolean
  }>(),
  {
    showEmpty: false,
  },
)
</script>
