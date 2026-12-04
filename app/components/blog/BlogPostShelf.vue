<template>
  <UiBentoTile
    v-if="posts.length > 1"
    tone="surface"
    padding="none"
    aria-label="More Blog Posts"
    class="blog-post-shelf p-5 sm:p-7"
    :class="{ 'is-dimmed': dimmed }"
  >
    <div class="mx-auto max-w-[46rem]">
      <p class="m-0 taste-mono text-[11px] uppercase tracking-[0.06em] text-ink-soft">
        Blog Posts
      </p>
      <div class="mt-3 grid gap-2.5 sm:grid-cols-2">
        <NuxtLink
          v-for="item in posts"
          :key="item.path"
          :to="item.path"
          class="blog-post-shelf-card taste-focus flex flex-col justify-between rounded-[16px] border p-4 text-left active:scale-[0.99]"
          :class="item.path === currentPath ? 'border-accent/35 bg-paper' : 'border-line bg-paper/70'"
          :aria-current="item.path === currentPath ? 'page' : undefined"
        >
          <div class="flex items-center justify-between gap-2 taste-mono taste-tabular text-[11px] text-ink-soft">
            <span>{{ formatBlogDate(item.date) }}</span>
            <span
              v-if="item.path === currentPath"
              class="inline-flex items-center gap-1 text-accent"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Reading now
            </span>
            <span v-else class="inline-flex items-center gap-1 text-ink-soft">
              Open
              <ArrowRightIcon class="h-3 w-3" aria-hidden="true" />
            </span>
          </div>
          <span class="mt-2 block text-[14.5px] font-medium leading-[1.3] tracking-[-0.015em] text-ink">
            {{ item.title }}
          </span>
        </NuxtLink>
      </div>
    </div>
  </UiBentoTile>
</template>

<script setup lang="ts">
import { ArrowRightIcon } from '@heroicons/vue/24/outline'

export interface BlogShelfPost {
  path: string
  title: string
  date: string | Date
}

withDefaults(defineProps<{
  posts: readonly BlogShelfPost[]
  currentPath: string
  dimmed?: boolean
}>(), {
  dimmed: false,
})
</script>

<style scoped>
.blog-post-shelf {
  transition: opacity 220ms ease-out;
}

.blog-post-shelf.is-dimmed {
  opacity: 0.25;
}

.blog-post-shelf.is-dimmed:hover,
.blog-post-shelf.is-dimmed:focus-within {
  opacity: 1;
}

.blog-post-shelf-card {
  transition:
    background-color 150ms ease-out,
    border-color 150ms ease-out,
    color 150ms ease-out,
    transform 150ms var(--ease-snappy);
}

@media (hover: hover) and (pointer: fine) {
  .blog-post-shelf-card:hover {
    border-color: oklch(50.74% 0.1843 259.53 / 0.3);
    background: var(--color-paper);
  }
}

@media (prefers-reduced-motion: reduce) {
  .blog-post-shelf,
  .blog-post-shelf-card {
    transition: none !important;
  }
}
</style>
