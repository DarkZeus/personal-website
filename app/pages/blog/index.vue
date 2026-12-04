<template>
  <PageShell>
    <template #nav>
      <ActionLink to="/"> ← {{ profile.name }} </ActionLink>
      <ActionLink :href="profile.resumePath" new-tab muted> CV (PDF) </ActionLink>
    </template>

    <header class="mb-14 sm:mb-16">
      <h1
        class="text-[clamp(1.625rem,3vw,2rem)] leading-[1.12] font-medium tracking-[-0.025em] text-ink"
      >
        Blog
      </h1>
      <p class="mt-3 max-w-[35rem] text-base leading-[1.6] text-ink-secondary">
        Engineering Blog Posts on architecture, performance, and browser tools.
      </p>
    </header>

    <BlogPostList :posts="blogPosts" show-empty />
  </PageShell>
</template>

<script setup lang="ts">
import { profile } from '~/data/profile'

const blogPosts = await useBlogPosts()

usePageSeo({
  title: 'Blog',
  description: 'Engineering Blog Posts on architecture, performance, and browser tools.',
  path: '/blog',
})
</script>
