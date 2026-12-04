<template>
  <div class="bento-shell space-y-2 sm:space-y-3">
    <UiPageHeader
      title="Blog."
      subtitle="Case studies on shipping software, frontend architecture, and debugging real systems."
    />

    <UiBentoTile tone="paper" padding="compact" aria-label="Blog Posts">
      <template v-if="posts?.length">
        <div class="divide-y divide-line">
          <NuxtLink
            v-for="post in posts"
            :key="post.path"
            :to="post.path"
            class="taste-focus group grid gap-4 py-7 first:pt-2 last:pb-2 transition-opacity duration-150 hover:opacity-80 lg:grid-cols-[13rem_minmax(0,1fr)_2.5rem] lg:items-baseline lg:gap-8"
          >
            <div class="taste-mono taste-tabular text-[12.5px] text-ink-soft">
              <time :datetime="formatDateTime(post.date)">{{ formatBlogDate(post.date) }}</time>
              <span class="mx-1.5" aria-hidden="true">·</span>
              <span>{{ post.category }}</span>
            </div>

            <div>
              <h2 class="m-0 max-w-[38ch] text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-ink sm:text-[24px]">
                {{ post.title }}
              </h2>
              <p class="mt-2.5 m-0 max-w-[66ch] text-[14px] leading-[1.58] text-ink-soft">
                {{ post.description }}
              </p>
            </div>

            <span
              class="hidden h-9 w-9 place-items-center rounded-full border border-line bg-surface text-ink transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none lg:grid"
              aria-hidden="true"
            >
              <ArrowRightIcon class="h-4 w-4" />
            </span>
          </NuxtLink>
        </div>
      </template>

      <div v-else class="py-12">
        <h2 class="m-0 text-[21.2px] font-medium text-ink">No Blog Posts yet</h2>
        <p class="mt-2 m-0 text-[14px] text-ink-soft">New Blog Posts will appear here once published.</p>
      </div>
    </UiBentoTile>
  </div>
</template>

<script setup lang="ts">
import { ArrowRightIcon } from '@heroicons/vue/24/outline'

const { data: posts } = await useAsyncData('blog-posts', () => {
  return queryCollection('blog').order('date', 'DESC').all()
})

usePageSeo({
  title: 'Blog',
  description: 'Blog Posts by Serhii Resnianskyi on frontend architecture, debugging, and shipping web software.',
  path: '/blog',
})
</script>
