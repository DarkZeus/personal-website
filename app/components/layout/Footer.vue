<template>
  <footer class="mt-6 sm:mt-8 pb-6 pt-3">
    <div class="bento-shell">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <NuxtLink
          to="/"
          class="taste-focus text-[15px] font-medium tracking-[-0.025em] text-ink transition-opacity duration-150 hover:opacity-75"
        >
          Serhii Resnianskyi
        </NuxtLink>

        <span class="hidden h-px flex-1 bg-[var(--taste-line)] sm:block" aria-hidden="true"></span>

        <div class="flex flex-wrap items-center gap-x-5 gap-y-2 taste-mono text-[13.5px] leading-[1.4] text-ink">
          <NuxtLink to="/projects" class="taste-focus hover:underline hover:underline-offset-[5px]">Projects</NuxtLink>
          <NuxtLink to="/blog" class="taste-focus hover:underline hover:underline-offset-[5px]">Blog</NuxtLink>
          <NuxtLink to="/links" class="taste-focus hover:underline hover:underline-offset-[5px]">Links</NuxtLink>
          <a
            href="https://github.com/DarkZeus"
            target="_blank"
            rel="noopener noreferrer"
            class="taste-focus hover:underline hover:underline-offset-[5px]"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/serhii-resnianskyi/"
            target="_blank"
            rel="noopener noreferrer"
            class="taste-focus hover:underline hover:underline-offset-[5px]"
          >
            LinkedIn
          </a>
          <span class="taste-tabular text-ink-soft">© {{ currentYear }}</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>
