<template>
  <PageShell>
    <template #nav>
      <ActionLink to="/"> ← {{ profile.name }} </ActionLink>
      <ActionLink to="/#blog" muted> Blog </ActionLink>
      <ActionLink :href="profile.resumePath" new-tab muted> CV (PDF) </ActionLink>
    </template>

    <article>
      <header class="mb-12 sm:mb-14">
        <p class="text-sm leading-[1.5] text-ink-meta tabular-nums">
          <time :datetime="publishedDateTime">{{ formattedDate }}</time>{{ ' '
          }}<span class="text-ink-quiet" aria-hidden="true">·</span>{{ ' '
          }}<span>{{ currentPost.category }}</span>
        </p>

        <h1
          class="mt-3 text-[clamp(1.625rem,3vw,2.125rem)] leading-[1.14] font-medium tracking-[-0.025em] [text-wrap:balance] text-ink"
        >
          {{ currentPost.title }}
        </h1>

        <p class="mt-4 max-w-[36.5rem] text-base leading-[1.6] text-ink-secondary">
          {{ currentPost.description }}
        </p>
      </header>

      <div ref="proseRef">
        <ContentRenderer :value="currentPost" :components="contentComponents" class="blog-prose" />
      </div>

      <BlogLightbox :container="proseRef" />
    </article>

    <SectionBlock
      v-if="otherPosts.length"
      title="More Blog Posts"
      heading-id="more-blog-posts-heading"
      print-hide
      class="mt-20 sm:mt-24"
    >
      <BlogPostList :posts="otherPosts" />
    </SectionBlock>
  </PageShell>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

import { ContentRenderer, NuxtPicture, ThemePicture } from '#components'
import type { BlogPostSummary } from '~/data/portfolio'
import { profile } from '~/data/profile'
import { formatBlogDate, formatDateTime } from '~/utils/date'

const contentComponents = {
  'nuxt-picture': NuxtPicture,
  'theme-picture': ThemePicture,
}

const proseRef = ref<HTMLElement | null>(null)

const route = useRoute()
const postPath = computed(() => route.path.replace(/\/+$/, ''))

const [{ data: post }, allPosts] = await Promise.all([
  useAsyncData(`blog-post:${postPath.value}`, () => {
    return queryCollection('blog').path(postPath.value).first()
  }),
  useBlogPosts('blog-post-siblings'),
])

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Blog Post not found',
  })
}

const currentPost = post.value
const publishedDateTime = formatDateTime(currentPost.date)
const formattedDate = computed(() => formatBlogDate(currentPost.date))

usePageSeo({
  title: currentPost.title,
  description: currentPost.description,
  path: currentPost.path,
  type: 'article',
  publishedTime: publishedDateTime,
})

useHead({
  link: [
    {
      rel: 'preload',
      as: 'font',
      type: 'font/woff2',
      href: '/fonts/mono-core.woff2',
      crossorigin: '',
    },
  ],
})

const otherPosts = computed<BlogPostSummary[]>(() => {
  return allPosts.value.filter((item) => item.path !== currentPost.path)
})
</script>
