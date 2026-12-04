<template>
  <div class="bento-shell flex w-full flex-1 flex-col gap-2 sm:gap-3">
    <!-- Hero Contact Split -->
    <section aria-labelledby="contact-heading" class="grid flex-1 gap-2 sm:gap-3 lg:grid-cols-12">
      <div class="bento-mesh relative flex flex-col justify-between rounded-[22px] p-7 sm:rounded-[25px] sm:p-10 lg:col-span-5 lg:p-12">
        <div class="relative z-10">
          <div
            class="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 taste-mono text-[12px] text-ink"
            role="status"
            aria-label="Availability status: Available for work"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true"></span>
            Available for work
          </div>

          <h1 id="contact-heading" class="mt-7 m-0 text-[29.7px] font-medium leading-[1.15] tracking-[-0.02em] text-ink sm:text-[36px]">
            Let’s talk.
            <span class="block font-normal text-ink/62">Hiring, collaborating, or have a question?</span>
          </h1>
        </div>

        <p class="relative z-10 mt-8 m-0 taste-mono text-[12.5px] text-ink/75">
          Email or Telegram is the fastest way to reach me.
        </p>
      </div>

      <div class="bento-tile-paper flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:p-12">
        <div class="divide-y divide-[var(--taste-line)]">
          <!-- Primary email row + copy action -->
          <div class="flex flex-wrap items-center justify-between gap-4 pb-6">
            <a
              href="mailto:serhii.resnyanskyi@gmail.com"
              class="taste-focus group min-w-0 transition-opacity duration-150 hover:opacity-75"
            >
              <span class="taste-mono block text-[12px] text-ink-soft">Email</span>
              <span class="mt-1.5 block break-words text-[clamp(1.1rem,1.9vw,1.45rem)] font-medium tracking-[-0.02em] text-ink">
                serhii.resnyanskyi@gmail.com
              </span>
            </a>

            <div class="flex items-center gap-2">
              <button
                type="button"
                class="taste-focus inline-flex min-h-[40px] items-center gap-2 rounded-full bg-pill px-4 py-2 taste-mono text-[12.5px] text-ink transition-[background-color,transform] duration-150 hover:bg-pill-hover active:scale-[0.96] motion-reduce:transition-none"
                @click="copyEmail"
              >
                {{ copied ? 'Copied' : 'Copy' }}
              </button>
              <a
                href="mailto:serhii.resnyanskyi@gmail.com"
                class="taste-focus inline-flex min-h-[40px] items-center gap-2 rounded-full bg-accent px-4 py-2 text-[14px] font-normal text-white transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.96] motion-reduce:transition-none"
              >
                <span>Write</span>
                <ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div class="grid gap-6 pt-6 sm:grid-cols-3">
            <a
              href="https://t.me/fuad_first"
              target="_blank"
              rel="noopener noreferrer"
              class="taste-focus group block transition-opacity duration-150 hover:opacity-75"
            >
              <span class="taste-mono block text-[12px] text-ink-soft">Telegram</span>
              <span class="mt-1.5 block text-[15px] font-medium text-ink">@fuad_first</span>
            </a>

            <a
              href="https://linkedin.com/in/serhii-resnianskyi"
              target="_blank"
              rel="noopener noreferrer"
              class="taste-focus group block transition-opacity duration-150 hover:opacity-75"
            >
              <span class="taste-mono block text-[12px] text-ink-soft">LinkedIn</span>
              <span class="mt-1.5 block text-[15px] font-medium text-ink">Serhii Resnianskyi</span>
            </a>

            <div>
              <span class="taste-mono block text-[12px] text-ink-soft">Location</span>
              <span class="mt-1.5 block text-[15px] font-medium text-ink">Chernihiv, Ukraine</span>
            </div>
          </div>
        </div>

        <div class="mt-8 flex flex-wrap items-center justify-between gap-3 border-t taste-hairline pt-6">
          <span class="taste-mono text-[12.5px] text-ink-soft">Need a printable overview?</span>
          <UiButton as="a" href="/serhii-resnianskyi-cv.pdf" variant="ghost">
            <ArrowDownTrayIcon class="h-4 w-4" aria-hidden="true" />
            Download résumé
          </UiButton>
        </div>
      </div>
    </section>

    <!-- Work Worth Discussing: Open 2-Column Dark Band (no nested boxes) -->
    <section aria-labelledby="contact-work-heading" class="bento-tile-dark flex flex-1 items-center px-7 py-10 sm:px-12 sm:py-14 lg:px-16">
      <div class="grid w-full gap-10 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-4">
          <h2 id="contact-work-heading" class="m-0 text-[27.5px] font-normal leading-[1.15] tracking-[-0.02em] text-ink-dark">
            Work worth discussing
          </h2>
        </div>

        <div class="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:gap-12">
          <div
            v-for="(column, index) in workColumns"
            :key="column.title"
            :class="index === 1 ? 'sm:border-l sm:border-[var(--taste-dark-line)] sm:pl-8 lg:pl-12' : ''"
          >
            <h3 class="m-0 text-[16px] font-medium text-ink-dark">{{ column.title }}</h3>
            <ul class="mt-4 m-0 space-y-3 p-0 list-none">
              <li
                v-for="item in column.items"
                :key="item"
                class="relative pl-4 text-[14.5px] leading-[1.55] text-dark-muted"
              >
                <span class="absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-full bg-accent-bright" aria-hidden="true"></span>
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ArrowRightIcon, ArrowDownTrayIcon } from '@heroicons/vue/24/outline'
import UiButton from '~/components/ui/UiButton.vue'

const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | null = null

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText('serhii.resnyanskyi@gmail.com')
    copied.value = true
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => { copied.value = false }, 2000)
  } catch {
    window.location.href = 'mailto:serhii.resnyanskyi@gmail.com'
  }
}

const workColumns = [
  {
    title: 'What I do',
    items: [
      'Frontend and full-stack web apps in React, Vue, and TypeScript',
      'Performance profiling, bundle architecture, and framework migrations',
      'Design systems, E2E test suites, and technical code review',
    ],
  },
  {
    title: 'What I’m looking for',
    items: [
      'Full-time remote or hybrid engineering roles',
      'Product teams with high engineering standards and real ownership',
      'Hard frontend, performance, or architecture problems',
    ],
  },
] as const
</script>
